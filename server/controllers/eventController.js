require('dotenv').config();
const Event = require('../models/Event');
const cloudinary = require('cloudinary').v2;

// Debugging
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key Present:", !!process.env.CLOUDINARY_API_KEY);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// @desc    Get all events
// @route   GET /api/events
const getEvents = async (req, res) => {
  try {
    // FIXED: Changed 'user' to 'organizer' to match your Model
    const events = await Event.find().populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new event
// @route   POST /api/events
const createEvent = async (req, res) => {
  const { title, description, date, location, capacity } = req.body;

  try {
    let imageUrl = "https://via.placeholder.com/150"; 

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url; 
    }

    const event = new Event({
      // FIXED: Removed 'user: req.user._id'
      // We only use 'organizer' because that is what is in your Schema
      organizer: req.user._id, 
      title,
      description,
      date,
      location,
      capacity,
      image: imageUrl, 
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);

  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
const deleteEvent = async (req, res) => {
    try {
        console.log("SERVER RECEIVED ID:", req.params.id);
      const event = await Event.findById(req.params.id);
  
      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }
  
      // FIXED: Changed event.user to event.organizer
      if (event.organizer.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
  
      await event.deleteOne();
      res.json({ message: 'Event removed' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
};

// @desc    RSVP to event
// @route   POST /api/events/:id/rsvp
const rsvpEvent = async (req, res) => {
  const eventId = req.params.id;
  const userId = req.user._id;

  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.attendees.includes(userId)) {
      return res.status(400).json({ message: 'You have already RSVPd' });
    }

    const updatedEvent = await Event.findOneAndUpdate(
      { 
        _id: eventId, 
        $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } 
      },
      { $push: { attendees: userId } },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(400).json({ message: 'Event is at full capacity' });
    }

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getEvents, createEvent, deleteEvent, rsvpEvent };