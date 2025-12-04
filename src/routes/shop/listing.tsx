import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/shop/listing')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/shop/listing"!</div>
}
