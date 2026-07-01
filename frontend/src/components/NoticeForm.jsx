import React, { useState, useEffect, useContext } from 'react';
import { Send, Image as ImageIcon, Save } from 'lucide-react';
import { SettingsContext } from '../context/SettingsContext';

const NoticeForm = ({ onSubmit, initialData = null, isEdit = false, onCancel }) => {
  const { settings } = useContext(SettingsContext);
  const availableDepartments = settings?.departments?.map(d => d.id) || ['General'];

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [departments, setDepartments] = useState(['General']);
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoDelete, setAutoDelete] = useState('never');

  useEffect(() => {
    if (isEdit && initialData) {
      setTitle(initialData.title || '');
      setContent(initialData.content || '');
      setCategory(initialData.category || 'General');
      setDepartments(initialData.departments || ['General']);
      setAutoDelete('never');
    }
  }, [initialData, isEdit]);

  const handleDepartmentToggle = (dept) => {
    setDepartments(prev => 
      prev.includes(dept) 
        ? prev.filter(d => d !== dept) 
        : [...prev, dept]
    );
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      if (selectedFiles.length > 3) {
        alert('Maximum 3 images allowed.');
        e.target.value = '';
        return;
      }
      for (let file of selectedFiles) {
        if (file.size > 5 * 1024 * 1024) {
          alert('Each image must be under 5MB.');
          e.target.value = '';
          return;
        }
      }
      setImages(selectedFiles);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const imagesData = [];
      if (!isEdit && images.length > 0) {
        const promises = images.map(file => {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = event => resolve(event.target.result);
            reader.onerror = error => reject(error);
            reader.readAsDataURL(file);
          });
        });
        const base64Results = await Promise.all(promises);
        imagesData.push(...base64Results);
      }

      let expiresAt = null;
      if (autoDelete !== 'never') {
        const hours = parseInt(autoDelete);
        expiresAt = new Date(Date.now() + hours * 3600 * 1000).toISOString();
      }

      const payload = { 
        title, 
        content, 
        category, 
        departments: departments.length > 0 ? departments : ['General'] 
      };
      if (expiresAt) payload.expiresAt = expiresAt;
      else if (isEdit) payload.expiresAt = null;
      
      if (!isEdit && imagesData.length > 0) {
        payload.imagesData = imagesData;
      }

      await onSubmit(payload);
      
      if (!isEdit) {
        setTitle('');
        setContent('');
        setCategory('General');
        setDepartments(['General']);
        setAutoDelete('never');
        setImages([]);
        document.getElementById('notice-form')?.reset();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {isEdit ? <Save size={20} color="var(--accent)" /> : <Send size={20} color="var(--accent)" />}
        {isEdit ? 'Edit Notice' : 'Post New Notice'}
      </h3>
      <form id="notice-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Notice Title</label>
          <input 
            type="text" 
            className="form-input" 
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="E.g., Mid-Term Examination Schedule"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Category</label>
          <select 
            className="form-input" 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="General">General</option>
            <option value="Exam">Exam</option>
            <option value="Event">Event</option>
            <option value="Emergency">Emergency</option>
          </select>
        </div>
        
        <div className="form-group">
          <label className="form-label">Notice Details</label>
          <textarea 
            className="form-input" 
            required
            rows="5"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write the full description here..."
            style={{ resize: 'vertical' }}
          ></textarea>
        </div>
        
        <div className="form-group">
          <label className="form-label">Target Departments</label>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)' }}>
            {availableDepartments.map(dept => (
              <label key={dept} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                <input 
                  type="checkbox" 
                  checked={departments.includes(dept)} 
                  onChange={() => handleDepartmentToggle(dept)} 
                  style={{ cursor: 'pointer', width: '1rem', height: '1rem', accentColor: 'var(--accent)' }}
                />
                {dept}
              </label>
            ))}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
            Select one or more departments. General postings are visible to everybody.
          </span>
        </div>
        
        {!isEdit && (
          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ImageIcon size={16} /> Attach Images (Optional)
            </label>
            <input 
              type="file" 
              accept="image/*"
              multiple
              onChange={handleImageChange}
              style={{
                display: 'block', width: '100%', padding: '0.5rem', 
                border: '1px dashed var(--border-color)', borderRadius: '0.5rem',
                backgroundColor: 'var(--bg-color)', cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
              Max 3 images. 5MB limit per image.
            </span>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Auto-Delete Timer</label>
          <select className="form-input" value={autoDelete} onChange={(e) => setAutoDelete(e.target.value)}>
            <option value="never">Never (Keep Forever)</option>
            <option value="1">Expire in 1 Hour</option>
            <option value="24">Expire in 24 Hours</option>
            <option value="72">Expire in 3 Days</option>
            <option value="168">Expire in 7 Days</option>
          </select>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ flex: 1 }}>
            {isSubmitting ? 'Saving...' : (isEdit ? 'Update Notice' : 'Publish Notice')}
          </button>
          {isEdit && onCancel && (
            <button type="button" className="btn btn-outline" onClick={onCancel} style={{ flex: 1 }}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default NoticeForm;
