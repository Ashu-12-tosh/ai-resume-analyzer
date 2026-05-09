import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      height: '72px',
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(3, 5, 15, 0.85)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: '1px solid var(--border)',
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Icon */}
        <div style={{
          width: '34px', height: '34px',
          borderRadius: '9px',
          background: 'linear-gradient(135deg, var(--violet), #4f46e5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px var(--violet-glow)',
          flexShrink: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M9 12h6M9 16h6M9 8h6M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: '800',
          fontSize: '20px',
          letterSpacing: '1px',
          background: 'linear-gradient(135deg, #a78bfa, var(--cyan))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          RESUMEAI
        </span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <NavLink to="/" label="Dashboard" active={isActive('/')} />
        <NavLink to="/analyze" label="Analyze" active={isActive('/analyze')} highlight />
      </div>

      {/* User Menu */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '6px 14px',
            background: 'rgba(124,58,237,0.1)',
            border: '1px solid var(--border)',
            borderRadius: '40px',
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--violet), var(--cyan))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: '700', color: 'white',
              flexShrink: 0,
            }}>
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <span style={{ fontSize: '14px', color: 'var(--text-2)', fontWeight: '500' }}>
              {user.name?.split(' ')[0]}
            </span>
          </div>

          <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '13px' }}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

function NavLink({ to, label, active, highlight }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: 'none',
        padding: '8px 18px',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.2s ease',
        ...(highlight
          ? {
              background: active ? 'linear-gradient(135deg, var(--violet), #4f46e5)' : 'rgba(124,58,237,0.12)',
              color: 'white',
              border: '1px solid ' + (active ? 'transparent' : 'var(--border-accent)'),
              boxShadow: active ? '0 4px 16px var(--violet-glow)' : 'none',
            }
          : {
              background: active ? 'rgba(255,255,255,0.07)' : 'transparent',
              color: active ? 'var(--text-1)' : 'var(--text-2)',
              border: '1px solid ' + (active ? 'var(--border)' : 'transparent'),
            }),
      }}
    >
      {label}
    </Link>
  );
}
