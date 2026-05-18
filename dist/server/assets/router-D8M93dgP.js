import { jsx, jsxs } from "react/jsx-runtime";
import { createRootRouteWithContext, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routerWithQueryClient } from "@tanstack/react-router-with-query";
import { ConvexQueryClient } from "@convex-dev/react-query";
import { ConvexProvider } from "convex/react";
import "react";
const appCss = "/assets/app-CMczvXtc.css";
const Route$2 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8"
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      },
      {
        title: "App"
      }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" }
    ]
  }),
  errorComponent: ({ error }) => /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-black text-white flex items-center justify-center p-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-6xl font-black italic text-yellow-400 mb-6 tracking-tighter", children: "ERROR" }),
    /* @__PURE__ */ jsx("p", { className: "font-bold uppercase tracking-widest text-xs opacity-50 mb-8", children: error.message }),
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => window.location.reload(),
        className: "bg-white text-black px-8 py-3 font-black uppercase tracking-widest text-xs hover:bg-yellow-400 transition-all",
        children: "Refresh Page"
      }
    )
  ] }) }),
  pendingComponent: () => /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-black flex items-center justify-center", children: /* @__PURE__ */ jsx("div", { className: "w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" }) }),
  notFoundComponent: () => /* @__PURE__ */ jsx("div", { children: "Route not found" }),
  component: RootComponent
});
function RootComponent() {
  return /* @__PURE__ */ jsx(RootDocument, { children: /* @__PURE__ */ jsx(Outlet, {}) });
}
function RootDocument({ children }) {
  return /* @__PURE__ */ jsxs("html", { children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
const $$splitComponentImporter$1 = () => import("./admin-NHGfUEGv.js");
const Route$1 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-DWdoZXn3.js");
const Route = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const AdminRoute = Route$1.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$2
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$2
});
const rootRouteChildren = {
  IndexRoute,
  AdminRoute
};
const routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
  const CONVEX_URL = "http://127.0.0.1:3210";
  const convexQueryClient = new ConvexQueryClient(CONVEX_URL);
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        queryKeyHashFn: convexQueryClient.hashFn(),
        queryFn: convexQueryClient.queryFn(),
        gcTime: 5e3
      }
    }
  });
  convexQueryClient.connect(queryClient);
  const router = routerWithQueryClient(
    createRouter({
      routeTree,
      defaultPreload: "intent",
      context: { queryClient },
      scrollRestoration: true,
      defaultPreloadStaleTime: 0,
      // Let React Query handle all caching
      defaultErrorComponent: (err) => /* @__PURE__ */ jsx("p", { children: err.error.stack }),
      defaultNotFoundComponent: () => /* @__PURE__ */ jsx("p", { children: "not found" }),
      Wrap: ({ children }) => /* @__PURE__ */ jsx(ConvexProvider, { client: convexQueryClient.convexClient, children })
    }),
    queryClient
  );
  return router;
}
export {
  getRouter
};
