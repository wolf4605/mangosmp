import type { APIRoute } from 'astro';
import { getSessionUsernameFromRequest, listUsersWithRoles, setUserRoles, addUser, removeUser, isFounder, getAvailableRoles, setAvailableRoles } from '../../../utils/auth';

export const GET: APIRoute = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), { status: 401 });
  const users = listUsersWithRoles();
  const rolesAvailable = getAvailableRoles();
  return new Response(JSON.stringify({ ok: true, me, isFounder: isFounder(me), users, rolesAvailable }), { status: 200 });
};

export const POST: APIRoute = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), { status: 401 });
  const body = await request.json().catch(() => ({} as any));
  const { action } = body || {};
  if (action === 'setRoles') {
    const { username, roles } = body || {};
    const res = setUserRoles(me, username, Array.isArray(roles) ? roles : []);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === 'addUser') {
    const { username, password, roles } = body || {};
    const res = addUser(me, username, password, Array.isArray(roles) ? roles : []);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === 'removeUser') {
    const { username } = body || {};
    const res = removeUser(me, username);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  } else if (action === 'setRolesAvailable') {
    const { roles } = body || {};
    const res = setAvailableRoles(me, Array.isArray(roles) ? roles : []);
    return new Response(JSON.stringify(res), { status: res.ok ? 200 : 400 });
  }
  return new Response(JSON.stringify({ ok: false, error: 'Invalid action' }), { status: 400 });
};
