import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, Lock, User, Sparkles, Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', password_confirmation: '',
    });
    const [showPwd, setShowPwd]   = useState(false);
    const [showPwd2, setShowPwd2] = useState(false);
    const [loading, setLoading]   = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const set = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.password_confirmation) {
            return toast.error('Les mots de passe ne correspondent pas');
        }
        setLoading(true);
        try {
            await register(formData);
            toast.success('Compte créé avec succès !');
            navigate('/products');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Erreur lors de l\'inscription');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        width: '100%', padding: '12px 14px 12px 42px',
        border: '1.5px solid #f3f4f6', borderRadius: '12px',
        fontSize: '0.95rem', outline: 'none',
        background: '#fafafa', transition: 'border-color 0.2s',
        boxSizing: 'border-box',
    };

    const labelStyle = {
        display: 'block', fontSize: '0.8rem', fontWeight: 700,
        color: '#6b7280', textTransform: 'uppercase',
        letterSpacing: '0.05em', marginBottom: '8px',
    };

    const perks = [
        'Livraison express 24h',
        'Retours gratuits 14 jours',
        'Négociation de prix',
    ];

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 0' }}>
            <div style={{ width: '100%', maxWidth: '480px' }}>

                <div style={{
                    background: '#fff',
                    borderRadius: '24px',
                    boxShadow: '0 20px 60px rgba(236,72,153,0.12)',
                    overflow: 'hidden',
                    border: '1px solid #fce7f3',
                }}>
                    {/* Top banner */}
                    <div style={{
                        background: 'linear-gradient(135deg, #9d174d 0%, #ec4899 100%)',
                        padding: '32px 40px 28px',
                        textAlign: 'center',
                    }}>
                        <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '1.6rem', margin: 0 }}>
                            Créer un compte
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.75)', margin: '8px 0 16px', fontSize: '0.9rem' }}>
                            Rejoignez Ouino Store et profitez de :
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            {perks.map(p => (
                                <span key={p} style={{
                                    display: 'flex', alignItems: 'center', gap: '5px',
                                    fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600,
                                }}>
                                    <CheckCircle size={13} /> {p}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div style={{ padding: '32px 40px' }}>
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

                                {/* Name */}
                                <div>
                                    <label style={labelStyle}>Nom complet</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={e => set('name', e.target.value)}
                                            placeholder="Votre nom"
                                            required
                                            style={inputStyle}
                                            onFocus={e => e.target.style.borderColor = '#ec4899'}
                                            onBlur={e => e.target.style.borderColor = '#f3f4f6'}
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label style={labelStyle}>Adresse email</label>
                                    <div style={{ position: 'relative' }}>
                                        <Mail size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={e => set('email', e.target.value)}
                                            placeholder="votre@email.com"
                                            required
                                            style={inputStyle}
                                            onFocus={e => e.target.style.borderColor = '#ec4899'}
                                            onBlur={e => e.target.style.borderColor = '#f3f4f6'}
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label style={labelStyle}>Mot de passe</label>
                                    <div style={{ position: 'relative' }}>
                                        <Lock size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
                                        <input
                                            type={showPwd ? 'text' : 'password'}
                                            value={formData.password}
                                            onChange={e => set('password', e.target.value)}
                                            placeholder="Min. 8 caractères"
                                            required
                                            style={{ ...inputStyle, paddingRight: '44px' }}
                                            onFocus={e => e.target.style.borderColor = '#ec4899'}
                                            onBlur={e => e.target.style.borderColor = '#f3f4f6'}
                                        />
                                        <button type="button" onClick={() => setShowPwd(!showPwd)} style={{
                                            position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                                            background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af',
                                        }}>
                                            {showPwd ? <EyeOff size={17} /> : <Eye size={17} />}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm password */}
                                <div>
                                    <label style={labelStyle}>Confirmer le mot de passe</label>
                                    <div style={{ position: 'relative' }}>
                                        <Lock size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
                                        <input
                                            type={showPwd2 ? 'text' : 'password'}
                                            value={formData.password_confirmation}
                                            onChange={e => set('password_confirmation', e.target.value)}
                                            placeholder="••••••••"
                                            required
                                            style={{
                                                ...inputStyle,
                                                paddingRight: '44px',
                                                borderColor: formData.password_confirmation && formData.password !== formData.password_confirmation ? '#ef4444' : '#f3f4f6',
                                            }}
                                            onFocus={e => e.target.style.borderColor = '#ec4899'}
                                            onBlur={e => e.target.style.borderColor = formData.password !== formData.password_confirmation ? '#ef4444' : '#f3f4f6'}
                                        />
                                        <button type="button" onClick={() => setShowPwd2(!showPwd2)} style={{
                                            position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                                            background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af',
                                        }}>
                                            {showPwd2 ? <EyeOff size={17} /> : <Eye size={17} />}
                                        </button>
                                    </div>
                                    {formData.password_confirmation && formData.password !== formData.password_confirmation && (
                                        <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '5px', marginBottom: 0 }}>
                                            Les mots de passe ne correspondent pas
                                        </p>
                                    )}
                                </div>

                                {/* Submit */}
                                <button type="submit" disabled={loading} style={{
                                    width: '100%', padding: '14px',
                                    background: loading ? '#f9a8d4' : 'linear-gradient(135deg, #ec4899, #db2777)',
                                    color: '#fff', border: 'none', borderRadius: '12px',
                                    fontWeight: 700, fontSize: '1rem',
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    boxShadow: '0 6px 20px rgba(236,72,153,0.35)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                    marginTop: '4px',
                                }}>
                                    {loading ? 'Création...' : <><span>Créer mon compte</span><ArrowRight size={18} /></>}
                                </button>
                            </div>
                        </form>

                        {/* Divider */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0' }}>
                            <div style={{ flex: 1, height: '1px', background: '#f3f4f6' }} />
                            <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>ou</span>
                            <div style={{ flex: 1, height: '1px', background: '#f3f4f6' }} />
                        </div>

                        <p style={{ textAlign: 'center', margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                            Déjà un compte ?{' '}
                            <Link to="/login" style={{ color: '#ec4899', fontWeight: 700, textDecoration: 'none' }}>
                                Se connecter
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
