import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-hot-toast';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const res = await api.get('/admin/orders');
        setOrders(res.data);
        setLoading(false);
    };

    const updateStatus = async (orderId, status) => {
        try {
            await api.put(`/admin/orders/${orderId}`, { status });
            toast.success('Statut mis à jour');
            fetchOrders();
        } catch (error) {
            toast.error('Erreur');
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-4">Gestion des Commandes</h2>
            <div className="card border-0 shadow-sm overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr className="text-muted small text-uppercase">
                                <th className="p-4 border-0">Client</th>
                                <th className="p-4 border-0">Date</th>
                                <th className="p-4 border-0">Total</th>
                                <th className="p-4 border-0">Statut</th>
                                <th className="p-4 border-0 text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td className="p-4">
                                        <p className="fw-bold mb-0 text-dark">{order.user.name}</p>
                                        <p className="text-muted small mb-0">{order.user.email}</p>
                                    </td>
                                    <td className="p-4 text-muted">{new Date(order.created_at).toLocaleDateString()}</td>
                                    <td className="p-4 fw-bold text-primary">{order.total_price} DH</td>
                                    <td className="p-4">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateStatus(order.id, e.target.value)}
                                            className="form-select form-select-sm fw-bold"
                                            style={{ width: '130px' }}
                                        >
                                            <option value="pending">En attente</option>
                                            <option value="shipped">Expédiée</option>
                                            <option value="delivered">Livrée</option>
                                        </select>
                                    </td>
                                    <td className="p-4 text-end">
                                        <button className="btn btn-link text-primary text-decoration-none fw-bold small">Détails</button>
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

export default AdminOrders;
