import { g as getSessionUsernameFromRequest, l as listUsersWithRoles, e as getAvailableRoles, k as isFounder, m as setUserRoles, n as addUser, r as removeUser, o as setAvailableRoles } from '../../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  const users = listUsersWithRoles();
  const rolesAvailable = getAvailableRoles();
  return new Response(JSON.stringify({ ok: true, me, isFounder: isFounder(me), users, rolesAvailable }), { status: 200 });
};
const POST = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  const body = await request.json().catch(() => ({}));
  const { action } = body || {};
  if (action === "setRoles") {
    const { username, roles } = body || {};
    const res = setUserRoles(me, username, Array.isArray(roles) ? roles : []);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === "addUser") {
    const { username, password, roles } = body || {};
    const res = addUser(me, username, password, Array.isArray(roles) ? roles : []);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === "removeUser") {
    const { username } = body || {};
    const res = removeUser(me, username);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === "setRolesAvailable") {
    const { roles } = body || {};
    const res = setAvailableRoles(me, Array.isArray(roles) ? roles : []);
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
