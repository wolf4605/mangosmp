import { v as validateCredentials, c as createSessionCookie } from '../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ request }) => {
  try {
    const url = new URL(request.url);
    const accept = request.headers.get("accept") || "";
    const contentType = request.headers.get("content-type") || "";
    let username = "";
    let password = "";
    let redirectTo = url.searchParams.get("redirect") || "";
    if (contentType.includes("application/json")) {
      const data = await request.json().catch(() => ({}));
      username = String(data?.username || "").trim();
      password = String(data?.password || "");
      if (!redirectTo) redirectTo = String(data?.redirect || "");
    } else if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      username = String(form.get("username") || "").trim();
      password = String(form.get("password") || "");
      if (!redirectTo) redirectTo = String(form.get("redirect") || "");
    } else {
      const text = await request.text().catch(() => "");
      if (text) {
        try {
          const data = JSON.parse(text);
          username = String(data?.username || "").trim();
          password = String(data?.password || "");
          if (!redirectTo) redirectTo = String(data?.redirect || "");
        } catch {
          const sp = new URLSearchParams(text);
          username = String(sp.get("username") || "").trim();
          password = String(sp.get("password") || "");
          if (!redirectTo) redirectTo = String(sp.get("redirect") || "");
        }
      }
    }
    const wantsJSON = accept.includes("application/json") && !accept.includes("text/html");
    if (!username || !password) {
      if (!wantsJSON) return new Response(null, { status: 303, headers: { Location: "/staff?login=missing" } });
      return new Response(JSON.stringify({ ok: false, error: "Missing credentials" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    if (!validateCredentials(username, password)) {
      if (!wantsJSON) return new Response(null, { status: 303, headers: { Location: "/staff?login=failed" } });
      return new Response(JSON.stringify({ ok: false, error: "Invalid credentials" }), { status: 401, headers: { "Content-Type": "application/json" } });
    }
    const setCookie = createSessionCookie(username);
    if (!wantsJSON) return new Response(null, { status: 303, headers: { "Set-Cookie": setCookie, Location: redirectTo || "/admin" } });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Set-Cookie": setCookie, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: "Server error" }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
