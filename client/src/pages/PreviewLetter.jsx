import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send } from 'lucide-react';

const PreviewLetter = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { text, email, isShareable } = location.state || {}; // Simple checking, in real app handle null state
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        if (!text) {
            navigate('/');
        }
    }, [text, navigate]);

    if (!text) return null;

    const handleSend = async () => {
        setIsSending(true);
        try {
            const start = Date.now();
            await api.createLetter({ email, letter_text: text, is_shareable: isShareable });

            // Add artificial delay for "processing/folding" feel
            const elapsed = Date.now() - start;
            const remaining = Math.max(0, 1500 - elapsed);
            setTimeout(() => {
                navigate('/success');
            }, remaining);
        } catch (error) {
            console.error('Error:', error);
            alert(error.message || 'Failed to connect to server.');
            setIsSending(false);
        }
    };

    return (
        <motion.div
            className="center-vertical"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Review your letter</h2>

                <motion.div
                    className="letter-paper"
                    initial={{ rotate: 1 }}
                    animate={{ rotate: 0 }}
                    style={{ padding: '60px', whiteSpace: 'pre-wrap' }}
                >
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>{text}</p>

                    <div style={{ marginTop: '40px', borderTop: '1px solid #eee', paddingTop: '20px', fontSize: '0.9rem', color: '#999' }}>
                        To: {email}<br />
                        Delivery: In 24 hours
                    </div>
                </motion.div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px' }}>
                    <button className="btn" onClick={() => navigate(-1)} disabled={isSending}>
                        <ArrowLeft size={18} style={{ marginRight: '8px' }} />
                        Edit
                    </button>

                    <button className="btn btn-primary" onClick={handleSend} disabled={isSending}>
                        {isSending ? 'Folding...' : (
                            <>
                                <span>Send Letter</span>
                                <Send size={18} style={{ marginLeft: '8px' }} />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default PreviewLetter;
