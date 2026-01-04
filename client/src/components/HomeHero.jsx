import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomeHero = () => {
    const [query, setQuery] = useState('');
    const [location, setLocation] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
        navigate(`/doctors?query=${query}&location=${location}`);
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', // Light gradient background
            padding: '4rem 0',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '600px',
            display: 'flex',
            alignItems: 'center'
        }}>
            {/* Abstract Background Shapes (Simplified with CSS) */}
            <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                backgroundColor: 'rgba(47, 128, 237, 0.1)', // Light blue blob
                zIndex: 0
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-100px',
                left: '-100px',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                backgroundColor: 'rgba(39, 174, 96, 0.1)', // Light green blob
                zIndex: 0
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap-reverse' }}>

                {/* Text Content */}
                <div style={{ flex: '1 1 400px', paddingRight: '2rem' }}>
                    <div style={{
                        backgroundColor: 'white',
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                        marginBottom: '1.5rem',
                        color: 'var(--primary-blue)',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Welcome on our clinic's site
                    </div>

                    <h1 style={{
                        fontSize: '3.5rem',
                        lineHeight: '1.2',
                        marginBottom: '1.5rem',
                        color: 'var(--text-dark)',
                        fontWeight: '700'
                    }}>
                        Take care of <br />
                        <span style={{ fontWeight: '300' }}>your health</span>
                    </h1>

                    <div style={{ marginBottom: '2.5rem' }}>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.8rem', color: 'var(--text-gray)', fontSize: '1.1rem' }}>
                                <span style={{ color: 'var(--primary-blue)', marginRight: '10px', fontSize: '1.2rem' }}>✓</span>
                                24/7 Specialist Support
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.8rem', color: 'var(--text-gray)', fontSize: '1.1rem' }}>
                                <span style={{ color: 'var(--primary-blue)', marginRight: '10px', fontSize: '1.2rem' }}>✓</span>
                                Verified Doctor Profiles
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.8rem', color: 'var(--text-gray)', fontSize: '1.1rem' }}>
                                <span style={{ color: 'var(--primary-blue)', marginRight: '10px', fontSize: '1.2rem' }}>✓</span>
                                Easy Online Appointment Booking
                            </li>
                        </ul>
                    </div>

                    {/* Search Bar Implementation */}
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        alignItems: 'center'
                    }}>
                        <input
                            type="text"
                            placeholder="Specialization (e.g. Cardiologist)"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            style={{
                                padding: '1rem',
                                border: '1px solid #E5E7EB',
                                borderRadius: '8px',
                                flex: '1',
                                minWidth: '200px'
                            }}
                        />
                        <input
                            type="text"
                            placeholder="Location (e.g. Mumbai)"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            style={{
                                padding: '1rem',
                                border: '1px solid #E5E7EB',
                                borderRadius: '8px',
                                flex: '1',
                                minWidth: '200px'
                            }}
                        />
                        <button
                            className="btn-primary"
                            onClick={handleSearch}
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1.1rem',
                                backgroundColor: '#2F80ED',
                                color: 'white',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            🔎 Search
                        </button>
                    </div>
                </div>

                {/* Hero Image */}
                <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                    {/* Circle backing for image */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '450px',
                        height: '450px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        zIndex: -1,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                    }}></div>

                    <img
                        src="/images/doc1.png"
                        alt="Doctor"
                        style={{
                            maxWidth: '100%',
                            height: 'auto',
                            borderRadius: '0 0 200px 200px', // Interesting shape
                            position: 'relative',
                            zIndex: 1,
                            maxHeight: '600px',
                            objectFit: 'cover'
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default HomeHero;
