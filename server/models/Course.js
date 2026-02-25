const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    iconClass: {
        type: String,
        required: true
    },
    gradient: {
        type: String,
        required: true
    },
    stats: {
        videoCount: String,
        feature: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
