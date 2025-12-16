const express = require('express');
const router = express.Router();

// 1. IMPORT 'deleteEvent' HERE
const { 
  getEvents, 
  createEvent, 
  rsvpEvent, 
  deleteEvent // <--- Added this!
} = require('../controllers/eventController');

const upload = require('../middleware/upload'); 
const { protect, managerOnly } = require('../middleware/authMiddleware'); 

// 2. ROOT ROUTE ('/')
router.route('/')
  .get(getEvents)
  .post(protect, managerOnly, upload.single('image'), createEvent); 

// 3. ID ROUTES ('/:id')
// We group routes that require an ID here
router.route('/:id')
  .delete(protect, managerOnly, deleteEvent); // <--- Added this route!

// 4. RSVP ROUTE
router.post('/:id/rsvp', protect, rsvpEvent); 

module.exports = router;