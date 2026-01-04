const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
    name: String,
    specialization: String,
    experience: Number,
    location: String,
    clinic: String,
    image: String,
    rating: Number
});

module.exports = mongoose.model('Doctor', DoctorSchema); // Collection: doctors
