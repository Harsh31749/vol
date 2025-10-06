const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Event = require('../models/Event');
const User = require('../models/User');

// @route   POST api/events
// @desc    Create a new event
// @access  Private (NGOs only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'ngo') {
    return res.status(403).json({ msg: 'Authorization denied: not an NGO' });
  }
  const { title, description, location, date, type, requirements } = req.body;
  try {
    const newEvent = new Event({
      title,
      description,
      organizer: req.user.id,
      location,
      date,
      type,
      requirements,
    });
    const event = await newEvent.save();
    res.json(event);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/events
// @desc    Get all events
// @access  Public
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().populate('organizer', 'name');
    res.json(events);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/events/register/:id
// @desc    Register a volunteer for an event
// @access  Private (Volunteers only)
router.post('/register/:id', auth, async (req, res) => {
  if (req.user.role !== 'volunteer') {
    return res.status(403).json({ msg: 'Authorization denied: not a volunteer' });
  }
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }
    // Check if user is already registered
    if (event.participants.find((p) => p.user.toString() === req.user.id)) {
      return res.status(400).json({ msg: 'Already registered for this event' });
    }
    event.participants.unshift({ user: req.user.id });
    await event.save();
    res.json({ msg: 'Registered successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;