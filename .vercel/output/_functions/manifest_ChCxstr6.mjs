import 'kleur/colors';
import { p as decodeKey } from './chunks/astro/server_BsxYSM0h.mjs';
import 'clsx';
import 'cookie';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_CsB7s0E5.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///E:/mangosmp.github.io/","cacheDir":"file:///E:/mangosmp.github.io/node_modules/.astro/","outDir":"file:///E:/mangosmp.github.io/dist/","srcDir":"file:///E:/mangosmp.github.io/src/","publicDir":"file:///E:/mangosmp.github.io/public/","buildClientDir":"file:///E:/mangosmp.github.io/dist/client/","buildServerDir":"file:///E:/mangosmp.github.io/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin","isIndex":false,"type":"page","pattern":"^\\/admin\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin.astro","pathname":"/admin","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/login","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/login\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"login","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/login.ts","pathname":"/api/login","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/logout","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/logout\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"logout","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/logout.ts","pathname":"/api/logout","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/staff/roles","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/staff\\/roles\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"staff","dynamic":false,"spread":false}],[{"content":"roles","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/staff/roles.ts","pathname":"/api/staff/roles","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/staff/users","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/staff\\/users\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"staff","dynamic":false,"spread":false}],[{"content":"users","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/staff/users.ts","pathname":"/api/staff/users","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/wiki/create","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/wiki\\/create\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"create","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/wiki/create.ts","pathname":"/api/wiki/create","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/wiki/delete","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/wiki\\/delete\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"delete","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/wiki/delete.ts","pathname":"/api/wiki/delete","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/wiki/get","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/wiki\\/get\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"get","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/wiki/get.ts","pathname":"/api/wiki/get","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/wiki/list","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/wiki\\/list\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"list","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/wiki/list.ts","pathname":"/api/wiki/list","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/wiki/save","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/wiki\\/save\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"save","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/wiki/save.ts","pathname":"/api/wiki/save","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/staff","isIndex":false,"type":"page","pattern":"^\\/staff\\/?$","segments":[[{"content":"staff","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/staff.astro","pathname":"/staff","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/wiki/commands","isIndex":false,"type":"page","pattern":"^\\/wiki\\/commands\\/?$","segments":[[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"commands","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/wiki/commands.astro","pathname":"/wiki/commands","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/wiki/getting-started","isIndex":false,"type":"page","pattern":"^\\/wiki\\/getting-started\\/?$","segments":[[{"content":"wiki","dynamic":false,"spread":false}],[{"content":"getting-started","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/wiki/getting-started.astro","pathname":"/wiki/getting-started","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/wiki","isIndex":false,"type":"page","pattern":"^\\/wiki\\/?$","segments":[[{"content":"wiki","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/wiki.astro","pathname":"/wiki","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"site":"https://mangosmp.org","base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["E:/mangosmp.github.io/src/pages/admin.astro",{"propagation":"none","containsHead":true}],["E:/mangosmp.github.io/src/pages/staff.astro",{"propagation":"none","containsHead":true}],["E:/mangosmp.github.io/src/pages/wiki/commands.astro",{"propagation":"none","containsHead":true}],["E:/mangosmp.github.io/src/pages/wiki/getting-started.astro",{"propagation":"none","containsHead":true}],["E:/mangosmp.github.io/src/pages/wiki.astro",{"propagation":"none","containsHead":true}],["E:/mangosmp.github.io/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/admin@_@astro":"pages/admin.astro.mjs","\u0000@astro-page:src/pages/api/login@_@ts":"pages/api/login.astro.mjs","\u0000@astro-page:src/pages/api/logout@_@ts":"pages/api/logout.astro.mjs","\u0000@astro-page:src/pages/api/staff/roles@_@ts":"pages/api/staff/roles.astro.mjs","\u0000@astro-page:src/pages/api/staff/users@_@ts":"pages/api/staff/users.astro.mjs","\u0000@astro-page:src/pages/api/wiki/create@_@ts":"pages/api/wiki/create.astro.mjs","\u0000@astro-page:src/pages/api/wiki/delete@_@ts":"pages/api/wiki/delete.astro.mjs","\u0000@astro-page:src/pages/api/wiki/get@_@ts":"pages/api/wiki/get.astro.mjs","\u0000@astro-page:src/pages/api/wiki/list@_@ts":"pages/api/wiki/list.astro.mjs","\u0000@astro-page:src/pages/api/wiki/save@_@ts":"pages/api/wiki/save.astro.mjs","\u0000@astro-page:src/pages/staff@_@astro":"pages/staff.astro.mjs","\u0000@astro-page:src/pages/wiki/commands@_@astro":"pages/wiki/commands.astro.mjs","\u0000@astro-page:src/pages/wiki/getting-started@_@astro":"pages/wiki/getting-started.astro.mjs","\u0000@astro-page:src/pages/wiki@_@astro":"pages/wiki.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_ChCxstr6.mjs","E:/mangosmp.github.io/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_CrwVFFIM.mjs","E:/mangosmp.github.io/src/pages/admin.astro?astro&type=script&index=0&lang.ts":"assets/admin.astro_astro_type_script_index_0_lang.BeCBC5Xg.js","E:/mangosmp.github.io/src/pages/staff.astro?astro&type=script&index=0&lang.ts":"assets/staff.astro_astro_type_script_index_0_lang.CwKWEJI5.js","E:/mangosmp.github.io/src/pages/staff.astro?astro&type=script&index=1&lang.ts":"assets/staff.astro_astro_type_script_index_1_lang.CkMvNMUN.js","E:/mangosmp.github.io/src/components/Navigation.astro?astro&type=script&index=0&lang.ts":"assets/Navigation.astro_astro_type_script_index_0_lang.CgVrxd_l.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["E:/mangosmp.github.io/src/pages/staff.astro?astro&type=script&index=0&lang.ts","const e=document.getElementById(\"login-error\"),n=new URLSearchParams(location.search),t=n.get(\"login\");t===\"failed\"&&(e.textContent=\"Invalid username or password.\",e.style.display=\"block\");t===\"missing\"&&(e.textContent=\"Please enter both username and password.\",e.style.display=\"block\");"],["E:/mangosmp.github.io/src/components/Navigation.astro?astro&type=script&index=0&lang.ts","function l(){const e=document.getElementById(\"nav-toggle\"),n=document.getElementById(\"nav-menu\"),o=document.querySelectorAll(\".nav-link\"),s=document.body,d=()=>{n?.classList.add(\"active\"),e?.classList.add(\"active\"),s.classList.add(\"menu-open\"),e&&e.setAttribute(\"aria-expanded\",\"true\")},i=()=>{n?.classList.remove(\"active\"),e?.classList.remove(\"active\"),s.classList.remove(\"menu-open\"),e&&e.setAttribute(\"aria-expanded\",\"false\")};e?.addEventListener(\"click\",()=>{!n?.classList.contains(\"active\")?d():i()}),o.forEach(t=>{t.addEventListener(\"click\",()=>{i()})}),document.addEventListener(\"click\",t=>{!n?.contains(t.target)&&!e?.contains(t.target)&&n?.classList.contains(\"active\")&&i()}),document.addEventListener(\"keydown\",t=>{t.key===\"Escape\"&&n?.classList.contains(\"active\")&&i()});let a;const c=()=>{clearTimeout(a),a=setTimeout(()=>{window.innerWidth>992&&i()},100)};window.addEventListener(\"resize\",c),window.addEventListener(\"orientationchange\",c)}document.addEventListener(\"DOMContentLoaded\",()=>{l()});"]],"assets":["/banner.webp","/Discord-Symbol-White.svg","/logo.png","/logo_large.png","/MC_Play_together.png","/MC_Survival.png","/MC_Wave.png","/Reddit_Icon.svg","/robots.txt","/tiktok_logo.png","/assets/admin.astro_astro_type_script_index_0_lang.BeCBC5Xg.js","/assets/staff.astro_astro_type_script_index_1_lang.CkMvNMUN.js","/icons/copy.svg","/icons/join.svg","/styles/main.css"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"1Y3Z2/nOzvQn+F4X7i3UvHTr3BMIA0+BvU3fP9mB1rI="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
