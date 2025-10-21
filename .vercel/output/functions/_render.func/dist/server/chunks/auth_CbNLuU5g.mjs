import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const CREDENTIALS_TXT_PATH = path.resolve(process.cwd(), "src/config/staff-users.txt");
const CREDENTIALS_JSON_PATH = path.resolve(process.cwd(), "src/config/staff-users.json");
const COOKIE_NAME = "mango_staff";
const COOKIE_SECRET = process.env.AUTH_SECRET || "dev-secret-change-me";
const COOKIE_MAX_AGE = 60 * 60 * 8;
const PERMISSION_CATALOG = [
  { id: "wiki", label: "Wiki", items: [
    { key: "wiki.view", label: "View Pages" },
    { key: "wiki.create", label: "Create Page" },
    { key: "wiki.edit", label: "Edit Page" },
    { key: "wiki.delete", label: "Delete Page" }
  ] },
  { id: "users", label: "Users", items: [
    { key: "users.view", label: "View Users" },
    { key: "users.add", label: "Add User" },
    { key: "users.remove", label: "Remove User" },
    { key: "users.editRoles", label: "Edit User Roles" }
  ] },
  { id: "roles", label: "Roles & Permissions", items: [
    { key: "roles.view", label: "View Roles" },
    { key: "roles.create", label: "Create Role" },
    { key: "roles.delete", label: "Delete Role" },
    { key: "roles.editPermissions", label: "Edit Role Permissions" }
  ] },
  { id: "admin", label: "Admin Panel", items: [
    { key: "admin.access", label: "Access Admin Panel" }
  ] }
];
const ALL_PERMISSION_KEYS = PERMISSION_CATALOG.flatMap((c) => c.items.map((i) => i.key));
function normalizeRole(role) {
  const r = String(role || "").trim().toLowerCase();
  const map = {
    "founder": "Founder",
    "owner": "Founder",
    "development access": "Development Access",
    "development_access": "Development Access",
    "development": "Development Access",
    "dev": "Development Access",
    "admin": "Admin",
    "administrator": "Admin",
    "moderator": "Moderator",
    "mod": "Moderator",
    "helper": "Helper",
    "support": "Helper"
  };
  return map[r] || null;
}
function readJSON() {
  try {
    if (fs.existsSync(CREDENTIALS_JSON_PATH)) {
      const raw = fs.readFileSync(CREDENTIALS_JSON_PATH, "utf8");
      const data = JSON.parse(raw);
      return data;
    }
  } catch (e) {
  }
  const migrated = migrateFromTxt();
  writeJSON(migrated);
  return migrated;
}
function writeJSON(data) {
  const pretty = JSON.stringify(data, null, 2);
  fs.mkdirSync(path.dirname(CREDENTIALS_JSON_PATH), { recursive: true });
  fs.writeFileSync(CREDENTIALS_JSON_PATH, pretty);
}
function stripInlineComment(line) {
  const i = line.indexOf("#");
  return i >= 0 ? line.slice(0, i) : line;
}
function migrateFromTxt() {
  const defaults = {
    rolesAvailable: ["Founder", "Development Access", "Admin", "Moderator", "Helper"],
    rolesPermissions: {
      "Founder": ["*"],
      "Admin": ["admin.access", "wiki.view", "wiki.create", "wiki.edit", "wiki.delete", "users.view", "users.add", "users.remove", "users.editRoles", "roles.view", "roles.editPermissions", "roles.create", "roles.delete"],
      "Moderator": ["admin.access", "wiki.view", "wiki.edit"],
      "Helper": ["wiki.view"],
      "Development Access": ["wiki.view", "wiki.create"]
    },
    users: {
      admin: { password: "adminpassword9", roles: ["Founder", "Admin"] },
      founded1: { password: "adminpassword8", roles: ["Founder"] },
      mod: { password: "modpassword3", roles: ["Moderator"] }
    }
  };
  if (!fs.existsSync(CREDENTIALS_TXT_PATH)) return defaults;
  try {
    const raw = fs.readFileSync(CREDENTIALS_TXT_PATH, "utf8");
    const lines = raw.split(/\r?\n/);
    const out = { rolesAvailable: defaults.rolesAvailable.slice(), rolesPermissions: {}, users: {} };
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
          if (Array.isArray(arr) && arr.length) out.rolesAvailable = Array.from(new Set(arr.map((x) => normalizeRole(x) || x)));
        } catch {
        }
        continue;
      }
      if (line.startsWith("[")) {
        let block = line;
        while (!block.includes("]") && i < lines.length) block += "\n" + lines[i++];
        const content = block.replace(/^\[/, "").replace(/]$/, "");
        const kv = {};
        const re = /([A-Za-z_][A-Za-z0-9_\s]*)\s*:\s*(\[[^\]]*\]|"[^"]*"|'[^']*'|[^\s]+)/g;
        let m;
        while (m = re.exec(content)) kv[m[1].trim().toLowerCase()] = m[2].trim();
        if (kv["role"]) {
          const roleName = (kv["role"] || "").replace(/^['\"]|['\"]$/g, "");
          let perms = [];
          try {
            perms = JSON.parse(kv["permissions"] || "[]");
          } catch {
          }
          out.rolesPermissions[normalizeRole(roleName) || roleName] = Array.isArray(perms) ? perms : [];
        } else if (kv["username"] || kv["user"]) {
          const user = (kv["username"] || kv["user"]).replace(/^['\"]|['\"]$/g, "");
          const pass = (kv["password"] || "").replace(/^['\"]|['\"]$/g, "");
          let roles = [];
          try {
            const arr = JSON.parse(kv["roles"] || "[]");
            if (Array.isArray(arr)) roles = arr;
          } catch {
          }
          out.users[user] = { password: pass, roles: roles.map((r) => normalizeRole(r) || r) };
        }
      }
    }
    for (const r of out.rolesAvailable) {
      if (!out.rolesPermissions[r]) out.rolesPermissions[r] = defaults.rolesPermissions[r] || [];
    }
    const founderCount = Object.values(out.users).filter((u) => u.roles.includes("Founder")).length;
    if (founderCount === 0) out.users["admin"] = defaults.users.admin;
    return out;
  } catch {
    return defaults;
  }
}
function sign(value) {
  return crypto.createHmac("sha256", COOKIE_SECRET).update(value).digest("hex");
}
function createSessionCookie(username) {
  const payload = Buffer.from(JSON.stringify({ u: username, ts: Date.now() }), "utf8").toString("base64url");
  const sig = sign(payload);
  return `${COOKIE_NAME}=${payload}.${sig}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`;
}
function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
function getSessionUsernameFromRequest(req) {
  const cookie = req.headers.get("cookie") || "";
  const part = cookie.split(/;\s*/).find((c) => c.startsWith(`${COOKIE_NAME}=`));
  if (!part) return null;
  const value = part.substring(COOKIE_NAME.length + 1);
  const dot = value.lastIndexOf(".");
  if (dot < 0) return null;
  const payload = value.slice(0, dot);
  const sig = value.slice(dot + 1);
  if (sign(payload) !== sig) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data?.u || null;
  } catch {
    return null;
  }
}
function validateCredentials(username, password) {
  const data = readJSON();
  const key = Object.keys(data.users).find((k) => k.toLowerCase() === String(username || "").toLowerCase());
  if (!key) return false;
  return data.users[key].password === password;
}
function getAvailableRoles() {
  return readJSON().rolesAvailable;
}
function getUserRoles(username) {
  const data = readJSON();
  const key = Object.keys(data.users).find((k) => k.toLowerCase() === String(username || "").toLowerCase());
  return key ? data.users[key].roles || [] : [];
}
function isFounder(username) {
  return getUserRoles(username).includes("Founder");
}
function listUsersWithRoles() {
  const data = readJSON();
  return Object.entries(data.users).map(([u, rec]) => ({ username: u, roles: rec.roles || [] }));
}
function setAvailableRoles(operator, roles) {
  if (!isFounder(operator)) return { ok: false, error: "Forbidden" };
  const normalized = Array.from(new Set((roles || []).map((r) => normalizeRole(r)).filter(Boolean)));
  if (!normalized.includes("Founder")) return { ok: false, error: "Founder role is required" };
  const data = readJSON();
  const old = new Set(data.rolesAvailable);
  data.rolesAvailable = normalized;
  for (const r of normalized) if (!data.rolesPermissions[r]) data.rolesPermissions[r] = [];
  for (const r of Array.from(old)) if (!normalized.includes(r)) delete data.rolesPermissions[r];
  let founders = 0;
  for (const rec of Object.values(data.users)) {
    rec.roles = rec.roles.filter((r) => normalized.includes(r));
    if (rec.roles.includes("Founder")) founders++;
  }
  if (founders === 0) return { ok: false, error: "At least one Founder user required" };
  writeJSON(data);
  return { ok: true };
}
function setUserRoles(operator, target, roles) {
  if (!isFounder(operator)) return { ok: false, error: "Forbidden" };
  const data = readJSON();
  if (!data.users[target]) return { ok: false, error: "User not found" };
  const allowed = new Set(data.rolesAvailable);
  const newRoles = Array.from(new Set((roles || []).map((r) => normalizeRole(r)).filter((r) => !!r && allowed.has(r))));
  if (operator === target && !newRoles.includes("Founder")) return { ok: false, error: "Cannot remove your own Founder role" };
  const otherFounders = Object.entries(data.users).filter(([u, rec]) => u !== target && rec.roles.includes("Founder")).length;
  if (otherFounders === 0 && !newRoles.includes("Founder")) return { ok: false, error: "At least one Founder required" };
  data.users[target].roles = newRoles;
  writeJSON(data);
  return { ok: true };
}
function addUser(operator, username, password, roles) {
  const meCan = hasPermission(operator, "users.add");
  if (!meCan) return { ok: false, error: "Forbidden" };
  const data = readJSON();
  if (!username || !password) return { ok: false, error: "Missing username or password" };
  if (data.users[username]) return { ok: false, error: "User exists" };
  const allowed = new Set(data.rolesAvailable);
  const r = Array.from(new Set((roles || []).map((x) => normalizeRole(x)).filter((x) => !!x && allowed.has(x))));
  data.users[username] = { password, roles: r };
  writeJSON(data);
  return { ok: true };
}
function removeUser(operator, username) {
  if (!hasPermission(operator, "users.remove")) return { ok: false, error: "Forbidden" };
  if (operator === username) return { ok: false, error: "Cannot remove yourself" };
  const data = readJSON();
  if (!data.users[username]) return { ok: false, error: "User not found" };
  const isTargetFounder = data.users[username].roles.includes("Founder");
  if (isTargetFounder) {
    const others = Object.entries(data.users).filter(([u, rec]) => u !== username && rec.roles.includes("Founder")).length;
    if (others === 0) return { ok: false, error: "Cannot remove last Founder" };
  }
  delete data.users[username];
  writeJSON(data);
  return { ok: true };
}
function getRolesPermissions() {
  return readJSON().rolesPermissions;
}
function setRolePermissions(operator, role, perms) {
  if (!hasPermission(operator, "roles.editPermissions")) return { ok: false, error: "Forbidden" };
  const data = readJSON();
  const rname = normalizeRole(role) || String(role || "").trim();
  if (!rname || !data.rolesAvailable.includes(rname)) return { ok: false, error: "Role not found" };
  if (rname === "Founder") return { ok: false, error: "Cannot edit Founder permissions" };
  const clean = Array.from(new Set((perms || []).filter((p) => ALL_PERMISSION_KEYS.includes(p))));
  data.rolesPermissions[rname] = clean;
  writeJSON(data);
  return { ok: true };
}
function createRole(operator, role) {
  if (!hasPermission(operator, "roles.create")) return { ok: false, error: "Forbidden" };
  const data = readJSON();
  const rname = normalizeRole(role) || String(role || "").trim();
  if (!rname) return { ok: false, error: "Invalid role" };
  if (data.rolesAvailable.includes(rname)) return { ok: false, error: "Role exists" };
  data.rolesAvailable.push(rname);
  data.rolesPermissions[rname] = [];
  writeJSON(data);
  return { ok: true };
}
function deleteRole(operator, role) {
  if (!hasPermission(operator, "roles.delete")) return { ok: false, error: "Forbidden" };
  const data = readJSON();
  const rname = normalizeRole(role) || String(role || "").trim();
  if (rname === "Founder") return { ok: false, error: "Cannot delete Founder role" };
  if (!data.rolesAvailable.includes(rname)) return { ok: false, error: "Role not found" };
  data.rolesAvailable = data.rolesAvailable.filter((r) => r !== rname);
  delete data.rolesPermissions[rname];
  for (const rec of Object.values(data.users)) rec.roles = rec.roles.filter((r) => r !== rname);
  writeJSON(data);
  return { ok: true };
}
function getPermissionCatalog() {
  return PERMISSION_CATALOG;
}
function hasPermission(username, perm) {
  const data = readJSON();
  const key = Object.keys(data.users).find((k) => k.toLowerCase() === String(username || "").toLowerCase());
  if (!key) return false;
  const user = data.users[key];
  if (user.roles.includes("Founder")) return true;
  const perms = /* @__PURE__ */ new Set();
  for (const r of user.roles) {
    const rp = data.rolesPermissions[r] || [];
    for (const p of rp) {
      if (p === "*") return true;
      perms.add(p);
    }
  }
  return perms.has(perm);
}

export { getUserRoles as a, clearSessionCookie as b, createSessionCookie as c, getRolesPermissions as d, getAvailableRoles as e, getPermissionCatalog as f, getSessionUsernameFromRequest as g, hasPermission as h, createRole as i, deleteRole as j, isFounder as k, listUsersWithRoles as l, setUserRoles as m, addUser as n, setAvailableRoles as o, removeUser as r, setRolePermissions as s, validateCredentials as v };
