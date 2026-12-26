// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves a project site from a sub-folder (https://<user>.github.io/<repo>/).
// The GitHub workflow passes that folder in SITE_BASE; everywhere else the site lives at "/".
const rawBase = process.env["SITE_BASE"] ?? "/";
const base = `/${rawBase.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

export default defineConfig({
  vite: { base },
  // Same output folders on every machine: without this, a build outside Lovable (GitHub Actions)
  // writes to .output/public instead of dist/client, which the Pages workflow uploads.
  // The preset is pinned because hosts such as Netlify make Nitro switch to their own preset,
  // which names the server file differently, so the prerender step cannot find it and the build
  // fails. Only the static pages in dist/client are published; the server bundle is build-only.
  nitro: {
    preset: "cloudflare-module",
    output: { dir: "dist", serverDir: "dist/server", publicDir: "dist/client" },
  },
  tanstackStart: {
    router: { basepath: base },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Every page is the same for all visitors, so each is written as a static HTML file at
    // build time. That lets the site run on static hosting such as GitHub Pages.
    pages: [
      { path: "/" },
      { path: "/about" },
      { path: "/services" },
      { path: "/projects" },
      { path: "/contact" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false },
  },
});
