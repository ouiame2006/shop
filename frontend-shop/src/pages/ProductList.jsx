import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Heart, ShoppingCart, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCategories();
        fetchProducts();
    }, [category]);

    const fetchCategories = async () => {
        try {
            const res = await api.get('/products/categories');
            setCategories(res.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = {};
            if (category) params.category_id = category;
            if (search) params.search = search;
            
            const res = await api.get('/products', { params });
            // Handle both paginated and non-paginated responses
            const productsData = res.data.data || res.data;
            setProducts(Array.isArray(productsData) ? productsData : []);
        } catch (error) {
            console.error("Error fetching products:", error);
            toast.error("Impossible de charger les produits");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const addToCart = async (productId) => {
        if (!user) return navigate('/login');
        try {
            await api.post('/cart', { product_id: productId, quantity: 1 });
            toast.success('Ajouté au panier');
        } catch (error) {
            toast.error('Erreur lors de l\'ajout au panier');
        }
    };

    const toggleFavorite = async (productId) => {
        if (!user) return navigate('/login');
        try {
            await api.post('/favorites', { product_id: productId });
            toast.success('Ajouté aux favoris');
        } catch (error) {
            toast.error('Erreur lors de l\'ajout aux favoris');
        }
    };

    return (
        <div className="container">
            <div className="row mb-4 align-items-center">
                <div className="col-md-6 mb-3 mb-md-0">
                    <form onSubmit={handleSearch} className="input-group">
                        <span className="input-group-text bg-white border-end-0">
                            <Search size={18} className="text-muted" />
                        </span>
                        <input
                            type="text"
                            placeholder="Rechercher un produit..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="form-control border-start-0 ps-0"
                        />
                        <button type="submit" className="btn btn-primary px-4">Rechercher</button>
                    </form>
                </div>

                <div className="col-md-3 ms-auto">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="form-select"
                    >
                        <option value="">Toutes les catégories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
                {products.map(product => (
                    <div key={product.id} className="col">
                        <div className="card h-100 product-card border-0 shadow-sm overflow-hidden">
                            <div className="position-relative">
                                <Link to={`/products/${product.id}`}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="card-img-top object-fit-cover"
                                        style={{ height: '250px' }}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = `https://placehold.co/800x600/f1f5f9/64748b?text=${encodeURIComponent(product.name.split(' ').slice(0, 2).join(' '))}`;
                                        }}
                                    />
                                </Link>
                            </div>
                            <div className="card-body d-flex flex-column p-4">
                                <div className="text-uppercase text-primary fw-bold small mb-1" style={{ fontSize: '0.7rem' }}>
                                    {product.category?.name}
                                </div>
                                <h5 className="card-title fw-bold text-dark text-truncate mb-3">{product.name}</h5>
                                <div className="mt-auto d-flex justify-content-between align-items-center">
                                    <span className="h5 fw-bold mb-0 text-dark">{product.price} DH</span>
                                    <div className="d-flex gap-2">
                                        <button
                                            onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }}
                                            className="btn btn-light rounded-circle shadow-sm text-secondary p-2"
                                            style={{ width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                        >
                                            <Heart size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.preventDefault(); addToCart(product.id); }}
                                            className="btn btn-primary rounded-circle shadow-sm p-2"
                                            style={{ width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                        >
                                            <ShoppingCart size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
