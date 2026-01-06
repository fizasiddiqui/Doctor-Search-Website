import React, { useState } from 'react';
import API from '../api';

const AuthModal = ({ isOpen, onClose, isRegister, setIsRegister, setIsAuthenticated, setUser }) => {
    if (!isOpen) return null;

    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';

        try {
            const res = await API.post(endpoint, formData);

            // Store token and user
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            setIsAuthenticated(true);
            setUser(res.data.user);
            onClose();
        } catch (err) {
            setError(err.response?.data?.msg || 'Something went wrong');
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '12px',
                width: '100%',
                maxWidth: '400px',
                position: 'relative'
            }} onClick={e => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'none',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: 'var(--text-gray)'
                    }}
                >
                    &times;
                </button>

                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>
                    {!isRegister ? 'Welcome Back' : 'Create Account'}
                </h2>

                {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {!!isRegister && (
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #E5E7EB' }}
                            required={!!isRegister}
                        />
                    )}
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #E5E7EB' }}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #E5E7EB' }}
                        required
                    />

                    <button type="submit" className="btn-primary" style={{ padding: '0.8rem', fontSize: '1rem', marginTop: '0.5rem' }}>
                        {!isRegister ? 'Login' : 'Register'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                    {!isRegister ? "Don't have an account? " : "Already have an account? "}
                    <span
                        style={{ color: 'var(--primary-blue)', cursor: 'pointer', fontWeight: '600' }}
                        onClick={onClose}
                    >
                        {!isRegister ? 'Register' : 'Login'}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;
