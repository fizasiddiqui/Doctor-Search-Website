import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'white', padding: '3rem 0', marginTop: 'auto', borderTop: '1px solid #E5E7EB' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                    <h3 style={{ color: 'var(--primary-blue)', marginBottom: '1rem', fontSize: '1.5rem' }}>🩺 DocFinder</h3>
                    <p style={{ color: 'var(--text-gray)', maxWidth: '300px' }}>
                        Your trusted partner in finding the best healthcare professionals near you.
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', color: 'var(--text-gray)' }}>
                        <li style={{ marginBottom: '0.5rem' }}><Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</Link></li>
                        <li style={{ marginBottom: '0.5rem' }}><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</Link></li>
                        <li style={{ marginBottom: '0.5rem' }}>Terms & Conditions</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>Connect</h4>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-gray)' }}>
                            <FaFacebook size={24} color="#1877F2" />
                            <span>Facebook</span>
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-gray)' }}>
                            <FaInstagram size={24} color="#E4405F" />
                            <span>Instagram</span>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-gray)' }}>
                            <FaTwitter size={24} color="#1DA1F2" />
                            <span>Twitter</span>
                        </a>
                    </div>
                </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-gray)', fontSize: '0.9rem' }}>
                © 2026 Doctor Search Website. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
