import React, { useState } from 'react';
import { Mic, Upload, FileAudio } from 'lucide-react';

const BroadcastForm = ({ onSubmit }) => {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.size > 20 * 1024 * 1024) {
        alert('File is too large. Max size is 20MB.');
        e.target.value = '';
        return;
      }
      setFile(selected);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;

    setIsSubmitting(true);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const audioData = event.target.result;
      
      try {
        await onSubmit({ title, audioData });
        setTitle('');
        setFile(null);
        // Reset file input via form reset
        document.getElementById('broadcast-form').reset();
      } catch (err) {
        console.error(err);
      } finally {
        setIsSubmitting(false);
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="card" style={{ borderTop: '4px solid var(--accent)' }}>
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Mic size={20} color="var(--accent)" />
        Start Campus Radio Broadcast
      </h3>
      
      <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
        Upload a pre-recorded audio file to instantly broadcast it to all students.
      </p>

      <form id="broadcast-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Broadcast Name / Topic</label>
          <input 
            type="text" 
            className="form-input" 
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="E.g., Special Guest Lecture Annoucement"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileAudio size={16} /> Select Audio File (.mp3, .wav)
          </label>
          <div style={{ position: 'relative' }}>
            <input 
              type="file" 
              accept="audio/*"
              required
              onChange={handleFileChange}
              style={{
                display: 'block', width: '100%', padding: '0.5rem', 
                border: '1px dashed var(--border-color)', borderRadius: '0.5rem',
                backgroundColor: 'var(--bg-color)', cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            />
          </div>
        </div>
        
        <button type="submit" className="btn btn-primary" disabled={isSubmitting || !file} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Upload size={18} />
          {isSubmitting ? 'Publishing Radio...' : 'Publish Broadcast'}
        </button>
      </form>
    </div>
  );
};

export default BroadcastForm;
