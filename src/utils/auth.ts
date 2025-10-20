import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// New simple JSON-backed storage with automatic migration from existing TXT
const CREDENTIALS_TXT_PATH = path.resolve(process.cwd(), 'src/config/staff-users.txt');
const CREDENTIALS_JSON_PATH = path.resolve(process.cwd(), 'src/config/staff-users.json');

const COOKIE_NAME = 'mango_staff';
const COOKIE_SECRET = process.env.AUTH_SECRET || 'dev-secret-change-me';
const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

export type RolesPermissions = Record<string, string[]>;
export type UsersMap = Record<string, { password: string; roles: string[] }>;
export type UsersRolesPerms = {
  rolesAvailable: string[];
  rolesPermissions: RolesPermissions;
  users: UsersMap;
};

export const PERMISSION_CATALOG: Array<{ id: string; label: string; items: Array<{ key: string; label: string }> }> = [
  { id: 'wiki', label: 'Wiki', items: [
    { key: 'wiki.view', label: 'View Pages' },
    { key: 'wiki.create', label: 'Create Page' },
    { key: 'wiki.edit', label: 'Edit Page' },
    { key: 'wiki.delete', label: 'Delete Page' },
  ]},
  { id: 'users', label: 'Users', items: [
    { key: 'users.view', label: 'View Users' },
    { key: 'users.add', label: 'Add User' },
    { key: 'users.remove', label: 'Remove User' },
    { key: 'users.editRoles', label: 'Edit User Roles' },
  ]},
  { id: 'roles', label: 'Roles & Permissions', items: [
    { key: 'roles.view', label: 'View Roles' },
    { key: 'roles.create', label: 'Create Role' },
    { key: 'roles.delete', label: 'Delete Role' },
    { key: 'roles.editPermissions', label: 'Edit Role Permissions' },
  ]},
  { id: 'admin', label: 'Admin Panel', items: [
    { key: 'admin.access', label: 'Access Admin Panel' },
  ]},
];
const ALL_PERMISSION_KEYS = PERMISSION_CATALOG.flatMap(c => c.items.map(i => i.key));

function normalizeRole(role: string): string | null {
  const r = String(role || '').trim().toLowerCase();
  const map: Record<string, string> = {
    'founder': 'Founder', 'owner': 'Founder',
    'development access': 'Development Access', 'development_access': 'Development Access', 'development': 'Development Access', 'dev': 'Development Access',
    'admin': 'Admin', 'administrator': 'Admin',
    'moderator': 'Moderator', 'mod': 'Moderator',
    'helper': 'Helper', 'support': 'Helper',
  };
  return map[r] || null;
}

function readJSON(): UsersRolesPerms {
  try {
    if (fs.existsSync(CREDENTIALS_JSON_PATH)) {
      const raw = fs.readFileSync(CREDENTIALS_JSON_PATH, 'utf8');
      const data = JSON.parse(raw) as UsersRolesPerms;
      return data;
    }
  } catch (e) {
    // fallthrough to migration
  }
  const migrated = migrateFromTxt();
  writeJSON(migrated);
  return migrated;
}

function writeJSON(data: UsersRolesPerms) {
  const pretty = JSON.stringify(data, null, 2);
  fs.mkdirSync(path.dirname(CREDENTIALS_JSON_PATH), { recursive: true });
  fs.writeFileSync(CREDENTIALS_JSON_PATH, pretty);
}

function stripInlineComment(line: string): string { const i = line.indexOf('#'); return i >= 0 ? line.slice(0, i) : line; }

function migrateFromTxt(): UsersRolesPerms {
  const defaults: UsersRolesPerms = {
    rolesAvailable: ['Founder','Development Access','Admin','Moderator','Helper'],
    rolesPermissions: {
      'Founder': ['*'],
      'Admin': ['admin.access','wiki.view','wiki.create','wiki.edit','wiki.delete','users.view','users.add','users.remove','users.editRoles','roles.view','roles.editPermissions','roles.create','roles.delete'],
      'Moderator': ['admin.access','wiki.view','wiki.edit'],
      'Helper': ['wiki.view'],
      'Development Access': ['wiki.view','wiki.create']
    },
    users: {
      admin: { password: 'adminpassword9', roles: ['Founder','Admin'] },
      founded1: { password: 'adminpassword8', roles: ['Founder'] },
      mod: { password: 'modpassword3', roles: ['Moderator'] }
    }
  };
  if (!fs.existsSync(CREDENTIALS_TXT_PATH)) return defaults;
  try {
    const raw = fs.readFileSync(CREDENTIALS_TXT_PATH, 'utf8');
    const lines = raw.split(/\r?\n/);
    const out: UsersRolesPerms = { rolesAvailable: defaults.rolesAvailable.slice(), rolesPermissions: {}, users: {} };
    let i = 0;
    while (i < lines.length) {
      let line = stripInlineComment(lines[i]).trim();
      i++;
      if (!line) continue;
      const rolesMatch = line.match(/^@roles\s*[:=]\s*(.+)$/i);
      if (rolesMatch) {
        const jsonLike = rolesMatch[1].trim();
        try {
          const arr = JSON.parse(jsonLike);
          if (Array.isArray(arr) && arr.length) out.rolesAvailable = Array.from(new Set(arr.map((x: string) => normalizeRole(x) || x)));
        } catch {
          // ignore
        }
        continue;
      }
      if (line.startsWith('[')) {
        let block = line;
        while (!block.includes(']') && i < lines.length) block += '\n' + lines[i++];
        const content = block.replace(/^\[/, '').replace(/]$/, '');
        const kv: Record<string, string> = {};
        const re = /([A-Za-z_][A-Za-z0-9_\s]*)\s*:\s*(\[[^\]]*\]|"[^"]*"|'[^']*'|[^\s]+)/g;
        let m: RegExpExecArray | null;
        while ((m = re.exec(content))) kv[m[1].trim().toLowerCase()] = m[2].trim();
        if (kv['role']) {
          const roleName = (kv['role'] || '').replace(/^['\"]|['\"]$/g,'');
          let perms: string[] = [];
          try { perms = JSON.parse(kv['permissions'] || '[]'); } catch { /* fallback parse */ }
          out.rolesPermissions[normalizeRole(roleName) || roleName] = Array.isArray(perms) ? perms : [];
        } else if (kv['username'] || kv['user']) {
          const user = (kv['username'] || kv['user']).replace(/^['\"]|['\"]$/g,'');
          const pass = (kv['password'] || '').replace(/^['\"]|['\"]$/g,'');
          let roles: string[] = [];
          try { const arr = JSON.parse(kv['roles'] || '[]'); if (Array.isArray(arr)) roles = arr; } catch { /* ignore */ }
          out.users[user] = { password: pass, roles: roles.map(r => normalizeRole(r) || r) };
        }
      }
    }
    // Ensure defaults for any missing roles permissions
    for (const r of out.rolesAvailable) {
      if (!out.rolesPermissions[r]) out.rolesPermissions[r] = defaults.rolesPermissions[r] || [];
    }
    // Guarantee at least one Founder
    const founderCount = Object.values(out.users).filter(u => u.roles.includes('Founder')).length;
    if (founderCount === 0) out.users['admin'] = defaults.users.admin;
    return out;
  } catch {
    return defaults;
  }
}

function sign(value: string): string { return crypto.createHmac('sha256', COOKIE_SECRET).update(value).digest('hex'); }

export function createSessionCookie(username: string): string {
  const payload = Buffer.from(JSON.stringify({ u: username, ts: Date.now() }), 'utf8').toString('base64url');
  const sig = sign(payload);
  return `${COOKIE_NAME}=${payload}.${sig}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`;
}

export function clearSessionCookie(): string { return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`; }

export function getSessionUsernameFromRequest(req: Request): string | null {
  const cookie = req.headers.get('cookie') || '';
  const part = cookie.split(/;\s*/).find(c => c.startsWith(`${COOKIE_NAME}=`));
  if (!part) return null;
  const value = part.substring(COOKIE_NAME.length + 1);
  const dot = value.lastIndexOf('.');
  if (dot < 0) return null;
  const payload = value.slice(0, dot);
  const sig = value.slice(dot + 1);
  if (sign(payload) !== sig) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data?.u || null;
  } catch { return null; }
}

export function validateCredentials(username: string, password: string): boolean {
  const data = readJSON();
  const key = Object.keys(data.users).find(k => k.toLowerCase() === String(username||'').toLowerCase());
  if (!key) return false;
  return data.users[key].password === password;
}

export function getAvailableRoles(): string[] { return readJSON().rolesAvailable; }

export function getUserRoles(username: string): string[] {
  const data = readJSON();
  const key = Object.keys(data.users).find(k => k.toLowerCase() === String(username||'').toLowerCase());
  return key ? (data.users[key].roles || []) : [];
}

export function isFounder(username: string): boolean { return getUserRoles(username).includes('Founder'); }

export function listUsersWithRoles(): Array<{ username: string; roles: string[] }> {
  const data = readJSON();
  return Object.entries(data.users).map(([u, rec]) => ({ username: u, roles: rec.roles || [] }));
}

export function setAvailableRoles(operator: string, roles: string[]): { ok: boolean; error?: string } {
  if (!isFounder(operator)) return { ok: false, error: 'Forbidden' };
  const normalized = Array.from(new Set((roles || []).map(r => normalizeRole(r)).filter(Boolean))) as string[];
  if (!normalized.includes('Founder')) return { ok: false, error: 'Founder role is required' };
  const data = readJSON();
  const old = new Set(data.rolesAvailable);
  data.rolesAvailable = normalized;
  for (const r of normalized) if (!data.rolesPermissions[r]) data.rolesPermissions[r] = [];
  for (const r of Array.from(old)) if (!normalized.includes(r)) delete data.rolesPermissions[r];
  // Ensure we keep at least one Founder user
  let founders = 0;
  for (const rec of Object.values(data.users)) { rec.roles = rec.roles.filter(r => normalized.includes(r)); if (rec.roles.includes('Founder')) founders++; }
  if (founders === 0) return { ok: false, error: 'At least one Founder user required' };
  writeJSON(data);
  return { ok: true };
}

export function setUserRoles(operator: string, target: string, roles: string[]): { ok: boolean; error?: string } {
  if (!isFounder(operator)) return { ok: false, error: 'Forbidden' };
  const data = readJSON();
  if (!data.users[target]) return { ok: false, error: 'User not found' };
  const allowed = new Set(data.rolesAvailable);
  const newRoles = Array.from(new Set((roles || []).map(r => normalizeRole(r)).filter((r): r is string => !!r && allowed.has(r))));
  if (operator === target && !newRoles.includes('Founder')) return { ok: false, error: 'Cannot remove your own Founder role' };
  const otherFounders = Object.entries(data.users).filter(([u, rec]) => u !== target && rec.roles.includes('Founder')).length;
  if (otherFounders === 0 && !newRoles.includes('Founder')) return { ok: false, error: 'At least one Founder required' };
  data.users[target].roles = newRoles;
  writeJSON(data);
  return { ok: true };
}

export function addUser(operator: string, username: string, password: string, roles: string[]): { ok: boolean; error?: string } {
  const meCan = hasPermission(operator, 'users.add');
  if (!meCan) return { ok: false, error: 'Forbidden' };
  const data = readJSON();
  if (!username || !password) return { ok: false, error: 'Missing username or password' };
  if (data.users[username]) return { ok: false, error: 'User exists' };
  const allowed = new Set(data.rolesAvailable);
  const r = Array.from(new Set((roles || []).map(x => normalizeRole(x)).filter((x): x is string => !!x && allowed.has(x))));
  data.users[username] = { password, roles: r };
  writeJSON(data);
  return { ok: true };
}

export function removeUser(operator: string, username: string): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'users.remove')) return { ok: false, error: 'Forbidden' };
  if (operator === username) return { ok: false, error: 'Cannot remove yourself' };
  const data = readJSON();
  if (!data.users[username]) return { ok: false, error: 'User not found' };
  const isTargetFounder = data.users[username].roles.includes('Founder');
  if (isTargetFounder) {
    const others = Object.entries(data.users).filter(([u, rec]) => u !== username && rec.roles.includes('Founder')).length;
    if (others === 0) return { ok: false, error: 'Cannot remove last Founder' };
  }
  delete data.users[username];
  writeJSON(data);
  return { ok: true };
}

export function getRolesPermissions(): RolesPermissions { return readJSON().rolesPermissions; }

export function setRolePermissions(operator: string, role: string, perms: string[]): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'roles.editPermissions')) return { ok: false, error: 'Forbidden' };
  const data = readJSON();
  const rname = normalizeRole(role) || String(role || '').trim();
  if (!rname || !data.rolesAvailable.includes(rname)) return { ok: false, error: 'Role not found' };
  if (rname === 'Founder') return { ok: false, error: 'Cannot edit Founder permissions' };
  const clean = Array.from(new Set((perms || []).filter(p => ALL_PERMISSION_KEYS.includes(p))));
  data.rolesPermissions[rname] = clean;
  writeJSON(data);
  return { ok: true };
}

export function createRole(operator: string, role: string): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'roles.create')) return { ok: false, error: 'Forbidden' };
  const data = readJSON();
  const rname = normalizeRole(role) || String(role || '').trim();
  if (!rname) return { ok: false, error: 'Invalid role' };
  if (data.rolesAvailable.includes(rname)) return { ok: false, error: 'Role exists' };
  data.rolesAvailable.push(rname);
  data.rolesPermissions[rname] = [];
  writeJSON(data);
  return { ok: true };
}

export function deleteRole(operator: string, role: string): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'roles.delete')) return { ok: false, error: 'Forbidden' };
  const data = readJSON();
  const rname = normalizeRole(role) || String(role || '').trim();
  if (rname === 'Founder') return { ok: false, error: 'Cannot delete Founder role' };
  if (!data.rolesAvailable.includes(rname)) return { ok: false, error: 'Role not found' };
  data.rolesAvailable = data.rolesAvailable.filter(r => r !== rname);
  delete data.rolesPermissions[rname];
  for (const rec of Object.values(data.users)) rec.roles = rec.roles.filter(r => r !== rname);
  writeJSON(data);
  return { ok: true };
}

export function getPermissionCatalog() { return PERMISSION_CATALOG; }

export function hasPermission(username: string, perm: string): boolean {
  const data = readJSON();
  const key = Object.keys(data.users).find(k => k.toLowerCase() === String(username||'').toLowerCase());
  if (!key) return false;
  const user = data.users[key];
  if (user.roles.includes('Founder')) return true;
  const perms = new Set<string>();
  for (const r of user.roles) {
    const rp = data.rolesPermissions[r] || [];
    for (const p of rp) { if (p === '*') return true; perms.add(p); }
  }
  return perms.has(perm);
}
