import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/product/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/product/"!
      <Link to="/product/$id" params={{ id: "123" }}>
        /product/123
      </Link>
    </div>
  );
}
