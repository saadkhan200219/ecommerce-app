import { createFileRoute,Outlet } from '@tanstack/react-router'
import AdminSidebar from '../components/layout/admin-view/adminSidebar'
import AdminHeader from '@/components/layout/admin-view/adminHeader'
import { requireAdmin } from '../lib/authGuards';

export const Route = createFileRoute('/admin')({
  beforeLoad: ({ context }) => {
    requireAdmin(context);
  },
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <div className="flex min-h-screen w-full">
      {/* admin sidebar */}
    <AdminSidebar/>
      <div className="flex flex-1 flex-col">
        {/* admin header */}
        <AdminHeader/>
        
        <main className="flex-1 flex-col flex bg-muted/40 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>

  ) 
  
}
