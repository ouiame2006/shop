import { useState, useEffect } from 'react';
import api from '../api/axios';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/orders').then(res => {
            setOrders(res.data);
            setLoading(false);
        });
    }, []);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending': return <span className="badge bg-warning-subtle text-warning border border-warning px-3 py-2">En attente</span>;
            case 'shipped': return <span className="badge bg-primary-subtle text-primary border border-primary px-3 py-2">Expédiée</span>;
            case 'delivered': return <span className="badge bg-success-subtle text-success border border-success px-3 py-2">Livrée</span>;
            default: return <span className="badge bg-secondary px-3 py-2">Inconnu</span>;
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-4">Mes Commandes</h2>
            {!orders.length ? (
                <div className="card p-5 text-center text-muted border-0 shadow-sm">
                    <p className="mb-0">Vous n'avez pas encore passé de commande</p>
                </div>
            ) : (
                <div className="d-flex flex-column gap-4">
                    {orders.map(order => (
                        <div key={order.id} className="card border-0 shadow-sm overflow-hidden">
                            <div className="card-header bg-light border-0 p-3">
                                <div className="row align-items-center g-3">
                                    <div className="col-auto">
                                        <p className="text-muted small fw-bold mb-0">COMMANDE</p>
                                        <p className="fw-bold mb-0">#{order.id}</p>
                                    </div>
                                    <div className="col-auto ms-4">
                                        <p className="text-muted small fw-bold mb-0">DATE</p>
                                        <p className="fw-bold mb-0">{new Date(order.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div className="col-auto ms-4">
                                        <p className="text-muted small fw-bold mb-0">TOTAL</p>
                                        <p className="fw-bold mb-0 text-primary">{order.total_price} DH</p>
                                    </div>
                                    <div className="col text-end">
                                        {getStatusBadge(order.status)}
                                    </div>
                                </div>
                            </div>
                            <div className="card-body p-4">
                                <div className="d-flex flex-column gap-3">
                                    {order.order_items.map(item => (
                                        <div key={item.id} className="row align-items-center">
                                            <div className="col-auto">
                                                <img src={item.product.image} alt={item.product.name} className="rounded" style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                                            </div>
                                            <div className="col">
                                                <p className="fw-bold mb-0 text-dark">{item.product.name}</p>
                                                <p className="text-muted small mb-0">Quantité : {item.quantity}</p>
                                            </div>
                                            <div className="col-auto text-end">
                                                <p className="fw-bold mb-0">{item.price} DH</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
