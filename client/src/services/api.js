const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = {
    // Letters
    createLetter: async (data) => {
        const response = await fetch(`${API_BASE_URL}/letters`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to create letter');
        }
        return response.json();
    },

    getPreview: async (hash) => {
        const response = await fetch(`${API_BASE_URL}/letters/preview/${hash}`);
        if (!response.ok) {
            throw new Error('Letter not found');
        }
        return response.json();
    },

    // Admin
    getAllLetters: async () => {
        const response = await fetch(`${API_BASE_URL}/admin/letters`);
        if (!response.ok) throw new Error('Failed to fetch letters');
        return response.json();
    },

    forceSendLetter: async (id) => {
        const response = await fetch(`${API_BASE_URL}/admin/letters/${id}/send`, {
            method: 'POST'
        });
        if (!response.ok) throw new Error('Failed to send letter');
        return response.json();
    }
};

export default api;
