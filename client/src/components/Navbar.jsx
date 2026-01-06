import { Link, useNavigate, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import AuthModal from './AuthModal';

const Navbar = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('login');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const openModal = (type) => {
        setModalType(type);
        setIsModalOpen(true);
    };

    const handleLoginSuccess = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

    const getLinkStyle = (path) => {
        const isActive = location.pathname === path;
        return {
            textDecoration: 'none',
            color: isActive ? 'var(--primary-blue)' : 'var(--text-dark)',
            fontWeight: isActive ? '600' : '500',
            cursor: 'pointer'
        };
    };

    return (
        <>
            <nav style={{ backgroundColor: 'white', boxShadow: 'var(--shadow)', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 100 }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Link to="/" style={{ textDecoration: 'none' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            🩺 DocFinder
                        </div>
                    </Link>

                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <Link to="/" style={getLinkStyle('/')}>Home</Link>
                        <Link to="/doctors" style={getLinkStyle('/doctors')}>Find Doctor</Link>
                        <Link to="/specialties" style={getLinkStyle('/specialties')}>Specialties</Link>
                        <Link to="/contact" style={getLinkStyle('/contact')}>Contact</Link>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {user ? (
                            <>
                                <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>Hi, {user.name}</span>
                                <button
                                    className="btn-primary"
                                    style={{ backgroundColor: 'transparent', color: 'red', border: '1px solid red', padding: '0.4rem 1rem' }}
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    className="btn-primary"
                                    style={{ backgroundColor: 'transparent', color: 'var(--primary-blue)', border: '1px solid var(--primary-blue)' }}
                                    onClick={() => openModal('login')}
                                >
                                    Login
                                </button>
                                <button
                                    className="btn-primary"
                                    onClick={() => openModal('register')}
                                >
                                    Register
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </nav>
            <AuthModal
                isOpen={isModalOpen}
                isRegister={modalType === 'register'}
                setIsRegister={(isReg) => setModalType(isReg ? 'register' : 'login')}
                setUser={handleLoginSuccess}
                setIsAuthenticated={() => { }} // No independent auth state in Navbar
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
};

export default Navbar;
