import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Send, User as UserIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminMessages = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [reply, setReply] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/messages').then(res => {
            setUsers(res.data);
            setLoading(false);
        });
    }, []);

    useEffect(() => {
        if (selectedUser) {
            fetchMessages(selectedUser.id);
            const interval = setInterval(() => fetchMessages(selectedUser.id), 5000);
            return () => clearInterval(interval);
        }
    }, [selectedUser]);

    const fetchMessages = async (userId) => {
        const res = await api.get(`/admin/messages/${userId}`);
        setMessages(res.data);
    };

    const handleReply = async (e) => {
        e.preventDefault();
        if (!reply.trim()) return;
        try {
            const res = await api.post(`/admin/messages/${selectedUser.id}/reply`, { content: reply });
            setMessages([...messages, res.data]);
            setReply('');
        } catch (error) {
            toast.error('Erreur');
        }
    };

    return (
        <div className="container py-2">
            <div className="row g-4" style={{ height: 'calc(100vh - 180px)' }}>
                {/* User List */}
                <div className="col-md-4 h-100">
                    <div className="card border-0 shadow-sm h-100 overflow-hidden">
                        <div className="card-header bg-light fw-bold border-0 p-3">Conversations</div>
                        <div className="list-group list-group-flush overflow-y-auto">
                            {users.map(u => (
                                <button
                                    key={u.id}
                                    onClick={() => setSelectedUser(u)}
                                    className={`list-group-item list-group-item-action border-0 p-3 d-flex align-items-center gap-3 ${selectedUser?.id === u.id ? 'bg-primary-subtle border-start border-4 border-primary' : ''}`}
                                >
                                    <div className="p-2 bg-secondary-subtle rounded-circle text-secondary"><UserIcon size={18} /></div>
                                    <div className="flex-grow-1 truncate">
                                        <p className="fw-bold text-dark mb-0 small text-truncate">{u.name}</p>
                                        <p className="text-muted mb-0 small text-truncate">{u.messages[0]?.content}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="col-md-8 h-100">
                    <div className="card border-0 shadow-sm h-100 overflow-hidden">
                        {selectedUser ? (
                            <>
                                <div className="card-header bg-white border-bottom p-3 d-flex align-items-center gap-3">
                                    <div className="p-2 rounded-circle" style={{ background: '#fce7f3', color: '#ec4899' }}><UserIcon size={18} /></div>
                                    <span className="fw-bold text-dark">{selectedUser.name}</span>
                                </div>
                                <div className="card-body bg-light p-4 overflow-y-auto d-flex flex-column gap-3">
                                    {messages.map(msg => (
                                        <div key={msg.id} className={`d-flex ${msg.is_from_admin ? 'justify-content-end' : 'justify-content-start'}`}>
                                            <div className={`p-3 rounded-4 shadow-sm ${
                                                msg.is_from_admin 
                                                ? 'bg-primary text-white rounded-end-0' 
                                                : 'bg-white text-dark rounded-start-0'
                                            }`} style={{ maxWidth: '75%' }}>
                                                <p className="mb-0 small">{msg.content}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="card-footer bg-white border-0 p-3">
                                    <form onSubmit={handleReply} className="input-group">
                                        <input
                                            type="text"
                                            value={reply}
                                            onChange={(e) => setReply(e.target.value)}
                                            placeholder="Répondre au client..."
                                            className="form-control border-0 bg-light p-3"
                                        />
                                        <button type="submit" className="btn btn-primary px-4">
                                            <Send size={20} />
                                        </button>
                                    </form>
                                </div>
                            </>
                        ) : (
                            <div className="h-100 d-flex align-items-center justify-content-center text-muted">
                                Sélectionnez une conversation pour commencer
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminMessages;
