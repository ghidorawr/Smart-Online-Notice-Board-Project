import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { SettingsContext } from '../context/SettingsContext';
import { Radio, LogOut, LayoutDashboard, User, Settings as SettingsIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { settings } = useContext(SettingsContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 50, boxShadow: 'var(--shadow-sm)' }}>
      <div className="container flex items-center justify-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', borderRadius: '50%', overflow: 'hidden', width: '40px', height: '40px', boxShadow: 'var(--shadow-sm)' }}>
            <img src="/logo.png" alt="Vignan Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: '700', fontSize: '1.25rem', letterSpacing: '-0.025em', lineHeight: '1.2' }}>
              {settings?.siteTitle || 'VGNT Notices & Announcements'}
            </Link>
          </div>
        </div>

        {user ? (
          <div className="flex items-center gap-4">
            {user.role === 'ADMIN' ? (
              <>
                {location.pathname !== '/' && (
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <User size={16} />
                    {user.name} (Admin)
                  </span>
                )}
                
                {location.pathname !== '/' && (
                  <Link to="/department/General" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    General
                  </Link>
                )}
                {location.pathname === '/' || location.pathname.startsWith('/department') ? (
                  <Link to="/admin" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {location.pathname !== '/admin/settings' && (
                      <Link to="/admin/settings" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <SettingsIcon size={18} />
                        Settings
                      </Link>
                    )}
                    <button onClick={handleLogout} className="btn btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                {location.pathname !== '/' && (
                  <Link to="/department/General" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    General
                  </Link>
                )}
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <User size={16} />
                  {user.name}
                </span>
                <button onClick={handleLogout} className="btn btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-4">
            {location.pathname !== '/' && (
              <Link to="/department/General" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                General
              </Link>
            )}
            {!location.pathname.startsWith('/login') && (
              <Link to="/login" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} />
                Admin / User Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
