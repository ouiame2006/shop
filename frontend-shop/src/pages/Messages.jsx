import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { Send } from 'lucide-react';

const Messages = () => {
    const [messages, setMessages] = useState([]);
    const [content, setContent] = useState('');
    const scrollRef = useRef();

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchMessages = async () => {
        const res = await api.get('/messages');
        setMessages(res.data.reverse());
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;
        try {
            const res = await api.post('/messages', { content });
            setMessages([...messages, res.data]);
            setContent('');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container py-2">
            <div className="card border-0 shadow-sm overflow-hidden mx-auto" style={{ maxWidth: '800px', height: 'calc(100vh - 180px)' }}>
                <div className="card-header text-white p-3 fw-bold" style={{ background: '#ec4899' }}>
                    Support Client / Négociation
                </div>

                <div className="card-body p-4 overflow-y-auto d-flex flex-column gap-3" style={{ background: '#fdf2f8' }}>
                    {messages.map(msg => (
                        <div key={msg.id} className={`d-flex ${msg.is_from_admin ? 'justify-content-start' : 'justify-content-end'}`}>
                            <div className={`p-3 rounded-4 shadow-sm`}
                                style={{
                                    maxWidth: '75%',
                                    background: msg.is_from_admin ? '#fff' : '#ec4899',
                                    color: msg.is_from_admin ? '#1f2937' : '#fff',
                                    borderTopLeftRadius: msg.is_from_admin ? '0' : undefined,
                                    borderTopRightRadius: msg.is_from_admin ? undefined : '0',
                                }}>
                                <p className="mb-1 small">{msg.content}</p>
                                <div className={`text-end small opacity-50`} style={{ fontSize: '0.65rem' }}>
                                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={scrollRef} />
                </div>

                <div className="card-footer bg-white border-top-0 p-3">
                    <form onSubmit={sendMessage} className="input-group">
                        <input
                            type="text"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Tapez votre message..."
                            className="form-control border-0 bg-light p-3"
                        />
                        <button type="submit" className="btn btn-primary px-4">
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Messages;
