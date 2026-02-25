const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Initial course data based on the HTML structure
const initialCourses = [
    {
        title: "Classes 1-3",
        description: "Build strong foundations with fun, interactive Disney-themed lessons for young learners.",
        category: "K-12",
        iconClass: "fas fa-child",
        gradient: "linear-gradient(135deg, #667eea, #764ba2)",
        stats: { videoCount: "200+", feature: "Interactive" }
    },
    {
        title: "Classes 4-7",
        description: "Master concepts with visually rich, engaging video lessons across Maths and Science.",
        category: "K-12",
        iconClass: "fas fa-book-reader",
        gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
        stats: { videoCount: "500+", feature: "Adaptive" }
    },
    {
        title: "Classes 8-10",
        description: "Board exam ready! Comprehensive curriculum for CBSE, ICSE, and State Boards.",
        category: "K-12",
        iconClass: "fas fa-graduation-cap",
        gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
        stats: { videoCount: "800+", feature: "Test Prep" }
    },
    {
        title: "Classes 11-12",
        description: "Advanced learning for Science & Commerce streams with in-depth board prep.",
        category: "Higher Secondary",
        iconClass: "fas fa-microscope",
        gradient: "linear-gradient(135deg, #43e97b, #38f9d7)",
        stats: { videoCount: "1000+", feature: "Analytics" }
    },
    {
        title: "JEE / NEET",
        description: "Crack India's toughest exams with structured courses by top IITians and Doctors.",
        category: "Competitive Exams",
        iconClass: "fas fa-trophy",
        gradient: "linear-gradient(135deg, #fa709a, #fee140)",
        stats: { videoCount: "2000+", feature: "Mock Tests" }
    },
    {
        title: "UPSC / IAS",
        description: "Comprehensive civil services preparation with current affairs and answer writing.",
        category: "Competitive Exams",
        iconClass: "fas fa-briefcase",
        gradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
        stats: { videoCount: "1500+", feature: "Daily News" }
    }
];

// @route   GET /api/courses
// @desc    Get all courses (seeds DB if empty)
// @access  Public
router.get('/', async (req, res) => {
    try {
        let courses = await Course.find();

        // Auto-seed if database is empty
        if (courses.length === 0) {
            console.log('Database empty, seeding initial courses...');
            courses = await Course.insertMany(initialCourses);
        }

        res.json(courses);
    } catch (err) {
        console.error('Error fetching courses:', err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/courses/seed
// @desc    Manually seed courses database
// @access  Public
router.post('/seed', async (req, res) => {
    try {
        await Course.deleteMany(); // Clear existing
        const courses = await Course.insertMany(initialCourses);
        res.status(201).json({ message: 'Database seeded successfully', data: courses });
    } catch (err) {
        console.error('Error seeding database:', err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
