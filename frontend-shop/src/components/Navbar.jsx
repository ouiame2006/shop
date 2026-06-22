import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    ShoppingCart, Heart, MessageSquare, LogOut,
    LayoutDashboard, Menu, X
} from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
        setMenuOpen(false);
    };

    const active = (path) =>
        location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <>
            <nav style={{
                background: '#fff',
                borderBottom: '2px solid #fce7f3',
                position: 'sticky', top: 0, zIndex: 1000,
            }}>
                <div className="container d-flex align-items-center justify-content-between" style={{ height: '68px' }}>

                    {/* ── Logo ── */}
                    <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '38px', height: '38px',
                            background: 'linear-gradient(135deg, #ec4899 0%, #9d174d 100%)',
                            borderRadius: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 4px 14px rgba(236,72,153,0.4)',
                            flexShrink: 0,
                        }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                                <line x1="3" y1="6" x2="21" y2="6"/>
                                <path d="M16 10a4 4 0 0 1-8 0"/>
                            </svg>
                        </div>
                        <span style={{
                            fontSize: '1.5rem', fontWeight: 800,
                            background: 'linear-gradient(135deg, #ec4899, #9d174d)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            letterSpacing: '-0.5px',
                        }}>OuinoStore</span>
                    </Link>

                    {/* ── Center nav (desktop) ── */}
                    <div className="d-none d-lg-flex align-items-center gap-1">
                        {[
                            { to: '/about',    label: 'À propos' },
                            { to: '/products', label: 'Boutique' },
                        ].map(({ to, label }) => (
                            <Link key={to} to={to} style={{
                                textDecoration: 'none',
                                padding: '8px 16px',
                                borderRadius: '10px',
                                fontWeight: active(to) ? 700 : 500,
                                fontSize: '0.9rem',
                                color: active(to) ? '#ec4899' : '#374151',
                                background: active(to) ? '#fce7f3' : 'transparent',
                                transition: 'all 0.18s',
                            }}
                                onMouseEnter={e => { if (!active(to)) { e.currentTarget.style.background = '#fdf2f8'; e.currentTarget.style.color = '#ec4899'; } }}
                                onMouseLeave={e => { if (!active(to)) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#374151'; } }}
                            >{label}</Link>
                        ))}
                    </div>

                    {/* ── Right actions ── */}
                    <div className="d-flex align-items-center gap-2">
                        {user ? (
                            <>
                                {/* Icon buttons */}
                                {[
                                    { to: '/admin/dashboard', icon: <LayoutDashboard size={19} />, show: user.is_admin, tip: 'Admin' },
                                    { to: '/favorites',       icon: <Heart size={19} />,           show: true,          tip: 'Favoris' },
                                    { to: '/cart',            icon: <ShoppingCart size={19} />,    show: true,          tip: 'Panier' },
                                    { to: '/messages',        icon: <MessageSquare size={19} />,   show: true,          tip: 'Messages' },
                                ].filter(b => b.show).map(({ to, icon, tip }) => (
                                    <Link key={to} to={to} title={tip} style={{
                                        width: '38px', height: '38px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        borderRadius: '10px',
                                        color: active(to) ? '#ec4899' : '#6b7280',
                                        background: active(to) ? '#fce7f3' : 'transparent',
                                        textDecoration: 'none', transition: 'all 0.18s',
                                    }}
                                        onMouseEnter={e => { if (!active(to)) { e.currentTarget.style.background = '#fdf2f8'; e.currentTarget.style.color = '#ec4899'; } }}
                                        onMouseLeave={e => { if (!active(to)) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6b7280'; } }}
                                    >{icon}</Link>
                                ))}

                                {/* Divider */}
                                <div style={{ width: '1px', height: '28px', background: '#fce7f3', margin: '0 2px' }} />

                                {/* Avatar */}
                                <Link to="/profile" title="Profil" style={{ textDecoration: 'none' }}>
                                    <img
                                        src={user.profile_photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ec4899&color=fff&size=80`}
                                        alt={user.name}
                                        style={{
                                            width: '36px', height: '36px', borderRadius: '50%',
                                            objectFit: 'cover', border: '2px solid #f9a8d4',
                                            transition: 'border-color 0.18s',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.borderColor = '#ec4899'}
                                        onMouseLeave={e => e.currentTarget.style.borderColor = '#f9a8d4'}
                                    />
                                </Link>

                                {/* Logout */}
                                <button onClick={handleLogout} title="Déconnexion" style={{
                                    width: '38px', height: '38px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    borderRadius: '10px', border: 'none', cursor: 'pointer',
                                    background: 'transparent', color: '#9ca3af', transition: 'all 0.18s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.color = '#ef4444'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9ca3af'; }}
                                ><LogOut size={18} /></button>
                            </>
                        ) : (
                            <div className="d-none d-md-flex gap-2">
                                <Link to="/login" style={{
                                    padding: '8px 20px', borderRadius: '10px', fontWeight: 600,
                                    fontSize: '0.875rem', textDecoration: 'none',
                                    color: '#ec4899', border: '1.5px solid #f9a8d4',
                                    transition: 'all 0.18s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#ec4899'; e.currentTarget.style.background = '#fdf2f8'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#f9a8d4'; e.currentTarget.style.background = 'transparent'; }}
                                >Connexion</Link>
                                <Link to="/register" style={{
                                    padding: '8px 20px', borderRadius: '10px', fontWeight: 600,
                                    fontSize: '0.875rem', textDecoration: 'none', color: '#fff',
                                    background: 'linear-gradient(135deg, #ec4899, #db2777)',
                                    boxShadow: '0 4px 12px rgba(236,72,153,0.35)',
                                    transition: 'box-shadow 0.18s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 6px 18px rgba(236,72,153,0.5)'}
                                    onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(236,72,153,0.35)'}
                                >Inscription</Link>
                            </div>
                        )}

                        {/* Mobile burger */}
                        <button
                            className="d-lg-none"
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{
                                width: '38px', height: '38px', border: 'none', cursor: 'pointer',
                                background: menuOpen ? '#fce7f3' : 'transparent',
                                color: '#ec4899', borderRadius: '10px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                        >
                            {menuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {/* ── Mobile menu ── */}
                {menuOpen && (
                    <div style={{ borderTop: '1px solid #fce7f3', background: '#fff', padding: '12px 0' }}>
                        <div className="container d-flex flex-column gap-1">
                            {user && (
                                <div className="px-3 py-2 d-flex align-items-center gap-3 mb-2" style={{ background: '#fdf2f8', borderRadius: '12px' }}>
                                    <img
                                        src={user.profile_photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ec4899&color=fff`}
                                        alt={user.name}
                                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                                    />
                                    <div>
                                        <div className="fw-bold text-dark small">{user.name}</div>
                                        <div className="text-muted" style={{ fontSize: '0.7rem' }}>{user.is_admin ? 'Administrateur' : 'Client'}</div>
                                    </div>
                                </div>
                            )}
                            {[
                                { to: '/about',    label: 'À propos' },
                                { to: '/products', label: 'Boutique' },
                                ...(user ? [
                                    { to: '/favorites', label: 'Favoris' },
                                    { to: '/cart',      label: 'Panier' },
                                    { to: '/messages',  label: 'Messages' },
                                    { to: '/profile',   label: 'Mon profil' },
                                    ...(user.is_admin ? [{ to: '/admin/dashboard', label: 'Dashboard Admin' }] : []),
                                ] : [
                                    { to: '/login',    label: 'Connexion' },
                                    { to: '/register', label: 'Inscription' },
                                ]),
                            ].map(({ to, label }) => (
                                <Link key={to} to={to}
                                    onClick={() => setMenuOpen(false)}
                                    style={{
                                        padding: '10px 16px', borderRadius: '10px',
                                        textDecoration: 'none', fontWeight: 500,
                                        color: active(to) ? '#ec4899' : '#374151',
                                        background: active(to) ? '#fce7f3' : 'transparent',
                                    }}
                                >{label}</Link>
                            ))}
                            {user && (
                                <button onClick={handleLogout} style={{
                                    padding: '10px 16px', borderRadius: '10px', border: 'none',
                                    background: 'transparent', color: '#ef4444', fontWeight: 500,
                                    textAlign: 'left', cursor: 'pointer',
                                }}>Déconnexion</button>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;
