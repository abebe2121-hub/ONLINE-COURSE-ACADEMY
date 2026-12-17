
import { Outlet } from 'react-router-dom';

import AdminSidebar from '../components/layout/AdminSidebar';
import AdminHeader from '../components/layout/AdminHeader';

function AdminLayout() {
  return (
    <div className="admin-app">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Dashboard Area */}
      <main className="admin-main">
        {/* Header */}
        <AdminHeader />

        {/* Page Content */}
        <div className="admin-page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
