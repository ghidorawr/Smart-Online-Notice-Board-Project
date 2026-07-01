const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  desc: { type: String },
  color: { type: String, default: '#3b82f6' }
});

const SettingsSchema = new mongoose.Schema({
  isSingleton: { type: Boolean, default: true, unique: true },
  departments: { type: [DepartmentSchema], default: [] },
  backgroundImage: { type: String, default: '' },
  siteTitle: { type: String, default: 'VGNT Notices & Announcements' },
  contactEmail: { type: String, default: 'info@vignanits.ac.in' },
  contactPhone: { type: String, default: '9866399776' },
  accentColor: { type: String, default: '#0077c8' },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Settings', SettingsSchema);
