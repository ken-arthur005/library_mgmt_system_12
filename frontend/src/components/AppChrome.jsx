import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function AppChrome({ children }) {
  const { user, logout, isLibrarian } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const activeKey = pathname.startsWith('/books/') ? '/catalog'
    : pathname.startsWith('/dashboard') ? pathname.split('/').slice(0, 2).join('/') || '/dashboard'
    : pathname;

  const navItems = isLibrarian
    ? [
        { to: '/dashboard',             label: 'Dashboard' },
        { to: '/dashboard/catalog',     label: 'Catalogue' },
        { to: '/dashboard/approvals',   label: 'Approvals' },
        { to: '/dashboard/overdue',     label: 'Overdue' },
        { to: '/dashboard/members',     label: 'Members' },
      ]
    : [
        { to: '/catalog', label: 'Catalogue' },
        { to: '/loans',   label: 'My Loans' },
        { to: '/profile', label: 'Profile' },
      ];

  const name    = user?.full_name || '';
  const initial = name[0]?.toUpperCase() || 'U';
  const roleLabel = isLibrarian ? 'Librarian' : (user?.member_type ? user.member_type.charAt(0) + user.member_type.slice(1).toLowerCase() + ' Member' : 'Member');

  return (
    <>
      <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'var(--primary)', borderBottom: '1px solid var(--primary-deep)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px', height: 56, display: 'flex', alignItems: 'center', gap: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <img src="/logo.png" alt="KNUST Library" style={{ height: 36, width: 'auto', display: 'block' }} />
          </div>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            {navItems.map(({ to, label }) => {
              const isActive = to === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(to);
              return (
                <Link key={to} to={to} style={{ position: 'relative', color: isActive ? '#fff' : 'rgba(255,255,255,.7)', border: 'none', padding: '8px 14px', font: `${isActive ? 600 : 500} 14px var(--ui)`, cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>
                  {label}
                  {isActive && <span style={{ position: 'absolute', bottom: 0, left: 14, right: 14, height: 2, borderRadius: 1, background: 'var(--accent)' }} />}
                </Link>
              );
            })}
          </nav>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
            <div style={{ textAlign: 'right', lineHeight: 1.25 }}>
              <div style={{ font: '600 13.5px var(--ui)', color: '#fff' }}>{name}</div>
              <div style={{ font: '400 12px var(--ui)', color: 'rgba(255,255,255,.65)' }}>{roleLabel}</div>
            </div>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,.15)', color: '#fff', font: '600 13px var(--ui)', flexShrink: 0 }}>{initial}</span>
            <button
              onClick={handleLogout}
              title="Sign out"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: 8, background: 'transparent', border: '1px solid rgba(255,255,255,.25)', color: 'rgba(255,255,255,.8)', cursor: 'pointer' }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
