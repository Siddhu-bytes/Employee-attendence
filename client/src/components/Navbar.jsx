import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, Users, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar glass-header">
      <Link to="/" className="logo">
        <CalendarCheck size={28} color="var(--primary)" />
        AttendEase
      </Link>
      <div className="nav-links">
        <Link to="/" className={`nav-link flex-between ${location.pathname === '/' ? 'active' : ''}`} style={{gap: '6px'}}>
          <LayoutDashboard size={18} />
          Dashboard
        </Link>
        <Link to="/employees" className={`nav-link flex-between ${location.pathname === '/employees' ? 'active' : ''}`} style={{gap: '6px'}}>
          <Users size={18} />
          Employees
        </Link>
        <Link to="/attendance" className={`nav-link flex-between ${location.pathname === '/attendance' ? 'active' : ''}`} style={{gap: '6px'}}>
          <CalendarCheck size={18} />
          Attendance
        </Link>
      </div>
    </nav>
  );
}
