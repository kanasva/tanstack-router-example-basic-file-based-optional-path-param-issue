import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/not-use-optional/$locale/$tennantId/_auth"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/not-use-optional/$locale/$tennantId/_auth"!
      <Outlet />
    </div>
  );
}
