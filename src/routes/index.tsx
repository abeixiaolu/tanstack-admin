import {
  createFileRoute,
  useElementScrollRestoration,
} from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  const scrollRestorationId = "123";
  const scrollEntry = useElementScrollRestoration({
    id: scrollRestorationId,
  });
  console.log("scrollEntry: ", scrollEntry);
  return (
    <div style={{ maxHeight: 500, overflow: "auto" }}>
      Hello "/"!
      {Array.from({ length: 1000 }).map((_, i) => (
        <p key={i}>Lorem {i}</p>
      ))}
    </div>
  );
}
