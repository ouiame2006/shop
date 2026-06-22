import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ShoppingBag, ShieldCheck, ArrowRight,
    Cpu, Headphones, Tv, Gamepad2, Smartphone,
    Truck, RotateCcw, MessageCircle, BadgeCheck
} from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' },
    }),
};

const PINK      = '#cb6e9eff';
const PINK_DARK = '#e672a6ff';
const PINK_DEEP = '#cda5b5ff';

const About = () => {
    const stats = [
        { value: '10 000+', label: 'Clients satisfaits' },
        { value: '500+',    label: 'Produits disponibles' },
        { value: '5',       label: 'Catégories tech' },
        { value: '24/7',    label: 'Support client' },
    ];

    const features = [
        { icon: <BadgeCheck size={36} />, title: 'Produits 100% Authentiques',  desc: 'Tous nos produits sont officiels, garantis constructeur et livrés avec facture.' },
        { icon: <Truck size={36} />,      title: 'Livraison Rapide',             desc: 'Livraison express partout au Maroc sous 24 à 48h, avec suivi en temps réel.' },
        { icon: <RotateCcw size={36} />,  title: 'Retour Facile',               desc: '14 jours pour changer d\'avis. Retour gratuit, remboursement immédiat.' },
        { icon: <MessageCircle size={36} />, title: 'Négociation de Prix',      desc: 'Négociez directement avec notre équipe pour obtenir le meilleur prix.' },
        { icon: <ShieldCheck size={36} />, title: 'Paiement Sécurisé',          desc: 'Vos données sont protégées. Paiement sécurisé et confidentiel garanti.' },
        { icon: <ShoppingBag size={36} />, title: 'Sélection Premium',          desc: 'Nous sélectionnons uniquement les meilleures marques : Apple, Samsung, Sony et plus.' },
    ];

    const categories = [
        { icon: <Smartphone size={28} />, name: 'Smartphones' },
        { icon: <Cpu size={28} />,        name: 'PC Portables' },
        { icon: <Tv size={28} />,         name: 'Télévisions' },
        { icon: <Gamepad2 size={28} />,   name: 'Consoles & Jeux' },
        { icon: <Headphones size={28} />, name: 'Accessoires' },
    ];

    return (
        <div>
            {/* ── HERO ── */}
            <section className="py-5 mb-4" style={{
                background: `linear-gradient(135deg, ${PINK_DEEP} 0%, ${PINK_DARK} 50%, ${PINK} 100%)`,
                borderRadius: '1.5rem', overflow: 'hidden'
            }}>
                <div className="container py-4">
                    <div className="row align-items-center g-5">
                        <motion.div className="col-lg-6" variants={fadeUp} initial="hidden" animate="visible">
                            <span className="badge mb-3 px-3 py-2 rounded-pill"
                                style={{ background: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', letterSpacing: '0.1em', color: '#fff' }}>
                                🇲🇦 &nbsp; LA BOUTIQUE TECH N°1 AU MAROC
                            </span>
                            <h1 className="fw-bold text-white mb-3 lh-sm" style={{ fontSize: '1.8rem' }}>
                                La tech de demain,<br />
                                <span style={{ color: '#fce7f3' }}>disponible aujourd'hui</span>
                            </h1>
                            <p className="mb-4" style={{ color: 'rgba(255,255,255,0.85)', lineHeight: '1.6', fontSize: '0.85rem', maxWidth: '450px' }}>
                                OuinoStore vous propose les derniers smartphones, laptops, consoles et accessoires
                                des plus grandes marques mondiales — au meilleur prix, livrés chez vous.
                            </p>
                            <div className="d-flex gap-3 flex-wrap">
                                <Link to="/products"
                                    className="btn btn-lg px-4 py-2 fw-bold rounded-pill d-inline-flex align-items-center gap-2 shadow-lg"
                                    style={{ background: '#fff', color: PINK_DARK, border: 'none', fontSize: '0.9rem' }}>
                                    Voir les produits <ArrowRight size={18} />
                                </Link>
                                <Link to="/register"
                                    className="btn btn-outline-light btn-lg px-4 py-2 fw-bold rounded-pill"
                                    style={{ fontSize: '0.9rem' }}>
                                    Créer un compte
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div className="col-lg-6 text-center" variants={fadeUp} custom={1} initial="hidden" animate="visible">
                            <div className="d-flex flex-wrap justify-content-center gap-3">
                                {categories.map((cat, i) => (
                                    <motion.div key={cat.name} variants={fadeUp} custom={i * 0.5 + 2} initial="hidden" animate="visible"
                                        className="d-flex flex-column align-items-center gap-2 p-3 rounded-3"
                                        style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', minWidth: '110px', color: 'white' }}>
                                        <span style={{ color: '#fce7f3' }}>{cat.icon}</span>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, textAlign: 'center' }}>{cat.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── STATS ── */}
            <section className="py-4 mb-4">
                <div className="container">
                    <div className="row g-3 text-center">
                        {stats.map((s, i) => (
                            <motion.div key={s.label} className="col-6 col-md-3"
                                variants={fadeUp} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                                <div className="card border-0 shadow-sm h-100 py-3 px-2" style={{ borderRadius: '1rem', background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)' }}>
                                    <div className="fw-bold mb-1" style={{ color: PINK_DARK, fontSize: '1.2rem' }}>{s.value}</div>
                                    <div className="text-muted" style={{ fontSize: '0.7rem', fontWeight: 600 }}>{s.label}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section className="py-5 mb-4">
                <div className="container">
                    <motion.div className="text-center mb-5" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <h2 className="fw-bold text-dark mb-2" style={{ fontSize: '1.4rem' }}>Pourquoi choisir Ouino Store ?</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '450px', fontSize: '0.85rem' }}>
                            Une expérience d'achat pensée pour vous, de la navigation jusqu'à la livraison.
                        </p>
                    </motion.div>
                    <div className="row g-3">
                        {features.map((f, i) => (
                            <motion.div key={f.title} className="col-md-6 col-lg-4"
                                variants={fadeUp} custom={i * 0.3} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                                <div className="card border-0 shadow-sm h-100 p-4" style={{ borderRadius: '1rem', transition: 'all 0.3s ease', background: 'white' }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-5px)';
                                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}>
                                    <div className="mb-3 d-inline-block p-2 rounded-3" style={{ color: PINK_DARK, background: '#fff5f7', width: 'fit-content' }}>
                                        {f.icon}
                                    </div>
                                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.95rem' }}>{f.title}</h6>
                                    <p className="text-muted mb-0" style={{ lineHeight: '1.6', fontSize: '0.8rem' }}>{f.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── STORY ── */}
            <section className="py-5 mb-4">
                <div className="container">
                    <motion.div className="card border-0 text-white p-5 overflow-hidden position-relative"
                        style={{ background: `linear-gradient(135deg, ${PINK_DEEP}, ${PINK_DARK})`, borderRadius: '1.5rem' }}
                        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '250px', height: '250px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
                        <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
                        <div className="row align-items-center position-relative">
                            <div className="col-lg-7">
                                <span className="badge mb-3 px-3 py-2 rounded-pill"
                                    style={{ background: 'rgba(255,255,255,0.2)', fontSize: '0.7rem' }}>
                                    ✦ Notre Histoire
                                </span>
                                <h2 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>Fondée avec passion,<br />construite pour vous</h2>
                                <p className="mb-3" style={{ opacity: 0.9, lineHeight: '1.6', fontSize: '0.85rem' }}>
                                    Ouino Store est née en 2024 d'une idée simple : rendre la technologie premium accessible à tous les Marocains.
                                    Nous travaillons directement avec les distributeurs officiels pour vous garantir les meilleurs prix
                                    sans compromis sur la qualité.
                                </p>
                                <p className="mb-0" style={{ opacity: 0.9, lineHeight: '1.6', fontSize: '0.85rem' }}>
                                    Notre équipe passionnée sélectionne chaque produit avec soin et reste disponible
                                    pour vous conseiller, négocier et vous accompagner à chaque étape de votre achat.
                                </p>
                            </div>
                            <div className="col-lg-5 text-center d-none d-lg-flex align-items-center justify-content-center">
                                <div style={{ opacity: 0.15 }}>
                                    <ShoppingBag size={180} color="white" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-5">
                <div className="container text-center">
                    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <h2 className="fw-bold text-dark mb-2" style={{ fontSize: '1.4rem' }}>Prêt à explorer notre catalogue ?</h2>
                        <p className="text-muted mb-4" style={{ fontSize: '0.85rem' }}>Des centaines de produits tech vous attendent.</p>
                        <Link to="/products"
                            className="btn btn-primary btn-lg px-4 py-2 fw-bold rounded-pill d-inline-flex align-items-center gap-2 shadow-lg"
                            style={{ fontSize: '0.9rem' }}>
                            Découvrir les produits <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
