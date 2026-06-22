import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { ShoppingCart, Heart, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [negotiationMessage, setNegotiationMessage] = useState('');

    useEffect(() => {
        api.get(`/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(() => navigate('/products'))
            .finally(() => setLoading(false));
    }, [id]);

    const addToCart = async () => {
        if (!user) return navigate('/login');
        try {
            await api.post('/cart', { product_id: product.id, quantity: 1 });
            toast.success('Ajouté au panier');
        } catch (error) {
            toast.error('Erreur lors de l\'ajout au panier');
        }
    };

    const startNegotiation = async (e) => {
        e.preventDefault();
        if (!user) return navigate('/login');
        try {
            await api.post('/messages', { content: `Négociation pour ${product.name} : ${negotiationMessage}` });
            toast.success('Message envoyé !');
            setNegotiationMessage('');
            navigate('/messages');
        } catch (error) {
            toast.error('Erreur lors de l\'envoi du message');
        }
    };

    if (!product) return null;

    return (
        <div className="card border-0 shadow-sm overflow-hidden">
            <div className="row g-0">
                <div className="col-md-6">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid h-100 object-fit-cover"
                        style={{ minHeight: '400px' }}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `https://placehold.co/800x600/f1f5f9/64748b?text=${encodeURIComponent(product.name.split(' ').slice(0, 2).join(' '))}`;
                        }}
                    />
                </div>
                <div className="col-md-6 p-4 p-lg-5">
                    <div className="mb-4">
                        <span className="badge bg-indigo-100 text-indigo-700 text-uppercase mb-2" style={{ color: '#4f46e5', backgroundColor: '#eef2ff' }}>
                            {product.category.name}
                        </span>
                        <h1 className="display-5 fw-bold text-dark">{product.name}</h1>
                    </div>
                    
                    <h2 className="h2 fw-bold text-primary mb-4">{product.price} DH</h2>
                    
                    <p className="text-muted mb-4 leading-relaxed">{product.description}</p>
                    
                    <div className="mb-4">
                        <span className={`badge ${product.stock > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'} px-3 py-2 rounded-pill`}>
                            {product.stock > 0 ? `En stock (${product.stock})` : 'Rupture de stock'}
                        </span>
                    </div>

                    <div className="d-flex gap-3 mb-5">
                        <button
                            onClick={addToCart}
                            disabled={product.stock === 0}
                            className="btn btn-primary btn-lg flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                        >
                            <ShoppingCart size={20} /> Ajouter au panier
                        </button>
                        <button className="btn btn-outline-secondary btn-lg">
                            <Heart size={20} />
                        </button>
                    </div>

                    <div className="border-top pt-4 mt-5">
                        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                            <MessageCircle size={20} className="text-primary" /> Négocier le prix
                        </h5>
                        <form onSubmit={startNegotiation}>
                            <div className="mb-3">
                                <textarea
                                    value={negotiationMessage}
                                    onChange={(e) => setNegotiationMessage(e.target.value)}
                                    placeholder="Bonjour, je suis intéressé par ce produit mais j'aimerais proposer un prix de..."
                                    className="form-control"
                                    rows="3"
                                />
                            </div>
                            <button type="submit" className="btn btn-dark w-100 py-2 fw-bold">
                                Envoyer l'offre
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
