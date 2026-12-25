import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // "/" normally; the repository sub-folder when built for GitHub Pages (see vite.config.ts).
    basepath: import.meta.env.BASE_URL,
    // Static hosts serve /about/ from about/index.html, so both /about and /about/ must render.
    trailingSlash: "preserve",
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
