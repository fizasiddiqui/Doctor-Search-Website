const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Load Doctors Data
const doctorsFilePath = path.join(__dirname, 'data/doctors.json');
const getDoctors = () => {
    try {
        const data = fs.readFileSync(doctorsFilePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error(err);
        return [];
    }
};

// Email Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Routes
app.use('/api/auth', require('./routes/auth'));

// Search API
app.get('/api/doctors', (req, res) => {
    try {
        const { query, location } = req.query;
        let doctors = getDoctors();
        let results = doctors;

        if (query) {
            results = results.filter(doc =>
                doc.specialization.toLowerCase().includes(query.toLowerCase()) ||
                doc.name.toLowerCase().includes(query.toLowerCase())
            );
        }

        if (location) {
            results = results.filter(doc =>
                doc.location.toLowerCase().includes(location.toLowerCase())
            );
        }

        res.json(results);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get all specialties
app.get('/api/specialties', (req, res) => {
    try {
        const doctors = getDoctors();
        const specialties = [...new Set(doctors.map(doc => doc.specialization))];
        res.json(specialties);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Book Appointment API
const bookingsFilePath = path.join(__dirname, 'data/bookings.json');
app.post('/api/bookings', (req, res) => {
    try {
        const { doctorId, name, email, date, time, reason } = req.body;

        let bookings = [];
        if (fs.existsSync(bookingsFilePath)) {
            const data = fs.readFileSync(bookingsFilePath, 'utf8');
            bookings = JSON.parse(data);
        }

        const newBooking = {
            id: Date.now(), // Simple ID generation
            doctorId,
            name,
            email,
            date,
            time,
            reason,
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        bookings.push(newBooking);
        fs.writeFileSync(bookingsFilePath, JSON.stringify(bookings, null, 2));

        // Send Confirmation Email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Appointment Confirmation - Doctor Search Website',
            text: `Dear ${name},\n\nYour appointment with Doctor ID ${doctorId} has been successfully booked for ${date} at ${time}.\n\nReason: ${reason}\n\nThank you for choosing us!\n\nBest regards,\nDoctor Search Team`
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending email:', error);
            } else {
                console.log('Email sent: ' + info.response);
            }
        });

        res.status(201).json(newBooking);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
