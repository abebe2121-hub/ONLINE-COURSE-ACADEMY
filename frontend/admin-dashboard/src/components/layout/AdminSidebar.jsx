
import { NavLink } from 'react-router-dom';

const navigation = [
  { label: 'Dashboard', path: '/dashboard', icon: '▦' },
  { label: 'Courses', path: '/courses', icon: '📚' },
  { label: 'Students', path: '/students', icon: '👨‍🎓' },
  { label: 'Phases / Modules', path: '/modules', icon: '📂' },
  { label: 'Lessons', path: '/lessons', icon: '🎬' },
  { label: 'Categories', path: '/categories', icon: '🏷️' },
  { label: 'Certificates', path: '/certificates', icon: '🏆' },
];

function AdminSidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">O</span>

        <div>
          <h2>OCA Admin</h2>
          <small>Learning Management</small>
        </div>
      </div>

      <nav className="sidebar-menu">
        <p className="menu-label">MAIN MENU</p>

        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `menu-link ${isActive ? 'active' : ''}`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <strong>Online Course Academy</strong>
        <small>Admin Panel v1.0</small>
      </div>
    </aside>
  );
}

export default AdminSidebar;
