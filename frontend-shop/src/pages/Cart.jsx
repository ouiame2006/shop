import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Trash2, Plus, Minus, ArrowRight, CreditCard, ShieldCheck, MessageSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [address, setAddress] = useState('');
    const [isPaying, setIsPaying] = useState(false);
    const [cardData, setCardData] = useState({ number: '', expiry: '', cvc: '' });
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        const res = await api.get('/cart');
        setCart(res.data);
        setLoading(false);
    };

    const updateQuantity = async (itemId, quantity) => {
        if (quantity < 1) return;
        try {
            await api.put(`/cart/${itemId}`, { quantity });
            fetchCart();
        } catch (error) {
            toast.error('Erreur lors de la mise à jour');
        }
    };

    const removeItem = async (itemId) => {
        try {
            await api.delete(`/cart/${itemId}`);
            fetchCart();
            toast.success('Produit retiré');
        } catch (error) {
            toast.error('Erreur');
        }
    };

    const handleCheckout = (e) => {
        e.preventDefault();
        if (!address) return toast.error('Veuillez renseigner une adresse');
        setIsPaying(true);
    };

    const confirmPayment = async (e) => {
        e.preventDefault();
        // Simulation de délai de paiement
        const toastId = toast.loading('Traitement du paiement...');
        
        setTimeout(async () => {
            try {
                await api.post('/orders', { address });
                toast.success('Paiement accepté et commande validée !', { id: toastId });
                navigate('/orders');
            } catch (error) {
                toast.error(error.response?.data?.message || 'Erreur lors de la commande', { id: toastId });
                setIsPaying(false);
            }
        }, 2000);
    };

    const total = cart?.cart_items?.reduce((acc, item) => acc + item.product.price * item.quantity, 0) || 0;

    if (isPaying) {
        return (
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-lg p-4" style={{ borderRadius: '1.5rem' }}>
                            <div className="text-center mb-4">
                                <div className="d-inline-flex p-3 rounded-circle bg-primary bg-opacity-10 text-primary mb-3">
                                    <CreditCard size={32} />
                                </div>
                                <h3 className="fw-bold">Paiement Sécurisé</h3>
                                <p className="text-muted">Total à payer : <span className="fw-bold text-dark">{total.toFixed(2)} DH</span></p>
                            </div>

                            <form onSubmit={confirmPayment}>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-muted">NUMÉRO DE CARTE</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-light border-0"><CreditCard size={18} /></span>
                                        <input 
                                            type="text" 
                                            className="form-control bg-light border-0 p-3" 
                                            placeholder="XXXX XXXX XXXX XXXX"
                                            required
                                            value={cardData.number}
                                            onChange={e => setCardData({...cardData, number: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="row g-3 mb-4">
                                    <div className="col-7">
                                        <label className="form-label small fw-bold text-muted">EXPIRATION</label>
                                        <input 
                                            type="text" 
                                            className="form-control bg-light border-0 p-3" 
                                            placeholder="MM/AA"
                                            required
                                            value={cardData.expiry}
                                            onChange={e => setCardData({...cardData, expiry: e.target.value})}
                                        />
                                    </div>
                                    <div className="col-5">
                                        <label className="form-label small fw-bold text-muted">CVC</label>
                                        <input 
                                            type="text" 
                                            className="form-control bg-light border-0 p-3" 
                                            placeholder="123"
                                            required
                                            value={cardData.cvc}
                                            onChange={e => setCardData({...cardData, cvc: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div className="alert alert-info border-0 d-flex align-items-center gap-3 mb-4" style={{ borderRadius: '1rem' }}>
                                    <ShieldCheck size={24} />
                                    <span className="small">Vos données bancaires sont cryptées et sécurisées.</span>
                                </div>

                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary py-3 fw-bold rounded-pill shadow">
                                        Confirmer le paiement
                                    </button>
                                    <button type="button" onClick={() => setIsPaying(false)} className="btn btn-link text-muted text-decoration-none">
                                        Annuler et revenir au panier
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <h2 className="fw-bold mb-4">Mon Panier</h2>
            <div className="row g-4">
                <div className="col-lg-8">
                    {!cart?.cart_items?.length ? (
                        <div className="card p-5 text-center text-muted border-0 shadow-sm" style={{ borderRadius: '1rem' }}>
                            <p className="mb-0">Votre panier est vide</p>
                        </div>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {cart.cart_items.map(item => (
                                <div key={item.id} className="card border-0 shadow-sm p-3" style={{ borderRadius: '1rem' }}>
                                    <div className="row align-items-center">
                                        <div className="col-auto">
                                            <img src={item.product.image} alt={item.product.name} className="rounded" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                                        </div>
                                        <div className="col">
                                            <h5 className="fw-bold mb-1 text-dark">{item.product.name}</h5>
                                            <p className="text-primary fw-bold mb-0">{item.product.price} DH</p>
                                        </div>
                                        <div className="col-auto">
                                            <div className="input-group input-group-sm bg-light rounded" style={{ width: '110px' }}>
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="btn btn-link text-dark p-1"><Minus size={14} /></button>
                                                <span className="form-control bg-transparent border-0 text-center fw-bold pt-1">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="btn btn-link text-dark p-1"><Plus size={14} /></button>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <button onClick={() => removeItem(item.id)} className="btn btn-link text-danger p-2 border-0"><Trash2 size={20} /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm p-4 sticky-top" style={{ top: '100px', borderRadius: '1rem' }}>
                        <h4 className="fw-bold mb-4 border-bottom pb-3">Résumé</h4>
                        <div className="d-flex justify-content-between h5 mb-4">
                            <span className="text-muted">Total</span>
                            <span className="fw-bold text-dark">{total.toFixed(2)} DH</span>
                        </div>
                        <form onSubmit={handleCheckout}>
                            <div className="mb-4">
                                <label className="form-label text-muted small fw-bold">ADRESSE DE LIVRAISON</label>
                                <textarea
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    className="form-control bg-light border-0 p-3"
                                    placeholder="Votre adresse complète..."
                                    rows="3"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={!cart?.cart_items?.length}
                                className="btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 rounded-pill shadow mb-3"
                            >
                                Passer au paiement <ArrowRight size={20} />
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/messages')}
                                className="btn btn-outline-secondary w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2 rounded-pill"
                            >
                                <MessageSquare size={18} /> Envoyer un message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
