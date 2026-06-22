import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Mail, Lock, Sparkles, Eye, EyeOff, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail]       = useState('');
    const [password, setPassword] = useState('');
    const [showPwd, setShowPwd]   = useState(false);
    const [loading, setLoading]   = useState(false);
    const { login } = useAuth();
    const navigate  = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            toast.success('Connexion réussie !');
            navigate('/products');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Identifiants incorrects');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '440px' }}>

                {/* Card */}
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
                        padding: '36px 40px 32px',
                        textAlign: 'center',
                    }}>
                        <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '1.6rem', margin: 0 }}>
                            Bon retour !
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.75)', margin: '8px 0 0', fontSize: '0.9rem' }}>
                            Connectez-vous à votre compte Ouino Store
                        </p>
                    </div>

                    {/* Form */}
                    <div style={{ padding: '36px 40px' }}>
                        <form onSubmit={handleSubmit}>

                            {/* Email */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                                    Adresse email
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        placeholder="votre@email.com"
                                        required
                                        style={{
                                            width: '100%', padding: '12px 14px 12px 42px',
                                            border: '1.5px solid #f3f4f6', borderRadius: '12px',
                                            fontSize: '0.95rem', outline: 'none',
                                            background: '#fafafa', transition: 'border-color 0.2s',
                                            boxSizing: 'border-box',
                                        }}
                                        onFocus={e => e.target.style.borderColor = '#ec4899'}
                                        onBlur={e => e.target.style.borderColor = '#f3f4f6'}
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div style={{ marginBottom: '28px' }}>
                                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                                    Mot de passe
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Lock size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d1d5db' }} />
                                    <input
                                        type={showPwd ? 'text' : 'password'}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        style={{
                                            width: '100%', padding: '12px 44px 12px 42px',
                                            border: '1.5px solid #f3f4f6', borderRadius: '12px',
                                            fontSize: '0.95rem', outline: 'none',
                                            background: '#fafafa', transition: 'border-color 0.2s',
                                            boxSizing: 'border-box',
                                        }}
                                        onFocus={e => e.target.style.borderColor = '#ec4899'}
                                        onBlur={e => e.target.style.borderColor = '#f3f4f6'}
                                    />
                                    <button type="button" onClick={() => setShowPwd(!showPwd)} style={{
                                        position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                                        background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: '2px',
                                    }}>
                                        {showPwd ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <button type="submit" disabled={loading} style={{
                                width: '100%', padding: '14px',
                                background: loading ? '#f9a8d4' : 'linear-gradient(135deg, #ec4899, #db2777)',
                                color: '#fff', border: 'none', borderRadius: '12px',
                                fontWeight: 700, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer',
                                boxShadow: '0 6px 20px rgba(236,72,153,0.35)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                transition: 'box-shadow 0.2s',
                            }}
                                onMouseEnter={e => { if (!loading) e.currentTarget.style.boxShadow = '0 8px 24px rgba(236,72,153,0.5)'; }}
                                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 6px 20px rgba(236,72,153,0.35)'}
                            >
                                {loading ? 'Connexion...' : <><span>Se connecter</span><ArrowRight size={18} /></>}
                            </button>
                        </form>

                        {/* Divider */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0' }}>
                            <div style={{ flex: 1, height: '1px', background: '#f3f4f6' }} />
                            <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>ou</span>
                            <div style={{ flex: 1, height: '1px', background: '#f3f4f6' }} />
                        </div>

                        <p style={{ textAlign: 'center', margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                            Pas encore de compte ?{' '}
                            <Link to="/register" style={{ color: '#ec4899', fontWeight: 700, textDecoration: 'none' }}>
                                S'inscrire gratuitement
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
