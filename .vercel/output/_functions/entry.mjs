import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_DVeTs-FQ.mjs';
import { manifest } from './manifest_ChCxstr6.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/admin.astro.mjs');
const _page2 = () => import('./pages/api/login.astro.mjs');
const _page3 = () => import('./pages/api/logout.astro.mjs');
const _page4 = () => import('./pages/api/staff/roles.astro.mjs');
const _page5 = () => import('./pages/api/staff/users.astro.mjs');
const _page6 = () => import('./pages/api/wiki/create.astro.mjs');
const _page7 = () => import('./pages/api/wiki/delete.astro.mjs');
const _page8 = () => import('./pages/api/wiki/get.astro.mjs');
const _page9 = () => import('./pages/api/wiki/list.astro.mjs');
const _page10 = () => import('./pages/api/wiki/save.astro.mjs');
const _page11 = () => import('./pages/staff.astro.mjs');
const _page12 = () => import('./pages/wiki/commands.astro.mjs');
const _page13 = () => import('./pages/wiki/getting-started.astro.mjs');
const _page14 = () => import('./pages/wiki.astro.mjs');
const _page15 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/admin.astro", _page1],
    ["src/pages/api/login.ts", _page2],
    ["src/pages/api/logout.ts", _page3],
    ["src/pages/api/staff/roles.ts", _page4],
    ["src/pages/api/staff/users.ts", _page5],
    ["src/pages/api/wiki/create.ts", _page6],
    ["src/pages/api/wiki/delete.ts", _page7],
    ["src/pages/api/wiki/get.ts", _page8],
    ["src/pages/api/wiki/list.ts", _page9],
    ["src/pages/api/wiki/save.ts", _page10],
    ["src/pages/staff.astro", _page11],
    ["src/pages/wiki/commands.astro", _page12],
    ["src/pages/wiki/getting-started.astro", _page13],
    ["src/pages/wiki.astro", _page14],
    ["src/pages/index.astro", _page15]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "e9423696-45ba-487f-8d5c-058c90a158bc",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
