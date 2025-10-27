// Import Mongoose
const mongoose = require('mongoose');

// Define the Feedback schema
const feedbackSchema = new mongoose.Schema({
    // Student's name - required string field
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    
    // Rating from 1-5 - required number field
    rating: {
        type: Number,
        required: [true, 'Rating is required'],
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot exceed 5'],
        validate: {
            validator: Number.isInteger,
            message: 'Rating must be a whole number'
        }
    },
    
    // Feedback comment - required string field
    comment: {
        type: String,
        required: [true, 'Comment is required'],
        trim: true,
        minlength: [5, 'Comment must be at least 5 characters long'],
        maxlength: [1000, 'Comment cannot exceed 1000 characters']
    },
    
    // Date field with default current date
    date: {
        type: Date,
        default: Date.now
    }
}, {
    // Add timestamps for createdAt and updatedAt
    timestamps: true
});

// Create and export the Feedback model
const Feedback = mongoose.model('Feedback', feedbackSchema);

module.exports = Feedback;