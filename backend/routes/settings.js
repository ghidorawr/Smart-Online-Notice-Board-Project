const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Settings = require('../models/Settings');
const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '..', 'uploads');

const getSettings = async () => {
  let settings = await Settings.findOne({ isSingleton: true });
  if (!settings) {
    settings = new Settings({
      isSingleton: true,
      departments: [
        { id: 'General', name: 'General Announcements', desc: 'Campus-wide alerts & events', color: '#0077c8' },
        { id: 'CSE', name: 'Computer Science', desc: 'CSE Department Notices', color: '#3b82f6' },
        { id: 'CSM', name: 'CS - AI/ML', desc: 'CSM Department Notices', color: '#10b981' },
        { id: 'AI&DS', name: 'AI & Data Science', desc: 'AI & DS Department Notices', color: '#8b5cf6' },
        { id: 'CSD', name: 'CS - Data Science', desc: 'CSD Department Notices', color: '#f59e0b' },
        { id: 'ECE', name: 'Electronics & Comm', desc: 'ECE Department Notices', color: '#ef4444' }
      ]
    });
    await settings.save();
  }
  return settings;
};

// GET api/settings
router.get('/', async (req, res) => {
  try {
    const settings = await getSettings();
    res.json(settings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// PUT api/settings
router.put('/', auth, async (req, res) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ msg: 'Not authorized' });
  }

  const { departments, siteTitle, contactEmail, contactPhone, accentColor, bgImageData } = req.body;

  try {
    let settings = await getSettings();

    if (departments) settings.departments = departments;
    if (siteTitle !== undefined) settings.siteTitle = siteTitle;
    if (contactEmail !== undefined) settings.contactEmail = contactEmail;
    if (contactPhone !== undefined) settings.contactPhone = contactPhone;
    if (accentColor !== undefined) settings.accentColor = accentColor;
    settings.updatedAt = Date.now();

    if (bgImageData && bgImageData.includes('base64,')) {
      let ext = '.png';
      if (bgImageData.includes('image/jpeg')) ext = '.jpeg';
      else if (bgImageData.includes('image/jpg')) ext = '.jpg';
      else if (bgImageData.includes('image/webp')) ext = '.webp';
      
      let cleanBase64 = bgImageData.split('base64,')[1];
      const fileName = `bg_${Date.now()}${ext}`;
      const filePath = path.join(uploadsDir, fileName);
      fs.writeFileSync(filePath, cleanBase64, 'base64');
      
      settings.backgroundImage = `http://localhost:5000/uploads/${fileName}`;
    } else if (bgImageData === null || bgImageData === '') {
      settings.backgroundImage = '';
    }

    await settings.save();
    res.json(settings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
