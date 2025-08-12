import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/use-optional/{-$locale}/$tenantId/_auth/settings"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/use-optional/-$locale/$tenantId/_auth/settings"!</div>;
}
