import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';

const BookAppointment = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date: '',
        time: '',
        reason: ''
    });

    useEffect(() => {
        // ideally we would fetch a single doctor by ID here
        // for now, we'll fetch all and filter, or just mock if API doesn't support single fetch yet
        // looking at App.jsx, there is only /api/doctors. 
        // I will assume for now I can filter from the list or I'll just fetch all and find one. 
        // To be safe and since I don't want to change backend yet, I'll fetch all.
        const fetchDoctor = async () => {
            try {
                const response = await API.get('/api/doctors');
                const foundDoctor = response.data.find(d => d.id === parseInt(id));
                setDoctor(foundDoctor);
            } catch (error) {
                console.error('Error fetching doctor:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctor();
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const bookingData = {
                doctorId: id,
                ...formData
            };
            await API.post('/api/bookings', bookingData);
            alert('Appointment request sent! We will confirm shortly.');
            navigate('/');
        } catch (error) {
            console.error('Error booking appointment:', error);
            alert('Failed to book appointment. Please try again.');
        }
    };

    if (loading) return <div className="container" style={{ padding: '3rem' }}>Loading doctor details...</div>;
    if (!doctor) return <div className="container" style={{ padding: '3rem' }}>Doctor not found.</div>;

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '8px', boxShadow: 'var(--shadow)', overflow: 'hidden' }}>
                <div style={{ padding: '2rem', backgroundColor: '#EBF5FF', borderBottom: '1px solid #E5E7EB' }}>
                    <h2 style={{ color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>Book Appointment</h2>
                    <p style={{ color: 'var(--text-dark)' }}>with Dr. {doctor.name}</p>
                </div>

                <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <div>
                        <img
                            src={doctor.image}
                            alt={doctor.name}
                            style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem', objectFit: 'cover', height: '250px' }}
                        />
                        <div style={{ marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>Specialization:</span> {doctor.specialization}
                        </div>
                        <div style={{ marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>Clinic:</span> {doctor.clinic}
                        </div>
                        <div style={{ marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>Experience:</span> {doctor.experience} years
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>Your Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>Preferred Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dark)' }}>Preferred Time</label>
                            <input
                                type="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #E5E7EB' }}
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Confirm Booking</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
