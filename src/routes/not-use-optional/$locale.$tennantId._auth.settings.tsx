import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/not-use-optional/$locale/$tennantId/_auth/settings"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>Hello "/not-use-optional/$locale/$tennantId/_auth/settings"!</div>
  );
}
