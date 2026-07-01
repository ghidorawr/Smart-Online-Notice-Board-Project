const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Notice = require('../models/Notice');
const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// GET api/notices
// Get all notices, conditionally filtered by department
router.get('/', async (req, res) => {
  const { department } = req.query;
  try {
    let query = {};
    if (department) {
      query.departments = department;
    }
    const notices = await Notice.find(query).lean();
    notices.sort((a, b) => {
      if (a.category === 'Emergency' && b.category !== 'Emergency') return -1;
      if (b.category === 'Emergency' && a.category !== 'Emergency') return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    res.json(notices);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// POST api/notices
// Create a new notice
router.post('/', auth, async (req, res) => {
  // Only admins can post
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ msg: 'Not authorized to post notices' });
  }

  const { title, content, category, imagesData, expiresAt, departments } = req.body;

  try {
    const imageUrls = [];
    if (imagesData && Array.isArray(imagesData)) {
      imagesData.forEach((base64String, index) => {
        let cleanBase64 = base64String;
        let ext = '.png';
        
        if (cleanBase64.includes('image/jpeg')) ext = '.jpeg';
        else if (cleanBase64.includes('image/jpg')) ext = '.jpg';
        else if (cleanBase64.includes('image/gif')) ext = '.gif';
        else if (cleanBase64.includes('image/webp')) ext = '.webp';
        
        if (cleanBase64.includes('base64,')) {
          cleanBase64 = cleanBase64.split('base64,')[1];
        }
        
        const fileName = `notice_${Date.now()}_${index}${ext}`;
        const filePath = path.join(uploadsDir, fileName);
        fs.writeFileSync(filePath, cleanBase64, 'base64');
        imageUrls.push(`http://localhost:5000/uploads/${fileName}`);
      });
    }

    const newNotice = new Notice({
      title,
      content,
      category,
      author: req.user.id,
      authorName: req.user.name,
      departments: departments && departments.length > 0 ? departments : ['General'],
      images: imageUrls,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    });

    const notice = await newNotice.save();
    res.json(notice);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// PUT api/notices/:id
// Edit an existing notice securely
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ msg: 'Not authorized to edit notices' });
  }

  const { title, content, category, expiresAt, departments } = req.body;

  try {
    let notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ msg: 'Notice not found' });

    if (title) notice.title = title;
    if (content) notice.content = content;
    if (category) notice.category = category;
    if (departments) notice.departments = departments.length > 0 ? departments : ['General'];
    
    // Specifically allow reverting to null (forever) if provided
    if (expiresAt !== undefined) {
      notice.expiresAt = expiresAt ? new Date(expiresAt) : null;
    }

    notice = await notice.save();
    res.json(notice);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'Notice not found' });
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// DELETE api/notices/:id
// Delete a notice
router.delete('/:id', auth, async (req, res) => {
  // Only admins can delete
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ msg: 'Not authorized to delete notices' });
  }

  try {
    const notice = await Notice.findById(req.params.id);

    if (!notice) {
      return res.status(404).json({ msg: 'Notice not found' });
    }

    if (notice.images && notice.images.length > 0) {
      notice.images.forEach(url => {
        try {
          const parts = url.split('/uploads/');
          if (parts.length === 2) {
            const fileToRemove = path.join(uploadsDir, parts[1]);
            if (fs.existsSync(fileToRemove)) {
              fs.unlinkSync(fileToRemove);
            }
          }
        } catch(err) { console.error('Error deleting notice image:', err.message); }
      });
    }

    // Optional: check if the admin deleting is the author or any admin
    // For now we allow any admin
    await notice.deleteOne();

    res.json({ msg: 'Notice removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Notice not found' });
    }
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

module.exports = router;
