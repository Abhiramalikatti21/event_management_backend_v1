const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    // The Manager who created the event
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User' 
    },
    
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    date: { 
        type: Date, 
        required: true 
    },
    location: { 
        type: String, 
        required: true 
    },
    capacity: { 
        type: Number, 
        required: true,
        min: 1 // Validation to ensure capacity is positive
    }, 
    
    // Stores the file path or Cloudinary URL
    // Suggestion: Keep required: false so database doesn't crash if upload fails
    image: { 
        type: String, 
        required: false 
    }, 
    
    // List of Users who are going
    attendees: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);