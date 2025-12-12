import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Success = () => {
    const navigate = useNavigate();

    return (
        <motion.div
            className="center-vertical"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div style={{ textAlign: 'center', padding: '0 20px' }}>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
                    style={{ display: 'inline-block', marginBottom: '20px', color: 'var(--text-color)' }}
                >
                    <CheckCircle size={64} strokeWidth={1} />
                </motion.div>

                <h1 className="delay-1" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>It is done.</h1>
                <p className="delay-2" style={{ fontSize: '1.2rem', color: '#666', maxWidth: '500px', margin: '0 auto 2rem' }}>
                    Your letter has been sealed. It will travel through time and arrive in your inbox in exactly 24 hours.
                </p>

                <div className="delay-3">
                    <p style={{ fontSize: '0.9rem', color: '#999', marginBottom: '40px' }}>
                        Take a deep breath. You've done something good for your future self.
                    </p>

                    <button className="btn" onClick={() => navigate('/')}>
                        <Home size={18} style={{ marginRight: '8px' }} />
                        Write Another
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default Success;
