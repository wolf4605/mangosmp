import { b as clearSessionCookie } from '../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async () => {
  const clr = clearSessionCookie();
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Set-Cookie": clr, "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
