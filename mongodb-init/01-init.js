// MongoDB initialization script
// This script runs when the MongoDB container starts for the first time

// Switch to the studentfeedback database
db = db.getSiblingDB('studentfeedback');

// Create a user for the application
db.createUser({
  user: 'feedbackapp',
  pwd: 'feedbackpass123',
  roles: [
    {
      role: 'readWrite',
      db: 'studentfeedback'
    }
  ]
});

// Create the feedbacks collection with validation
db.createCollection('feedbacks', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'rating', 'comment'],
      properties: {
        name: {
          bsonType: 'string',
          minLength: 2,
          maxLength: 100,
          description: 'Student name must be a string between 2-100 characters'
        },
        rating: {
          bsonType: 'int',
          minimum: 1,
          maximum: 5,
          description: 'Rating must be an integer between 1-5'
        },
        comment: {
          bsonType: 'string',
          minLength: 5,
          maxLength: 1000,
          description: 'Comment must be a string between 5-1000 characters'
        },
        date: {
          bsonType: 'date',
          description: 'Date must be a valid date'
        }
      }
    }
  }
});

// Create indexes for better performance
db.feedbacks.createIndex({ date: -1 }); // Index for sorting by date
db.feedbacks.createIndex({ rating: 1 }); // Index for filtering by rating

// Insert some sample data (optional)
db.feedbacks.insertMany([
  {
    name: 'Alice Johnson',
    rating: 5,
    comment: 'Excellent course! The content was very well structured and easy to follow.',
    date: new Date()
  },
  {
    name: 'Bob Smith',
    rating: 4,
    comment: 'Great learning experience. Would recommend to others.',
    date: new Date()
  }
]);

print('Database initialization completed successfully!');