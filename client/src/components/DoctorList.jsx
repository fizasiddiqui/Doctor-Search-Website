import React from 'react';
import DoctorCard from './DoctorCard';

const DoctorList = ({ doctors, loading }) => {
    if (loading) {
        return (
            <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>
                <p>Loading doctors...</p>
            </div>
        );
    }

    if (doctors.length === 0) {
        return (
            <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>
                <p>No doctors found matching your criteria.</p>
            </div>
        );
    }

    return (
        <section style={{ padding: '3rem 0' }}>
            <div className="container">
                <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}>Top Doctors</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {doctors.map(doctor => (
                        <DoctorCard key={doctor.id} doctor={doctor} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DoctorList;
