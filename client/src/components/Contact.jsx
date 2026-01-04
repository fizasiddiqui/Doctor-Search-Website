import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically handle form submission
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', color: 'var(--primary-blue)', marginBottom: '3rem', fontSize: '2.5rem' }}>Contact Us</h2>

            <div style={{
                display: 'flex',
                gap: '4rem',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                justifyContent: 'center'
            }}>
                {/* Left Column: Contact Information */}
                <div style={{ flex: '1 1 300px', paddingTop: '1rem' }}>
                    <div style={{ marginBottom: '3rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-dark)' }}>Other Ways to Reach Us</h3>
                        <p style={{ color: 'var(--text-gray)', lineHeight: '1.6' }}>
                            We are available 24/7 to answer your questions and help you find the right doctor.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ fontSize: '1.5rem', backgroundColor: '#E0F2FE', padding: '1rem', borderRadius: '50%', color: 'var(--primary-blue)' }}>📧</div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Email Us</h4>
                                <p style={{ color: 'var(--text-gray)' }}>support@docfinder.com</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ fontSize: '1.5rem', backgroundColor: '#DCFCE7', padding: '1rem', borderRadius: '50%', color: '#16A34A' }}>📞</div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Call Us</h4>
                                <p style={{ color: 'var(--text-gray)' }}>+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ fontSize: '1.5rem', backgroundColor: '#FEF3C7', padding: '1rem', borderRadius: '50%', color: '#D97706' }}>📍</div>
                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Visit Us</h4>
                                <p style={{ color: 'var(--text-gray)' }}>123 Health Street, Medical District<br />New York, NY 10001</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Contact Form */}
                <div style={{
                    flex: '1 1 500px',
                    backgroundColor: 'white',
                    padding: '2.5rem',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                }}>
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)' }}>Send us a Message</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dark)', fontWeight: '500' }}>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#F9FAFB' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dark)', fontWeight: '500' }}>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#F9FAFB' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dark)', fontWeight: '500' }}>Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#F9FAFB' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dark)', fontWeight: '500' }}>Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#F9FAFB', resize: 'vertical' }}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
