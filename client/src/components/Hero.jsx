import React, { useState } from 'react';

const Hero = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [location, setLocation] = useState('');

    const handleSearch = () => {
        onSearch(query, location);
    };

    return (
        <div style={{ backgroundColor: 'white', padding: '4rem 0', textAlign: 'center' }}>
            <div className="container">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                    Find the Right Doctor, Anytime
                </h1>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '1rem',
                    maxWidth: '800px',
                    margin: '0 auto',
                    flexWrap: 'wrap'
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
                            flex: 1,
                            minWidth: '250px'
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
                            flex: 1,
                            minWidth: '250px'
                        }}
                    />

                    <button
                        className="btn-primary"
                        onClick={handleSearch}
                        style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
                    >
                        🔎 Search
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
