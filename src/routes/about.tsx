import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/about"!
      {Array.from({ length: 1000 }).map((_, i) => (
        <p key={i}>Lorem {i}</p>
      ))}
    </div>
  );
}
