require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const courseRoutes = require('./routes/courses');
app.use('/api/courses', courseRoutes);

app.get('/', (req, res) => {
    res.send('BYJUS Clone API is running');
});

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/byjus_clone', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
    // Start server only after DB connection
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch(err => {
    console.error('MongoDB connection error:', err);
    // Continue running server even if DB fails for development purposes (allows static routes to work)
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT} (DB connection failed)`);
    });
});
