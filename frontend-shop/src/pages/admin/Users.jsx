import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Trash2, User as UserIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const res = await api.get('/admin/users');
        setUsers(res.data);
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce client ?')) return;
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            toast.success('Client supprimé');
        } catch (error) {
            toast.error('Erreur');
        }
    };

    return (
        <div className="container">
            <h2 className="fw-bold mb-4">Gestion des Clients</h2>
            <div className="card border-0 shadow-sm overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr className="text-muted small text-uppercase">
                                <th className="p-4 border-0">Client</th>
                                <th className="p-4 border-0">Email</th>
                                <th className="p-4 border-0">Date d'inscription</th>
                                <th className="p-4 border-0 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td className="p-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="p-2 bg-primary-subtle text-primary rounded-circle"><UserIcon size={20} /></div>
                                            <span className="fw-bold text-dark">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-muted">{user.email}</td>
                                    <td className="p-4 text-muted small">{new Date(user.created_at).toLocaleDateString()}</td>
                                    <td className="p-4 text-end">
                                        <button onClick={() => handleDelete(user.id)} className="btn btn-light text-danger btn-sm rounded-circle p-2"><Trash2 size={20} /></button>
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

export default AdminUsers;
