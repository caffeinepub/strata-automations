import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Apply from "./pages/Apply";
import Home from "./pages/Home";
import StrataSphere from "./pages/StrataSphere";
import StrataSync from "./pages/StrataSync";
import StrataVault from "./pages/StrataVault";
import SystemArchitecture from "./pages/SystemArchitecture";

function Layout() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#0A1E3C",
      }}
    >
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const syncRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/strata-sync",
  component: StrataSync,
});
const sphereRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/strata-sphere",
  component: StrataSphere,
});
const vaultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/strata-vault",
  component: StrataVault,
});
const archRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/system-architecture",
  component: SystemArchitecture,
});
const applyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/apply",
  component: Apply,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  syncRoute,
  sphereRoute,
  vaultRoute,
  archRoute,
  applyRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
