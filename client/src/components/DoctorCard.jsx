import React from 'react';
import { Link } from 'react-router-dom';

const DoctorCard = ({ doctor }) => {
    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: 'var(--shadow)',
            transition: 'transform 0.2s',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ height: '200px', overflow: 'hidden' }}>
                <img
                    src={doctor.image}
                    alt={doctor.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>

            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{
                        backgroundColor: '#EBF5FF',
                        color: 'var(--primary-blue)',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                    }}>
                        {doctor.specialization}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#F59E0B', fontWeight: '600' }}>
                        ⭐ {doctor.rating}
                    </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-dark)' }}>{doctor.name}</h3>

                <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                    📍 {doctor.clinic}, {doctor.location}
                </p>

                <p style={{ color: 'var(--primary-green)', fontWeight: '500', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    {doctor.experience} years experience
                </p>

                <Link to={`/book/${doctor.id}`} className="btn-primary" style={{ width: '100%', marginTop: 'auto', textDecoration: 'none', textAlign: 'center', display: 'block' }}>
                    Book Appointment
                </Link>
            </div>
        </div>
    );
};

export default DoctorCard;
