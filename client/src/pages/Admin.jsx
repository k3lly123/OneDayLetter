import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';

const Admin = () => {
    const [letters, setLetters] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLetters = async () => {
        try {
            const data = await api.getAllLetters();
            setLetters(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLetters();
    }, []);

    const handleForceSend = async (id) => {
        if (!confirm('Are you sure you want to force send this letter now?')) return;
        try {
            await api.forceSendLetter(id);
            alert('Sent!');
            fetchLetters();
        } catch (err) {
            alert('Error: ' + err.message);
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <h1>Admin Dashboard</h1>
            <p>Monitor and manage letters.</p>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div style={{ background: '#fff', borderRadius: '8px', boxShadow: 'var(--paper-shadow)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: '#f4f4f4', borderBottom: '1px solid #ddd' }}>
                            <tr>
                                <th style={{ padding: '15px' }}>ID</th>
                                <th style={{ padding: '15px' }}>Email</th>
                                <th style={{ padding: '15px' }}>Created</th>
                                <th style={{ padding: '15px' }}>Delivery</th>
                                <th style={{ padding: '15px' }}>Status</th>
                                <th style={{ padding: '15px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {letters.map((letter) => (
                                <tr key={letter.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '15px', color: '#999', fontSize: '0.8rem' }}>{letter.id.slice(0, 8)}...</td>
                                    <td style={{ padding: '15px' }}>{letter.email}</td>
                                    <td style={{ padding: '15px' }}>{new Date(letter.created_at).toLocaleString()}</td>
                                    <td style={{ padding: '15px' }}>{new Date(letter.delivery_time).toLocaleString()}</td>
                                    <td style={{ padding: '15px' }}>
                                        <span style={{
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            background: letter.delivered ? '#d4edda' : '#fff3cd',
                                            color: letter.delivered ? '#155724' : '#856404',
                                            fontSize: '0.85rem'
                                        }}>
                                            {letter.delivered ? 'Delivered' : 'Pending'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '15px' }}>
                                        {!letter.delivered && (
                                            <button
                                                className="btn"
                                                style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                                                onClick={() => handleForceSend(letter.id)}
                                            >
                                                Send Now
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Admin;
