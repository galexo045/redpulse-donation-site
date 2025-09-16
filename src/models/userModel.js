const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    number: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    bloodGroup: {
        type: String,
        required: true
    },
    sex: {
        type: String,
        required: true
    },
    locality: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['requestor', 'volunteer', 'both'],
        required: true
    },
    donationCount: {
        type: Number,
        default: 0
    },
    rewardLevel: {
        type: Number,
        default: 1
    }
});

const User = mongoose.model('User', userSchema);

module.exports = User;