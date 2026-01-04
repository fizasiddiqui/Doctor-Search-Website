const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Doctor = require('./models/Doctor');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.log(err));

const doctors = [
    {
        name: "Dr. Rahul Sharma",
        specialization: "Cardiologist",
        experience: 12,
        location: "Mumbai",
        clinic: "Healthy Heart Clinic",
        image: "https://t4.ftcdn.net/jpg/02/60/04/09/360_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnXVg5.jpg",
        rating: 4.8
    },
    {
        name: "Dr. Anjali Mehta",
        specialization: "Dermatologist",
        experience: 8,
        location: "Delhi",
        clinic: "Skin Glow Centre",
        image: "https://img.freepik.com/free-photo/woman-doctor-wearing-lab-coat-with-stethoscope-isolated_1303-29791.jpg",
        rating: 4.5
    },
    {
        name: "Dr. Vikram Singh",
        specialization: "Neurologist",
        experience: 15,
        location: "Bangalore",
        clinic: "Brain & Nerve Care",
        image: "https://t3.ftcdn.net/jpg/02/95/51/80/360_F_295518052_aO5d9CqRhPnjlIwc1eJ67f1b13qa7Y36.jpg",
        rating: 4.9
    },
    {
        name: "Dr. Priya Das",
        specialization: "Pediatrician",
        experience: 6,
        location: "Kolkata",
        clinic: "Little Smiles",
        image: "https://img.freepik.com/free-photo/pleased-young-female-doctor-wearing-medical-robe-stethoscope-around-neck-standing-with-closed-posture_409827-254.jpg",
        rating: 4.7
    },
    {
        name: "Dr. Amit Verma",
        specialization: "Cardiologist",
        experience: 10,
        location: "Delhi",
        clinic: "City Heart Hospital",
        image: "https://media.istockphoto.com/id/1189304032/photo/doctor-holding-digital-tablet-at-meeting-room.jpg?s=612x612&w=0&k=20&c=7PdqTXr2w2FkKX9ogQzSFPF85i5_gI9B3t_7b7t1l1c=",
        rating: 4.6
    },
    {
        name: "Dr. Sneha Kapoor",
        specialization: "Gynecologist",
        experience: 9,
        location: "Mumbai",
        clinic: "Women's Wellness",
        image: "https://t4.ftcdn.net/jpg/03/20/52/31/360_F_320523164_tx7Rdd7I2XDTvvKfz2oRuRpKOPE5z0ni.jpg",
        rating: 4.8
    }
];

const seedDB = async () => {
    try {
        await Doctor.deleteMany({});
        await Doctor.insertMany(doctors);
        console.log('Data Seeded Successfully');
    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();
