import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { ShoppingBag, Users, DollarSign, AlertTriangle, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/stats').then(res => {
            setStats(res.data);
            setLoading(false);
        });
    }, []);

    const cards = [
        { title: 'Chiffre d\'Affaires', value: stats?.total_revenue || 0, icon: DollarSign, color: 'text-success', bg: 'bg-success-subtle' },
        { title: 'Commandes', value: stats?.total_orders || 0, icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary-subtle' },
        { title: 'Produits', value: stats?.total_products || 0, icon: Package, color: 'text-info', bg: 'bg-info-subtle' },
        { title: 'Clients', value: stats?.total_users || 0, icon: Users, color: 'text-indigo', bg: 'bg-indigo-subtle' },
    ];

    return (
        <div className="container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4 mb-5">
                <div className="d-flex align-items-center gap-3">
                    <img 
                        src={user?.profile_photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'Admin')}&background=ec4899&color=fff`} 
                        alt="Admin" 
                        className="rounded-circle shadow-sm border border-3 border-white"
                        style={{ width: '64px', height: '64px', objectFit: 'cover' }}
                    />
                    <div>
                        <h2 className="fw-bold mb-0">Tableau de Bord</h2>
                        <p className="text-muted mb-0">Ravi de vous revoir, <span className="fw-bold text-primary">{user?.name}</span></p>
                    </div>
                </div>
                <div className="d-flex gap-2 flex-wrap">
                    <Link to="/admin/products" className="btn btn-outline-dark fw-bold">Gérer les produits</Link>
                    <Link to="/admin/orders" className="btn btn-primary fw-bold shadow-sm">Gérer les commandes</Link>
                    <Link to="/admin/users" className="btn btn-outline-primary fw-bold">Clients</Link>
                    <Link to="/admin/messages" className="btn btn-outline-info fw-bold">Messages</Link>
                </div>
            </div>

            <div className="row g-4 mb-5">
                {cards.map((card, i) => (
                    <div key={i} className="col-md-6 col-lg-3">
                        <div className="card border-0 shadow-sm p-4 h-100">
                            <div className="d-flex align-items-center gap-3">
                                <div className="p-3 rounded-3" style={{ background: card.bg, color: card.color }}>
                                    <card.icon size={24} />
                                </div>
                                <div>
                                    <p className="text-muted small fw-bold text-uppercase mb-0">{card.title}</p>
                                    <p className="h3 fw-bold mb-0">{card.value}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm p-4 h-100">
                        <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
                            <ShoppingBag size={20} className="text-primary" /> Commandes Récentes
                        </h5>
                        <div className="table-responsive">
                            <table className="table table-hover align-middle border-0">
                                <thead>
                                    <tr className="text-muted small text-uppercase">
                                        <th className="border-0">Commande</th>
                                        <th className="border-0">Client</th>
                                        <th className="border-0">Total</th>
                                        <th className="border-0">Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats?.recent_orders?.map(order => (
                                        <tr key={order.id}>
                                            <td className="fw-bold">#{order.id}</td>
                                            <td>{order.user.name}</td>
                                            <td className="fw-bold text-primary">{order.total_price} DH</td>
                                            <td>
                                                <span className={`badge ${order.status === 'delivered' ? 'bg-success' : 'bg-warning'} rounded-pill small px-3`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    {(stats?.low_stock_products || 0) > 0 ? (
                        <div className="card border-0 shadow-sm p-4 h-100 border-start border-4 border-danger">
                            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2 text-danger">
                                <AlertTriangle size={20} /> Stock Critique
                            </h5>
                            <div className="text-center py-4">
                                <p className="text-muted mb-4">
                                    Il y a <span className="h2 fw-bold text-danger d-block mt-2">{stats.low_stock_products}</span> produits en rupture ou presque.
                                </p>
                                <Link to="/admin/products" className="btn btn-danger w-100 fw-bold">Voir l'inventaire</Link>
                            </div>
                        </div>
                    ) : (
                        <div className="card border-0 shadow-sm p-4 h-100 border-start border-4 border-success text-center d-flex align-items-center justify-content-center">
                            <p className="text-success fw-bold mb-0">Tous les produits sont en stock !</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
