
import { useNavigate } from 'react-router-dom';
import useAdminAuth from '../../hooks/useAdminAuth';

function AdminHeader() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="topbar">
      <div>
        <h2 className="header-title">Administration</h2>
        <p className="header-subtitle">
          Manage your online learning platform
        </p>
      </div>

      <div className="topbar-right">
        <div className="admin-avatar">
          {(admin?.fullName || admin?.email || 'A')
            .charAt(0)
            .toUpperCase()}
        </div>

        <div className="admin-user-info">
          <strong>
            {admin?.fullName || 'Administrator'}
          </strong>
          <small>Administrator</small>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
