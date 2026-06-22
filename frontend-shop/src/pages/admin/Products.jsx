import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Plus, Pencil, Trash2, X, Save, ImageIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';

const EMPTY = { name: '', description: '', price: '', stock: '', category_id: '', image: '' };

const AdminProducts = () => {
    const [products, setProducts]       = useState([]);
    const [categories, setCategories]   = useState([]);
    const [loading, setLoading]         = useState(true);
    const [isEditing, setIsEditing]     = useState(false);
    const [current, setCurrent]         = useState(EMPTY);
    const [imgError, setImgError]       = useState(false);
    const [previewUrl, setPreviewUrl]   = useState(null);

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        const [pRes, cRes] = await Promise.all([
            api.get('/admin/products'),
            api.get('/products/categories'),
        ]);
        setProducts(pRes.data);
        setCategories(cRes.data);
        setLoading(false);
    };

    const openNew = () => {
        setCurrent(EMPTY);
        setImgError(false);
        setPreviewUrl(null);
        setIsEditing(true);
    };

    const openEdit = (product) => {
        setCurrent({ ...product });
        setImgError(false);
        setPreviewUrl(product.image);
        setIsEditing(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        
        // Client-side validation for file size if a new file is selected
        if (current.image instanceof File && current.image.size > 2 * 1024 * 1024) {
            return toast.error('L\'image est trop grande (max 2 Mo)');
        }

        const formData = new FormData();
        Object.keys(current).forEach(key => {
            if (key === 'category' || key === 'created_at' || key === 'updated_at') return;
            if (current[key] !== null && current[key] !== undefined) {
                formData.append(key, current[key]);
            }
        });

        if (current.id) {
            formData.append('_method', 'PUT');
        }

        const toastId = toast.loading('Enregistrement du produit...');

        try {
            const url = current.id ? `/admin/products/${current.id}` : '/admin/products';
            await api.post(url, formData);
            
            toast.success(current.id ? 'Produit mis à jour' : 'Produit ajouté', { id: toastId });
            setIsEditing(false);
            fetchData();
        } catch (error) {
            console.error("Product save error:", error.response?.data);
            toast.error(error.response?.data?.message || 'Erreur lors de l\'enregistrement', { id: toastId });
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCurrent(prev => ({ ...prev, image: file }));
            setImgError(false);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce produit ?')) return;
        try {
            await api.delete(`/admin/products/${id}`);
            setProducts(products.filter(p => p.id !== id));
            toast.success('Produit supprimé');
        } catch (error) {
            toast.error('Erreur');
        }
    };

    const set = (field, value) => setCurrent(prev => ({ ...prev, [field]: value }));

    return (
        <div className="container">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-0">Inventaire</h2>
                    <p className="text-muted small mb-0">{products.length} produits au total</p>
                </div>
                <button onClick={openNew} className="btn btn-primary d-flex align-items-center gap-2 fw-bold px-4 py-2">
                    <Plus size={20} /> Nouveau Produit
                </button>
            </div>

            {/* ── FORM ── */}
            {isEditing && (
                <div className="card border-0 shadow p-4 mb-5" style={{ borderLeft: '4px solid #ec4899', borderRadius: '1rem' }}>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="fw-bold mb-0" style={{ color: '#ec4899' }}>
                            {current.id ? '✏️ Modifier le produit' : '➕ Ajouter un produit'}
                        </h4>
                        <button onClick={() => setIsEditing(false)} className="btn btn-light rounded-circle p-2">
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSave}>
                        <div className="row g-4">
                            {/* Left col — fields */}
                            <div className="col-lg-8">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label small fw-bold text-muted">NOM DU PRODUIT *</label>
                                        <input
                                            type="text"
                                            value={current.name}
                                            onChange={e => set('name', e.target.value)}
                                            className="form-control form-control-lg"
                                            placeholder="Ex: Apple iPhone 15 Pro - 256Go"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold text-muted">CATÉGORIE *</label>
                                        <select
                                            value={current.category_id}
                                            onChange={e => set('category_id', e.target.value)}
                                            className="form-select form-select-lg"
                                            required
                                        >
                                            <option value="">Choisir une catégorie...</option>
                                            {categories.map(c => (
                                                <option key={c.id} value={c.id}>{c.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-md-3">
                                        <label className="form-label small fw-bold text-muted">PRIX (DH) *</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={current.price}
                                            onChange={e => set('price', e.target.value)}
                                            className="form-control form-control-lg"
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>

                                    <div className="col-md-3">
                                        <label className="form-label small fw-bold text-muted">STOCK *</label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={current.stock}
                                            onChange={e => set('stock', e.target.value)}
                                            className="form-control form-control-lg"
                                            placeholder="0"
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label small fw-bold text-muted">IMAGE DU PRODUIT</label>
                                        <div className="input-group">
                                            <input
                                                type="file"
                                                onChange={handleFileChange}
                                                className="form-control"
                                                accept="image/*"
                                            />
                                        </div>
                                        <div className="form-text">Sélectionnez une image depuis votre ordinateur</div>
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label small fw-bold text-muted">DESCRIPTION</label>
                                        <textarea
                                            value={current.description}
                                            onChange={e => set('description', e.target.value)}
                                            className="form-control"
                                            rows="4"
                                            placeholder="Décrivez le produit..."
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right col — image preview */}
                            <div className="col-lg-4">
                                <label className="form-label small fw-bold text-muted">APERÇU DE L'IMAGE</label>
                                <div className="rounded-3 overflow-hidden d-flex align-items-center justify-content-center"
                                    style={{ height: '260px', background: '#fdf2f8', border: '2px dashed #f9a8d4' }}>
                                    {previewUrl && !imgError ? (
                                        <img
                                            src={previewUrl}
                                            alt="preview"
                                            className="w-100 h-100"
                                            style={{ objectFit: 'cover' }}
                                            onError={() => setImgError(true)}
                                        />
                                    ) : (
                                        <div className="text-center" style={{ color: '#f9a8d4' }}>
                                            <ImageIcon size={48} />
                                            <p className="small mt-2 mb-0">
                                                {imgError ? 'URL invalide' : 'Aperçu de l\'image'}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Quick stock badge */}
                                {current.stock !== '' && (
                                    <div className="mt-3 text-center">
                                        <span className={`badge rounded-pill px-3 py-2 ${
                                            Number(current.stock) === 0   ? 'bg-danger text-white' :
                                            Number(current.stock) < 5     ? 'bg-warning text-dark' :
                                            'bg-success text-white'
                                        }`}>
                                            {Number(current.stock) === 0 ? '⚠️ Rupture de stock' :
                                             Number(current.stock) < 5   ? `⚠️ Stock faible (${current.stock})` :
                                             `✓ En stock (${current.stock})`}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Submit */}
                            <div className="col-12">
                                <div className="d-flex gap-3">
                                    <button type="submit"
                                        className="btn btn-primary px-5 py-3 fw-bold d-flex align-items-center gap-2">
                                        <Save size={20} />
                                        {current.id ? 'Mettre à jour' : 'Ajouter le produit'}
                                    </button>
                                    <button type="button" onClick={() => setIsEditing(false)}
                                        className="btn btn-light px-4 py-3 fw-bold">
                                        Annuler
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* ── TABLE ── */}
            <div className="card border-0 shadow-sm overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead style={{ background: '#fdf2f8' }}>
                            <tr className="text-muted small text-uppercase">
                                <th className="p-4 border-0">Produit</th>
                                <th className="p-4 border-0">Catégorie</th>
                                <th className="p-4 border-0">Prix</th>
                                <th className="p-4 border-0">Stock</th>
                                <th className="p-4 border-0 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="text-center p-5 text-muted">Chargement...</td></tr>
                            ) : products.length === 0 ? (
                                <tr><td colSpan="5" className="text-center p-5 text-muted">Aucun produit</td></tr>
                            ) : products.map(product => (
                                <tr key={product.id}>
                                    <td className="p-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="rounded-2"
                                                style={{ width: '52px', height: '52px', objectFit: 'cover' }}
                                                onError={e => {
                                                    e.target.onerror = null;
                                                    e.target.src = `https://placehold.co/52x52/fdf2f8/ec4899?text=?`;
                                                }}
                                            />
                                            <div>
                                                <p className="fw-bold text-dark mb-0" style={{ maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {product.name}
                                                </p>
                                                <p className="text-muted small mb-0">#{product.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="badge rounded-pill px-3 py-2"
                                            style={{ background: '#fce7f3', color: '#be185d', fontSize: '0.75rem' }}>
                                            {product.category?.name}
                                        </span>
                                    </td>
                                    <td className="p-4 fw-bold" style={{ color: '#ec4899' }}>{product.price} DH</td>
                                    <td className="p-4">
                                        <span className={`badge rounded-pill px-3 py-2 ${
                                            product.stock === 0 ? 'bg-danger text-white' :
                                            product.stock < 5   ? 'bg-warning text-dark' :
                                            'bg-success-subtle text-success'
                                        }`}>
                                            {product.stock} unités
                                        </span>
                                    </td>
                                    <td className="p-4 text-end">
                                        <div className="d-flex justify-content-end gap-2">
                                            <button
                                                onClick={() => openEdit(product)}
                                                className="btn btn-sm rounded-2 px-3 py-2 fw-semibold"
                                                style={{ background: '#fce7f3', color: '#ec4899', border: 'none' }}
                                            >
                                                <Pencil size={15} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="btn btn-sm rounded-2 px-3 py-2 fw-semibold btn-light text-danger"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminProducts;
