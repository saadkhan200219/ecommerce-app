import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/shop/account')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/shop/account"!</div>
}
