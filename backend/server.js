// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import the feedback model
const Feedback = require('./models/Feedback');

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON requests
app.use(express.static('public')); // Serve static files

// MongoDB connection
const connectDB = async () => {
    try {
        // You can use either MongoDB Atlas or local MongoDB
        // For local MongoDB, use: 'mongodb://localhost:27017/studentfeedback'
        // For Atlas, replace with your connection string
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/studentfeedback';
        
        await mongoose.connect(mongoURI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

// Connect to database
connectDB();

// Routes

// POST /feedback - Save new feedback
app.post('/feedback', async (req, res) => {
    try {
        const { name, rating, comment } = req.body;
        
        // Validate required fields
        if (!name || !rating || !comment) {
            return res.status(400).json({ 
                error: 'All fields (name, rating, comment) are required' 
            });
        }
        
        // Validate rating range
        if (rating < 1 || rating > 5) {
            return res.status(400).json({ 
                error: 'Rating must be between 1 and 5' 
            });
        }
        
        // Create new feedback
        const feedback = new Feedback({
            name,
            rating: Number(rating),
            comment
        });
        
        // Save to database
        await feedback.save();
        
        res.status(201).json({ 
            message: 'Feedback saved successfully', 
            feedback 
        });
    } catch (error) {
        console.error('Error saving feedback:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET /feedback - Fetch all feedbacks
app.get('/feedback', async (req, res) => {
    try {
        // Fetch all feedbacks, sorted by date (newest first)
        const feedbacks = await Feedback.find().sort({ date: -1 });
        
        res.status(200).json({
            message: 'Feedbacks fetched successfully',
            count: feedbacks.length,
            feedbacks
        });
    } catch (error) {
        console.error('Error fetching feedbacks:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Default route
app.get('/', (req, res) => {
    res.json({ message: 'Student Feedback Manager API is running!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});