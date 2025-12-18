import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

const RootLayout = () => (
  <>
    <div
      className="p-2 flex gap-2"
      style={{
        position: "fixed",
        top: 10,
        background: "#bbb",
        width: "100%",
        padding: 10,
      }}
    >
      <Link to="/" resetScroll={false} className="[&.active]:font-bold">
        Home
      </Link>{" "}
      <Link to="/about" className="[&.active]:font-bold">
        About
      </Link>{" "}
      <Link to="/product" className="[&.active]:font-bold">
        Product
      </Link>
    </div>
    <div style={{ marginTop: 50 }}>
      <Outlet />
    </div>
    <TanStackRouterDevtools />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
