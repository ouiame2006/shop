import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { User as UserIcon, Mail, Phone, MapPin, Camera, Save, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        profile_photo: '',
        password: '',
        password_confirmation: ''
    });
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || '',
                profile_photo: user.profile_photo || '',
                password: '',
                password_confirmation: ''
            });
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data.slice(0, 3)); // Show only 3 recent orders
        } catch (error) {
            console.error(error);
        }
    };

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Client-side validation: max 2MB
        if (file.size > 2 * 1024 * 1024) {
            return toast.error('L\'image est trop grande (max 2 Mo)');
        }

        const formDataToSend = new FormData();
        formDataToSend.append('profile_photo', file);
        formDataToSend.append('_method', 'PUT');

        const toastId = toast.loading('Téléchargement de l\'image...');

        try {
            const res = await api.post('/user', formDataToSend);
            // Update the context and local storage if needed
            setUser(res.data);
            
            // Sync with current form to show changes in Profile page fields if URL was used
            setFormData(prev => ({
                ...prev,
                profile_photo: res.data.profile_photo
            }));
            
            toast.success('Photo de profil mise à jour', { id: toastId });
        } catch (error) {
            console.error("Upload error:", error.response?.data);
            toast.error(error.response?.data?.message || 'Erreur lors de l\'envoi de l\'image', { id: toastId });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.put('/user', formData);
            setUser(res.data);
            toast.success('Profil mis à jour avec succès');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Erreur lors de la mise à jour');
        }
    };

    if (!user) return null;

    return (
        <div className="container py-5">
            <div className="row g-4">
                {/* Profile Card */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm text-center p-4 h-100">
                        <div className="position-relative d-inline-block mx-auto mb-4">
                            <img 
                                src={user.profile_photo || `https://ui-avatars.com/api/?name=${user.name}&background=4f46e5&color=fff`} 
                                alt={user.name} 
                                className="rounded-circle border border-4 border-white shadow-sm"
                                style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                            />
                            <label className="btn btn-primary btn-sm rounded-circle position-absolute bottom-0 end-0 p-2 shadow">
                                <Camera size={16} />
                                <input type="file" hidden onChange={handleImageChange} accept="image/*" />
                            </label>
                        </div>
                        <h3 className="fw-bold text-dark">{user.name}</h3>
                        <p className="text-muted small mb-4">{user.is_admin ? 'Administrateur Ouino Store' : 'Client Privilégié'}</p>
                        
                        <div className="text-start border-top pt-4">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="p-2 bg-light rounded text-primary"><Mail size={18} /></div>
                                <div className="small">
                                    <p className="text-muted mb-0">Email</p>
                                    <p className="fw-bold mb-0">{user.email}</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="p-2 bg-light rounded text-primary"><Phone size={18} /></div>
                                <div className="small">
                                    <p className="text-muted mb-0">Téléphone</p>
                                    <p className="fw-bold mb-0">{user.phone || 'Non renseigné'}</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                                <div className="p-2 bg-light rounded text-primary"><MapPin size={18} /></div>
                                <div className="small">
                                    <p className="text-muted mb-0">Adresse</p>
                                    <p className="fw-bold mb-0">{user.address || 'Non renseignée'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Form & Recent Orders */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm p-4 mb-4">
                        <h4 className="fw-bold mb-4">Modifier mon profil</h4>
                        <form onSubmit={handleSubmit} className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted">NOM COMPLET</label>
                                <input 
                                    type="text" 
                                    className="form-control bg-light border-0 p-3" 
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted">EMAIL</label>
                                <input 
                                    type="email" 
                                    className="form-control bg-light border-0 p-3" 
                                    value={formData.email}
                                    onChange={e => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted">TÉLÉPHONE</label>
                                <input 
                                    type="text" 
                                    className="form-control bg-light border-0 p-3" 
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted">PHOTO DE PROFIL (URL)</label>
                                <input 
                                    type="text" 
                                    className="form-control bg-light border-0 p-3" 
                                    value={formData.profile_photo}
                                    onChange={e => setFormData({...formData, profile_photo: e.target.value})}
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label small fw-bold text-muted">ADRESSE</label>
                                <textarea 
                                    className="form-control bg-light border-0 p-3" 
                                    rows="2"
                                    value={formData.address}
                                    onChange={e => setFormData({...formData, address: e.target.value})}
                                ></textarea>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted">NOUVEAU MOT DE PASSE</label>
                                <input 
                                    type="password" 
                                    className="form-control bg-light border-0 p-3" 
                                    value={formData.password}
                                    onChange={e => setFormData({...formData, password: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small fw-bold text-muted">CONFIRMER LE MOT DE PASSE</label>
                                <input 
                                    type="password" 
                                    className="form-control bg-light border-0 p-3" 
                                    value={formData.password_confirmation}
                                    onChange={e => setFormData({...formData, password_confirmation: e.target.value})}
                                />
                            </div>
                            <div className="col-12 text-end">
                                <button type="submit" className="btn btn-primary px-5 py-3 fw-bold d-inline-flex align-items-center gap-2">
                                    <Save size={20} /> Enregistrer les modifications
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="card border-0 shadow-sm p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold mb-0">Dernières commandes</h4>
                            <Link to="/orders" className="text-primary text-decoration-none small fw-bold">Voir tout &rarr;</Link>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr className="text-muted small text-uppercase">
                                        <th className="border-0">Commande</th>
                                        <th className="border-0">Date</th>
                                        <th className="border-0 text-end">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order.id}>
                                            <td className="p-3 fw-bold">#{order.id}</td>
                                            <td className="p-3 text-muted">{new Date(order.created_at).toLocaleDateString()}</td>
                                            <td className="p-3 text-end fw-bold text-primary">{order.total_price} DH</td>
                                        </tr>
                                    ))}
                                    {orders.length === 0 && (
                                        <tr>
                                            <td colSpan="3" className="text-center p-4 text-muted">Aucune commande récente</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
