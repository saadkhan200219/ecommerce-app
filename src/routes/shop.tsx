import { createFileRoute,Outlet } from '@tanstack/react-router'
import ShopHeader from '@/components/layout/shop-view/shopHeader'
import { requireCustomer } from '../lib/authGuards';

export const Route = createFileRoute('/shop')({
  beforeLoad: ({ context }) => {
    requireCustomer(context);
  },
  component: ShopLayout,
});

function ShopLayout() {
  return (
    <div className="flex flex-col bg-white overflow-hidden">
      {/* common header */}
      <ShopHeader />
      <main className="flex flex-col w-full">
        <Outlet />
      </main>
    </div>
  )
}
