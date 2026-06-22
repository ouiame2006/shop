import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Heart } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Favorites = () => {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        const res = await api.get('/favorites');
        setFavorites(res.data);
        setLoading(false);
    };

    const removeFavorite = async (productId) => {
        try {
            await api.delete(`/favorites/${productId}`);
            setFavorites(favorites.filter(f => f.product_id !== productId));
            toast.success('Retiré des favoris');
        } catch (error) {
            toast.error('Erreur');
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-4">Mes Favoris</h2>
            {!favorites.length ? (
                <div className="card p-5 text-center text-muted border-0 shadow-sm">
                    <p className="mb-0">Aucun favori pour le moment</p>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
                    {favorites.map(fav => (
                        <div key={fav.id} className="col">
                            <div className="card h-100 border-0 shadow-sm overflow-hidden position-relative">
                                <Link to={`/products/${fav.product.id}`}>
                                    <img src={fav.product.image} alt={fav.product.name} className="card-img-top object-fit-cover" style={{ height: '200px' }} />
                                </Link>
                                <button
                                    onClick={() => removeFavorite(fav.product_id)}
                                    className="btn btn-white position-absolute top-0 end-0 m-2 rounded-circle shadow-sm text-danger p-2"
                                >
                                    <Heart size={20} fill="currentColor" />
                                </button>
                                <div className="card-body">
                                    <h6 className="card-title fw-bold text-dark text-truncate">{fav.product.name}</h6>
                                    <p className="card-text fw-bold text-primary">{fav.product.price} DH</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;
