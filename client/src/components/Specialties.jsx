import React from 'react';

const specialties = [
    { name: 'Cardiology', icon: '❤️' },
    { name: 'Dermatology', icon: '🧴' },
    { name: 'Neurology', icon: '🧠' },
    { name: 'Pediatrics', icon: '👶' },
    { name: 'Gynecology', icon: '👩' }
];

const Specialties = () => {
    return (
        <section id="specialties" style={{ padding: '3rem 0', backgroundColor: 'white' }}>
            <div className="container">
                <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem', textAlign: 'center' }}>Our Specialties</h2>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '2rem',
                    flexWrap: 'wrap'
                }}>
                    {specialties.map((spec, index) => (
                        <div key={index} style={{
                            padding: '1.5rem',
                            borderRadius: '12px',
                            boxShadow: 'var(--shadow)',
                            textAlign: 'center',
                            minWidth: '150px',
                            cursor: 'pointer',
                            transition: 'transform 0.2s',
                            backgroundColor: '#F9FAFB'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{spec.icon}</div>
                            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{spec.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Specialties;
