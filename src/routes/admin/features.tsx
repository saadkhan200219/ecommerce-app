import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/features')({
  component: RouteComponent,
})

function RouteComponent() {
  return( <div>Hello "/admin/features"!</div>)
}
