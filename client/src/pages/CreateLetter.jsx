import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PenTool, ArrowRight } from 'lucide-react';

const CreateLetter = () => {
    const navigate = useNavigate();
    const [text, setText] = useState('');
    const [email, setEmail] = useState('');
    const [isShareable, setIsShareable] = useState(false);
    const [error, setError] = useState('');

    const handleNext = () => {
        if (!text.trim()) {
            setError('Please write something first.');
            return;
        }
        if (text.length > 1000) {
            setError('Letter must be under 1000 characters.');
            return;
        }
        if (!email || !/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email address.');
            return;
        }

        // Pass data to preview
        navigate('/preview', { state: { text, email, isShareable } });
    };

    return (
        <motion.div
            className="center-vertical"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <header className="fade-in" style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h1>One Day Letter</h1>
                    <p style={{ color: '#666', fontStyle: 'italic' }}>Write a letter to your future self. It will arrive in 24 hours.</p>
                </header>

                <motion.div
                    className="letter-paper delay-1"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <textarea
                        className="letter-textarea"
                        placeholder="Dear future me..."
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value);
                            setError('');
                        }}
                        maxLength={1000}
                        autoFocus
                    />
                    <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#ccc', marginTop: '10px' }}>
                        {text.length}/1000
                    </div>
                </motion.div>

                <div className="fade-in delay-2" style={{ width: '100%', maxWidth: '700px', margin: '40px auto 0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>

                        <div className="input-group">
                            <input
                                type="email"
                                className="input-field"
                                placeholder="Where should we send this?"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: '#666', fontSize: '0.9rem' }}>
                            <input
                                type="checkbox"
                                checked={isShareable}
                                onChange={(e) => setIsShareable(e.target.checked)}
                                style={{ accentColor: '#2C2C2C' }}
                            />
                            Allow me to share a blurred preview link (optional)
                        </label>

                        {error && <p style={{ color: '#e74c3c', fontSize: '0.9rem' }}>{error}</p>}

                        <button className="btn btn-primary" onClick={handleNext}>
                            <span>Preview Letter</span>
                            <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CreateLetter;
