import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api';
import Hero from './Hero';
import DoctorList from './DoctorList';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();

    const fetchDoctors = async (query = '', location = '') => {
        setLoading(true);
        try {
            const response = await API.get('/api/doctors', {
                params: { query, location }
            });
            setDoctors(response.data);
        } catch (error) {
            console.error('Error fetching doctors:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const query = searchParams.get('query') || '';
        const location = searchParams.get('location') || '';
        fetchDoctors(query, location);
    }, [searchParams]);

    const handleSearch = (query, location) => {
        fetchDoctors(query, location);
    };

    return (
        <>
            <div id="search">
                <Hero onSearch={handleSearch} />
            </div>
            <div id="doctors">
                <DoctorList doctors={doctors} loading={loading} />
            </div>
        </>
    );
};

export default Doctors;
