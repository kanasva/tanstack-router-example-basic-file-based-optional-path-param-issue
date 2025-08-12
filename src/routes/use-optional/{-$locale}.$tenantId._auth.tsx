import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/use-optional/{-$locale}/$tenantId/_auth"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/use-optional/-$locale/$tenantId/_auth"!
      <Outlet />
    </div>
  );
}
