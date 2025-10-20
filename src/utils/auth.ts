import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const CREDENTIALS_PATH = path.resolve(process.cwd(), 'src/config/staff-users.txt');
// Consolidated model: One file (staff-users.txt) holds credentials and roles.
const COOKIE_NAME = 'mango_staff';
const COOKIE_SECRET = process.env.AUTH_SECRET || 'dev-secret-change-me';
const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

function stripInlineComment(line: string): string {
  const idx = line.indexOf('#');
  return idx >= 0 ? line.slice(0, idx) : line;
}

function parseCredentialsFile(filePath: string): Record<string, string> {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const lines = raw.split(/\r?\n/);
    const map: Record<string, string> = {};
    for (let line of lines) {
      line = stripInlineComment(line).trim();
      if (!line) continue;
      // Accept formats: "user:pass", "user = pass", "user pass"
      const m = line.match(/^([^:=\s]+)\s*(?::|=|\s)\s*(.+)$/);
      if (!m) continue;
      const user = m[1].trim();
      let pass = m[2].trim();
      // Allow quoted passwords
      if ((pass.startsWith('"') && pass.endsWith('"')) || (pass.startsWith('\'') && pass.endsWith('\''))) {
        pass = pass.slice(1, -1);
      }
      if (user) map[user] = pass;
    }
    return map;
  } catch (e) {
    console.error('Failed to read staff-users.txt', e);
    return {};
  }
}

function sign(value: string): string {
  const h = crypto.createHmac('sha256', COOKIE_SECRET).update(value).digest('hex');
  return `${value}.${h}`;
}

function verify(signed: string): string | null {
  const idx = signed.lastIndexOf('.');
  if (idx === -1) return null;
  const value = signed.slice(0, idx);
  const sig = signed.slice(idx + 1);
  const expected = crypto.createHmac('sha256', COOKIE_SECRET).update(value).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)) ? value : null;
}

export function validateCredentials(username: string, password: string): boolean {
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  let rec = data.users[username];
  if (!rec) {
    const key = Object.keys(data.users).find(k => k.toLowerCase() === username.toLowerCase());
    if (key) rec = data.users[key];
  }
  return !!rec && rec.password === password;
}

export function createSessionCookie(username: string): string {
  const payload = JSON.stringify({ u: username, ts: Date.now() });
  const b64 = Buffer.from(payload, 'utf8').toString('base64url');
  const signed = sign(b64);
  return `${COOKIE_NAME}=${signed}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`;
}

export function clearSessionCookie(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function getSessionUsernameFromRequest(req: Request): string | null {
  const cookie = req.headers.get('cookie') || '';
  const match = cookie.split(/;\s*/).find(c => c.startsWith(`${COOKIE_NAME}=`));
  if (!match) return null;
  const signed = match.substring(COOKIE_NAME.length + 1);
  const value = verify(signed);
  if (!value) return null;
  try {
    const json = JSON.parse(Buffer.from(value, 'base64url').toString('utf8'));
    return json?.u || null;
  } catch {
    return null;
  }
}

function normalizeRole(role: string): string | null {
  const r = role.trim().toLowerCase();
  const map: Record<string, string> = {
    'founder': 'Founder',
    'owner': 'Founder',
    'development access': 'Development Access',
    'development_access': 'Development Access',
    'development': 'Development Access',
    'dev': 'Development Access',
    'admin': 'Admin',
    'administrator': 'Admin',
    'moderator': 'Moderator',
    'mod': 'Moderator',
    'helper': 'Helper',
    'support': 'Helper',
  };
  return map[r] || null;
}

type UsersRoles = { users: Record<string, { password: string; roles: string[] }>; rolesAvailable: string[] };
type RolesPermissions = Record<string, string[]>;

type UsersRolesPerms = {
  users: Record<string, { password: string; roles: string[] }>;
  rolesAvailable: string[];
  rolesPermissions: RolesPermissions;
};

// Permission catalog definition (categories and keys)
export const PERMISSION_CATALOG: Array<{ id: string; label: string; items: Array<{ key: string; label: string }> }> = [
  {
    id: 'wiki',
    label: 'Wiki',
    items: [
      { key: 'wiki.view', label: 'View Pages' },
      { key: 'wiki.create', label: 'Create Page' },
      { key: 'wiki.edit', label: 'Edit Page' },
      { key: 'wiki.delete', label: 'Delete Page' },
    ],
  },
  {
    id: 'users',
    label: 'Users',
    items: [
      { key: 'users.view', label: 'View Users' },
      { key: 'users.add', label: 'Add User' },
      { key: 'users.remove', label: 'Remove User' },
      { key: 'users.editRoles', label: 'Edit User Roles' },
    ],
  },
  {
    id: 'roles',
    label: 'Roles & Permissions',
    items: [
      { key: 'roles.view', label: 'View Roles' },
      { key: 'roles.create', label: 'Create Role' },
      { key: 'roles.delete', label: 'Delete Role' },
      { key: 'roles.editPermissions', label: 'Edit Role Permissions' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin Panel',
    items: [
      { key: 'admin.access', label: 'Access Admin Panel' },
    ],
  },
];

const ALL_PERMISSION_KEYS = PERMISSION_CATALOG.flatMap(c => c.items.map(i => i.key));

function parseUsersRolesFile(filePath: string): UsersRolesPerms {
  const result: UsersRolesPerms = { users: {}, rolesAvailable: ['Founder','Development Access','Admin','Moderator','Helper'], rolesPermissions: {} };
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const lines = raw.split(/\r?\n/);
    let i = 0;
    while (i < lines.length) {
      let line = stripInlineComment(lines[i]).trim();
      i++;
      if (!line) continue;
      // Roles header: @roles: RoleA,RoleB or array
      const rolesMatch = line.match(/^@roles\s*[:=]\s*(.+)$/i);
      if (rolesMatch) {
        const rawRoles = rolesMatch[1].trim();
        let items: string[] = [];
        if (rawRoles.startsWith('[') && rawRoles.endsWith(']')) {
          const inner = rawRoles.slice(1, -1);
          items = inner.split(',');
        } else {
          items = rawRoles.includes(',') ? rawRoles.split(',') : rawRoles.split(/\s+/);
        }
        const roles: string[] = [];
        for (const it of items) {
          const n = normalizeRole(it.replace(/[\"\'\[\]]/g,'').trim());
          if (n && !roles.includes(n)) roles.push(n);
        }
        if (roles.length) result.rolesAvailable = roles;
        continue;
      }

      // Block format: [ Username: "..."  password: "..."  roles: ["Founder", ...] ]
      if (line.startsWith('[')) {
        let block = line;
        while (!block.includes(']') && i < lines.length) {
          block += '\n' + lines[i++];
        }
        const content = block.replace(/^\[/, '').replace(/]$/, '');
        // Robustly extract key: value pairs across the block, tolerating single spaces or newlines
        const kv: Record<string, string> = {};
        const pairRe = /([A-Za-z_][A-Za-z0-9_\s]*)\s*:\s*(\[[^\]]*\]|"[^"]*"|'[^']*'|[^\s]+)/g;
        let mm: RegExpExecArray | null;
        while ((mm = pairRe.exec(content)) !== null) {
          const key = mm[1].trim().toLowerCase();
          const value = mm[2].trim();
          kv[key] = value;
        }
        // Role-permissions block
        if (kv['role']) {
          const roleName = kv['role'].replace(/^['\"]|['\"]$/g,'');
          let permsRaw = kv['permissions'] || '[]';
          if (permsRaw.startsWith('[') && permsRaw.endsWith(']')) permsRaw = permsRaw.slice(1, -1);
          const perms = permsRaw.split(',').map(s=>s.replace(/^['\"]|['\"]$/g,'').trim()).filter(Boolean);
          result.rolesPermissions[normalizeRole(roleName) || roleName] = perms;
        } else {
          // User block
          let userRaw = kv['username'] || kv['user'];
          let passRaw = kv['password'] || '';
          let rolesRaw = kv['roles'] || '';
          if (!userRaw || !passRaw) continue;
          const un = userRaw.replace(/^['\"]|['\"]$/g,'');
          const pw = passRaw.replace(/^['\"]|['\"]$/g,'');
          const roles: string[] = [];
          if (rolesRaw) {
            let inner = rolesRaw.trim();
            if (inner.startsWith('[') && inner.endsWith(']')) inner = inner.slice(1, -1);
            for (const it of inner.split(',')) {
              const n = normalizeRole(it.replace(/^['\"]|['\"]$/g,'').trim());
              if (n && !roles.includes(n)) roles.push(n);
            }
          }
          result.users[un] = { password: pw, roles };
        }
        continue;
      }

      // Legacy inline formats (kept for compatibility)
      const parts = line.split('|');
      const left = parts[0].trim();
      const right = parts[1]?.trim();
      const cred = left.match(/^([^:=\s]+)\s*(?::|=|\s)\s*(.+)$/);
      if (!cred) continue;
      const user = cred[1].trim();
      let pass = cred[2].trim();
      if ((pass.startsWith('"') && pass.endsWith('"')) || (pass.startsWith('\'') && pass.endsWith('\''))) pass = pass.slice(1, -1);
      const roles: string[] = [];
      if (right) {
        const m = right.match(/roles\s*[:=]?\s*(.+)/i);
        if (m) {
          const rawRoles = m[1].trim();
          const items = rawRoles.includes(',') ? rawRoles.split(',') : rawRoles.split(/\s+/);
          for (const it of items) {
            const n = normalizeRole(it);
            if (n && !roles.includes(n)) roles.push(n);
          }
        }
      }
      result.users[user] = { password: pass, roles };
    }
  } catch (e) {
    // file may not exist initially; that's fine
  }
  // Ensure default permissions for known roles if not specified
  const defaults: RolesPermissions = {
    'Founder': ['*'],
    'Admin': ['admin.access','wiki.view','wiki.create','wiki.edit','wiki.delete','users.view','users.add','users.remove','users.editRoles','roles.view','roles.editPermissions','roles.create','roles.delete'],
    'Moderator': ['admin.access','wiki.view','wiki.edit'],
    'Helper': ['wiki.view'],
    'Development Access': ['wiki.view','wiki.create'],
  };
  for (const r of result.rolesAvailable) {
    if (!result.rolesPermissions[r]) {
      result.rolesPermissions[r] = defaults[r] || [];
    }
  }
  return result;
}

function writeUsersRolesFile(filePath: string, data: UsersRolesPerms) {
  const lines: string[] = [
    '# Format options:',
    '#   @roles: ["Founder","Development Access","Admin","Moderator","Helper"]',
    '#   [ Role: "Admin"  permissions: ["wiki.view","wiki.create"] ]',
    '#   [ Username: "user"  password: "pass"  roles: ["Founder","Admin"] ]',
    '#   or legacy: username password  |  roles: Role1,Role2',
  ];
  if (!data.rolesAvailable.includes('Founder')) data.rolesAvailable.unshift('Founder');
  lines.push(`@roles: [${data.rolesAvailable.map(r=>`"${r}"`).join(', ')}]`);
  // Roles permissions blocks
  for (const role of data.rolesAvailable) {
    const perms = data.rolesPermissions?.[role] || [];
    const permsArr = perms.length ? `[${perms.map(p=>`"${p}"`).join(', ')}]` : '[]';
    lines.push(`[ Role: "${role}"  permissions: ${permsArr} ]`);
  }
  for (const [user, rec] of Object.entries(data.users)) {
    const rolesArr = rec.roles && rec.roles.length ? `[${rec.roles.map(r=>`"${r}"`).join(', ')}]` : '[]';
    lines.push(`[ Username: "${user}"  password: "${rec.password}"  roles: ${rolesArr} ]`);
  }
  fs.writeFileSync(filePath, lines.join('\n'));
}

export function getAvailableRoles(): string[] {
  return parseUsersRolesFile(CREDENTIALS_PATH).rolesAvailable;
}

export function setAvailableRoles(operator: string, roles: string[]): { ok: boolean; error?: string } {
  if (!isFounder(operator)) return { ok: false, error: 'Forbidden' };
  // Founder role must remain available
  const normalized = Array.from(new Set(roles.map(r => normalizeRole(r)).filter(Boolean))) as string[];
  if (!normalized.includes('Founder')) return { ok: false, error: 'Founder role is required' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const old = new Set(data.rolesAvailable);
  data.rolesAvailable = normalized;
  // Initialize permissions for newly added roles
  for (const r of normalized) {
    if (!data.rolesPermissions[r]) data.rolesPermissions[r] = [];
  }
  // Remove permissions entries for removed roles
  for (const r of Array.from(old)) {
    if (!normalized.includes(r)) delete data.rolesPermissions[r];
  }
  // Trim user roles to allowed set, but ensure at least one Founder remains among users
  let founders = 0;
  for (const rec of Object.values(data.users)) {
    rec.roles = rec.roles.filter(r => normalized.includes(r));
    if (rec.roles.includes('Founder')) founders++;
  }
  if (founders === 0) {
    return { ok: false, error: 'At least one Founder user required' };
  }
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function getUserRoles(username: string): string[] {
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const key = Object.keys(data.users).find(k => k.toLowerCase() === String(username||'').toLowerCase());
  return key ? (data.users[key]?.roles || []) : [];
}

export function isFounder(username: string): boolean {
  return getUserRoles(username).includes('Founder');
}

export function listUsersWithRoles(): Array<{username: string; roles: string[]}> {
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  return Object.entries(data.users).map(([u, rec]) => ({ username: u, roles: rec.roles || [] }));
}

export function setUserRoles(operator: string, target: string, roles: string[]): { ok: boolean; error?: string } {
  if (!isFounder(operator)) return { ok: false, error: 'Forbidden' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const allowed = new Set(data.rolesAvailable);
  const newRoles = Array.from(new Set(roles.map(r => normalizeRole(r)).filter((r): r is string => !!r && allowed.has(r))));
  if (operator === target && !newRoles.includes('Founder')) return { ok: false, error: 'Cannot remove your own Founder role' };
  // Count founders excluding target
  let founders = 0;
  for (const [u, rec] of Object.entries(data.users)) {
    if (u === target) continue;
    if (rec.roles.includes('Founder')) founders++;
  }
  if (founders === 0 && !newRoles.includes('Founder')) return { ok: false, error: 'At least one Founder required' };
  if (!data.users[target]) return { ok: false, error: 'User not found' };
  data.users[target].roles = newRoles;
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function addUser(operator: string, username: string, password: string, roles: string[]): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'users.add')) return { ok: false, error: 'Forbidden' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  if (data.users[username]) return { ok: false, error: 'User exists' };
  const allowed = new Set(data.rolesAvailable);
  const r = Array.from(new Set(roles.map(x => normalizeRole(x)).filter((x): x is string => !!x && allowed.has(x))));
  data.users[username] = { password, roles: r };
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function removeUser(operator: string, username: string): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'users.remove')) return { ok: false, error: 'Forbidden' };
  if (operator === username) return { ok: false, error: 'Cannot remove yourself' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  if (!data.users[username]) return { ok: false, error: 'User not found' };
  const isTargetFounder = data.users[username].roles.includes('Founder');
  if (isTargetFounder) {
    let founders = 0;
    for (const [u, rec] of Object.entries(data.users)) {
      if (u === username) continue;
      if (rec.roles.includes('Founder')) founders++;
    }
    if (founders === 0) return { ok: false, error: 'Cannot remove last Founder' };
  }
  delete data.users[username];
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function getRolesPermissions(): RolesPermissions {
  return parseUsersRolesFile(CREDENTIALS_PATH).rolesPermissions;
}

export function setRolePermissions(operator: string, role: string, perms: string[]): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'roles.editPermissions')) return { ok: false, error: 'Forbidden' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const rname = normalizeRole(role) || role;
  if (!data.rolesAvailable.includes(rname)) return { ok: false, error: 'Role not found' };
  if (rname === 'Founder') return { ok: false, error: 'Cannot edit Founder permissions' };
  const clean = Array.from(new Set(perms.filter(p => ALL_PERMISSION_KEYS.includes(p))));
  data.rolesPermissions[rname] = clean;
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function createRole(operator: string, role: string): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'roles.create')) return { ok: false, error: 'Forbidden' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const rname = normalizeRole(role) || role.trim();
  if (!rname) return { ok: false, error: 'Invalid role' };
  if (data.rolesAvailable.includes(rname)) return { ok: false, error: 'Role exists' };
  data.rolesAvailable.push(rname);
  data.rolesPermissions[rname] = [];
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function deleteRole(operator: string, role: string): { ok: boolean; error?: string } {
  if (!hasPermission(operator, 'roles.delete')) return { ok: false, error: 'Forbidden' };
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const rname = normalizeRole(role) || role;
  if (rname === 'Founder') return { ok: false, error: 'Cannot delete Founder role' };
  if (!data.rolesAvailable.includes(rname)) return { ok: false, error: 'Role not found' };
  data.rolesAvailable = data.rolesAvailable.filter(r => r !== rname);
  delete data.rolesPermissions[rname];
  for (const rec of Object.values(data.users)) {
    rec.roles = rec.roles.filter(r => r !== rname);
  }
  writeUsersRolesFile(CREDENTIALS_PATH, data);
  return { ok: true };
}

export function getPermissionCatalog() { return PERMISSION_CATALOG; }

export function hasPermission(username: string, perm: string): boolean {
  const data = parseUsersRolesFile(CREDENTIALS_PATH);
  const key = Object.keys(data.users).find(k => k.toLowerCase() === String(username||'').toLowerCase());
  const user = key ? data.users[key] : undefined;
  if (!user) return false;
  if (user.roles.includes('Founder')) return true; // superuser
  const perms = new Set<string>();
  for (const r of user.roles) {
    const rp = data.rolesPermissions[r] || [];
    for (const p of rp) {
      if (p === '*') return true;
      perms.add(p);
    }
  }
  return perms.has(perm);
}
