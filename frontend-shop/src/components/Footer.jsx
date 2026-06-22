import { Link } from 'react-router-dom';
import { Smartphone, Cpu, Tv, Gamepad2, Headphones, Mail, Phone, MapPin } from 'lucide-react';

// Social icons inline SVG to avoid lucide-react export issues
const IconInstagram = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
);
const IconFacebook = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
);
const IconTwitter = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
    </svg>
);

const Footer = () => {
    return (
        <footer style={{ background: '#1a0a12', color: '#f9a8d4' }} className="mt-5 pt-5 pb-3">
            <div className="container">
                <div className="row g-5 pb-4">

                    {/* Brand */}
                    <div className="col-lg-4 col-md-6">
                        <h3 className="fw-bold mb-3" style={{ color: '#ec4899', fontSize: '1.8rem' }}>
                            OuinoStore
                        </h3>
                        <p className="mb-4" style={{ color: '#f9a8d4', lineHeight: '1.8', opacity: 0.8 }}>
                            La boutique tech n°1 au Maroc. Smartphones, laptops, consoles et accessoires
                            des plus grandes marques — livrés chez vous en 24h.
                        </p>
                        <div className="d-flex gap-3">
                            {[
                                { icon: <IconInstagram />, href: '#' },
                                { icon: <IconFacebook />,  href: '#' },
                                { icon: <IconTwitter />,   href: '#' },
                            ].map((s, i) => (
                                <a key={i} href={s.href}
                                    className="d-flex align-items-center justify-content-center rounded-circle"
                                    style={{
                                        width: '40px', height: '40px',
                                        background: 'rgba(236,72,153,0.15)',
                                        color: '#ec4899',
                                        transition: 'background 0.2s, color 0.2s',
                                        textDecoration: 'none',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = '#ec4899'; e.currentTarget.style.color = '#fff'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(236,72,153,0.15)'; e.currentTarget.style.color = '#ec4899'; }}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Catégories */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="fw-bold text-white mb-4 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.75rem' }}>
                            Catégories
                        </h6>
                        <ul className="list-unstyled d-flex flex-column gap-2">
                            {[
                                { icon: <Smartphone size={14} />, label: 'Smartphones' },
                                { icon: <Cpu size={14} />,        label: 'PC Portables' },
                                { icon: <Tv size={14} />,         label: 'Télévisions' },
                                { icon: <Gamepad2 size={14} />,   label: 'Consoles & Jeux' },
                                { icon: <Headphones size={14} />, label: 'Accessoires' },
                            ].map(cat => (
                                <li key={cat.label}>
                                    <Link to="/products"
                                        className="d-flex align-items-center gap-2 text-decoration-none"
                                        style={{ color: '#f9a8d4', opacity: 0.75, transition: 'opacity 0.2s' }}
                                        onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                        onMouseLeave={e => e.currentTarget.style.opacity = 0.75}
                                    >
                                        {cat.icon} {cat.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Navigation */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="fw-bold text-white mb-4 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.75rem' }}>
                            Navigation
                        </h6>
                        <ul className="list-unstyled d-flex flex-column gap-2">
                            {[
                                { label: 'Accueil',       to: '/about' },
                                { label: 'Boutique',      to: '/products' },
                                { label: 'Mon panier',    to: '/cart' },
                                { label: 'Mes favoris',   to: '/favorites' },
                                { label: 'Mes commandes', to: '/orders' },
                                { label: 'Mon profil',    to: '/profile' },
                            ].map(link => (
                                <li key={link.label}>
                                    <Link to={link.to}
                                        className="text-decoration-none"
                                        style={{ color: '#f9a8d4', opacity: 0.75, transition: 'opacity 0.2s' }}
                                        onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                        onMouseLeave={e => e.currentTarget.style.opacity = 0.75}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-lg-4 col-md-6">
                        <h6 className="fw-bold text-white mb-4 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.75rem' }}>
                            Contact
                        </h6>
                        <ul className="list-unstyled d-flex flex-column gap-3">
                            <li className="d-flex align-items-start gap-3">
                                <MapPin size={18} style={{ color: '#ec4899', flexShrink: 0, marginTop: '2px' }} />
                                <span style={{ color: '#f9a8d4', opacity: 0.8, lineHeight: '1.6' }}>
                                    Avenue de la Ligue Arabe,<br />Casablanca, Maroc
                                </span>
                            </li>
                            <li className="d-flex align-items-center gap-3">
                                <Phone size={18} style={{ color: '#ec4899', flexShrink: 0 }} />
                                <span style={{ color: '#f9a8d4', opacity: 0.8 }}>+212 600 000 000</span>
                            </li>
                            <li className="d-flex align-items-center gap-3">
                                <Mail size={18} style={{ color: '#ec4899', flexShrink: 0 }} />
                                <span style={{ color: '#f9a8d4', opacity: 0.8 }}>contact@ouinostore.ma</span>
                            </li>
                        </ul>

                        {/* Newsletter */}
                        <div className="mt-4">
                            <p className="small fw-semibold text-white mb-2">Newsletter</p>
                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="votre@email.com"
                                    className="form-control border-0"
                                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
                                />
                                <button
                                    className="btn fw-bold px-3"
                                    style={{ background: '#ec4899', color: '#fff', border: 'none' }}
                                >
                                    OK
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-top pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2"
                    style={{ borderColor: 'rgba(236,72,153,0.2)' }}>
                    <p className="mb-0 small" style={{ color: '#f9a8d4', opacity: 0.5 }}>
                        © 2024 Ouino Store. Tous droits réservés.
                    </p>
                    <div className="d-flex gap-3">
                        {['Confidentialité', 'CGV', 'Mentions légales'].map(t => (
                            <a key={t} href="#"
                                className="text-decoration-none small"
                                style={{ color: '#f9a8d4', opacity: 0.5 }}>
                                {t}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
