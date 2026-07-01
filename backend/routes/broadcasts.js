const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const auth = require('../middleware/auth');
const Broadcast = require('../models/Broadcast');

// Setup exact uploads directory
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// GET api/broadcasts
// Get all broadcasts (for history log)
router.get('/', async (req, res) => {
  try {
    const broadcasts = await Broadcast.find().sort({ createdAt: -1 });
    res.json(broadcasts);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// GET api/broadcasts/latest
// Get the singular most recent active broadcast for the Audio Player
router.get('/latest', async (req, res) => {
  try {
    const latest = await Broadcast.findOne().sort({ createdAt: -1 });
    if (!latest) return res.status(404).json({ msg: 'No active broadcasts' });
    res.json(latest);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// POST api/broadcasts
// Upload a new radio broadcast
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ msg: 'Not authorized to publish broadcasts' });
  }

  const { title, audioData } = req.body;

  if (!title || !audioData) {
    return res.status(400).json({ msg: 'Please include title and an MP3 file.' });
  }

  try {
    const defaultMimePrefixes = [
      'data:audio/mp3;base64,',
      'data:audio/mpeg;base64,', 
      'data:audio/wav;base64,',
      'data:audio/ogg;base64,'
    ];

    let base64String = audioData;
    let ext = '.mp3';
    
    // Strip out base64 header intelligently
    for (const prefix of defaultMimePrefixes) {
      if (base64String.startsWith(prefix)) {
        base64String = base64String.substring(prefix.length);
        if (prefix.includes('wav')) ext = '.wav';
        if (prefix.includes('ogg')) ext = '.ogg';
        break;
      }
    }
    // Fallback if another format or missing header
    if (base64String.includes('base64,')) {
      const parts = base64String.split('base64,');
      base64String = parts[1];
    }

    const fileName = `broadcast_${Date.now()}${ext}`;
    const filePath = path.join(uploadsDir, fileName);

    // Write file securely bypassing stream buffers for small/mid payloads
    fs.writeFileSync(filePath, base64String, 'base64');
    
    const audioUrl = `/uploads/${fileName}`;

    const newBroadcast = new Broadcast({
      title,
      audioUrl: `http://localhost:5000${audioUrl}`, // hardcoding to 5000 for local prototype
      author: req.user.id,
      authorName: req.user.name,
    });

    const broadcast = await newBroadcast.save();
    res.json(broadcast);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// DELETE api/broadcasts/:id
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ msg: 'Not authorized' });
  }

  try {
    const broadcast = await Broadcast.findById(req.params.id);
    if (!broadcast) {
      return res.status(404).json({ msg: 'Broadcast not found' });
    }

    // Attempt to slice end of URL to safely remove real file
    try {
      if (broadcast.audioUrl) {
        const parts = broadcast.audioUrl.split('/uploads/');
        if (parts.length === 2) {
          const fileToRemove = path.join(uploadsDir, parts[1]);
          if (fs.existsSync(fileToRemove)) {
            fs.unlinkSync(fileToRemove);
          }
        }
      }
    } catch (fsErr) {
      console.error('Could not delete audio file:', fsErr.message);
    }

    await broadcast.deleteOne();
    res.json({ msg: 'Broadcast removed' });
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Broadcast not found' });
    }
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

module.exports = router;
