import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/use-optional/{-$locale}/$tenantId/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/use-optional/-$locale/$tenantId/"!</div>;
}
