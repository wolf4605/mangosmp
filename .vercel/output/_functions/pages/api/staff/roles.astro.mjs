import { g as getSessionUsernameFromRequest, h as hasPermission, d as getRolesPermissions, e as getAvailableRoles, f as getPermissionCatalog, s as setRolePermissions, i as createRole, j as deleteRole } from '../../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  if (!hasPermission(me, "roles.view")) return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), { status: 403 });
  return new Response(JSON.stringify({ ok: true, catalog: getPermissionCatalog(), roles: getAvailableRoles(), rolesPermissions: getRolesPermissions() }), { status: 200 });
};
const POST = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  const body = await request.json().catch(() => ({}));
  const action = body?.action;
  if (action === "setPermissions") {
    const { role, permissions } = body || {};
    const res = setRolePermissions(me, role, Array.isArray(permissions) ? permissions : []);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === "create") {
    const { role } = body || {};
    const res = createRole(me, role);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === "delete") {
    const { role } = body || {};
    const res = deleteRole(me, role);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  }
  return new Response(JSON.stringify({ ok: false, error: "Invalid action" }), { status: 400 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
