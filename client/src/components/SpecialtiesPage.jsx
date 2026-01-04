import React from 'react';

const specialtiesData = [
    {
        name: 'Cardiology',
        image: 'https://img.freepik.com/free-photo/heart-rate-monitor-hospital-room_53876-127453.jpg', // Placeholder
        description: 'Expert care for heart and cardiovascular conditions, ranging from routine checkups to complex surgeries.'
    },
    {
        name: 'Dermatology',
        image: 'https://img.freepik.com/free-photo/dermatologist-examining-patient-skin_23-2148761427.jpg', // Placeholder
        description: 'Comprehensive skin care including acne treatment, skin cancer screening, and cosmetic procedures.'
    },
    {
        name: 'Neurology',
        image: 'https://img.freepik.com/free-photo/doctor-brain-scan_23-2148873030.jpg', // Placeholder
        description: 'Diagnosis and treatment of disorders affecting the brain, spinal cord, and nerves.'
    },
    {
        name: 'Pediatrics',
        image: 'https://img.freepik.com/free-photo/pediatrician-measuring-baby-s-height_23-2148873041.jpg', // Placeholder
        description: 'Specialized medical care for infants, children, and adolescents, ensuring their healthy growth and development.'
    },
    {
        name: 'Gynecology',
        image: 'https://img.freepik.com/free-photo/pregnant-woman-gynecologist-appointment_23-2148761439.jpg', // Placeholder
        description: 'Women’s health services focused on reproductive health, pregnancy care, and routine screenings.'
    },
    {
        name: 'Orthopedics',
        image: 'https://img.freepik.com/free-photo/doctor-examining-x-ray-image_53876-14470.jpg',
        description: 'Treatment for musculoskeletal issues including bones, joints, ligaments, tendons, and muscles.'
    }
];

const SpecialtiesPage = () => {
    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem', color: 'var(--text-dark)' }}>Our Medical Specialties</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-gray)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                We offer a wide range of specialized medical services to ensure you receive the best possible care for your specific needs.
            </p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {specialtiesData.map((spec, index) => (
                    <div key={index} style={{
                        backgroundColor: 'white',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        transition: 'transform 0.3s ease',
                        cursor: 'default'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div style={{ height: '200px', overflow: 'hidden' }}>
                            <img
                                src={spec.image}
                                alt={spec.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>{spec.name}</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.6' }}>{spec.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SpecialtiesPage;
