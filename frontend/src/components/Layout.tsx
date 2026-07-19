import { useState, useRef, useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'

const navItems = [
  { to: '/analyse', label: 'Analyse', img: '/analyse.png', icon: 'M3 3v18h18V3H3zm16 16H5V5h14v14zM7 7h2v10H7V7zm4 0h2v10h-2V7zm4 0h2v10h-2V7z' },
  { to: '/caisse', label: 'Caisse', icon: 'M3 3v18h18V3H3zm16 16H5V5h14v14zM7 9h10v2H7V9zm0 4h10v2H7v-2zm0 4h6v2H7v-2z' },
  { to: '/produits', label: 'Produits', img: '/produits.png', icon: 'M10 2l-8 8v4h16v-4l-8-8zm0 2.828L15.172 10H4.828L10 4.828zM4 16v2h12v-2H4z' },
  { to: '/stock', label: 'Stock', img: '/stock.png', icon: 'M4 3h16v2H4V3zm0 4h16v2H4V7zm0 4h16v2H4v-2zm0 4h10v2H4v-2z' },
  { to: '/fournisseurs', label: 'Fournisseurs', img: '/fournisseurs.png', icon: 'M4 6h16v2H4V6zm0 4h16v2H4v-2zm0 4h16v2H4v-2z' },
  { to: '/factures', label: 'Factures', img: '/factures.png', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-2 15v-4H8v-2h4V7h2v4h4v2h-4v4h-2z' },
  { to: '/reglages', label: 'Réglages', icon: 'M19.14 12.94a7.07 7.07 0 0 0 .06-.94c0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a6.93 6.93 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.37 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z' },
]

export function Layout() {
  const { logout } = useAuth()
  const { loading, error, lowStockProducts, config } = useApp()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-layout">
      {loading && <div style={{ position: 'fixed', inset: 0, zIndex: 3000, background: 'rgba(243,241,236,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', color: 'var(--gray-500)' }}>Chargement...</div>}
      {error && <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 3000, background: 'var(--red-bg)', color: 'var(--red)', padding: '12px 20px', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-md)', fontSize: '0.85rem' }}>{error}</div>}
      <div className={`mobile-backdrop${menuOpen ? ' open' : ''}`} onClick={closeMenu} />
      <aside className={`sidebar${menuOpen ? ' mobile-open' : ''}`}>
        <div className="sidebar-logo">
          <div className="icon">{(config.nom || 'QP').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</div>
          <div className="text">{config.nom || 'QuincPro'}<small>Quincaillerie</small></div>
        </div>
        <div className="nav-section">Menu</div>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`} onClick={closeMenu}>
            {item.img ? (
              <img src={item.img} alt="" className="nav-img" />
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
            )}
            {item.label}
          </NavLink>
        ))}
        <div className="sidebar-spacer" />
        <div className="nav-section">Système</div>
        <button className="nav-item" onClick={() => { handleLogout(); closeMenu(); }} style={{ width: '100%', textAlign: 'left' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Déconnexion
        </button>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className="topbar-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Rechercher..." />
          </div>
          <div className="topbar-right">
            <div className="notif" title="Notifications" ref={notifRef} onClick={() => setNotifOpen(o => !o)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {lowStockProducts.length > 0 && <span className="notif-badge">{lowStockProducts.length}</span>}
              {notifOpen && lowStockProducts.length > 0 && (
                <div className="notif-dropdown">
                  <div className="notif-dropdown-header">Alertes stock</div>
                  {lowStockProducts.map(p => (
                    <div key={p.id} className="notif-item">
                      <strong>{p.nom}</strong>
                      <span>Stock: {p.quantite_stock} / seuil: {p.seuil_minimal}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="topbar-admin" style={{ cursor: 'pointer' }} onClick={() => navigate('/reglages')} title="Réglages">
              <img src="/administrator.png" alt="Admin" className="avatar-img" />
              <span className="name">{config.nom || 'Admin'}</span>
            </div>
          </div>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
