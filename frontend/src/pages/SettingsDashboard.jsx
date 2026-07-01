import React, { useState, useEffect, useContext } from 'react';
import { SettingsContext } from '../context/SettingsContext';
import { Save, Plus, Trash2, Image as ImageIcon, CheckCircle, Settings as SettingsIcon } from 'lucide-react';

const SettingsDashboard = () => {
  const { settings, fetchSettings } = useContext(SettingsContext);
  
  const [formData, setFormData] = useState({
    siteTitle: '',
    contactEmail: '',
    contactPhone: '',
    accentColor: '#0077c8',
    departments: []
  });
  
  const [bgImageFile, setBgImageFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (settings) {
      setFormData({
        siteTitle: settings.siteTitle || '',
        contactEmail: settings.contactEmail || '',
        contactPhone: settings.contactPhone || '',
        accentColor: settings.accentColor || '#0077c8',
        departments: settings.departments || []
      });
    }
  }, [settings]);

  const handleDeptChange = (index, field, value) => {
    const newDepts = [...formData.departments];
    newDepts[index][field] = value;
    setFormData({ ...formData, departments: newDepts });
  };

  const addDepartment = () => {
    setFormData({
      ...formData,
      departments: [...formData.departments, { id: 'NEW_DEPT', name: 'New Department', desc: '', color: '#3b82f6' }]
    });
  };

  const removeDepartment = (index) => {
    const newDepts = [...formData.departments];
    newDepts.splice(index, 1);
    setFormData({ ...formData, departments: newDepts });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        alert('Image must be under 5MB.');
        return;
      }
      setBgImageFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessMsg('');

    try {
      let bgImageData = undefined;
      
      if (bgImageFile === 'REMOVE') {
         bgImageData = null;
      } else if (bgImageFile) {
        bgImageData = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = event => resolve(event.target.result);
          reader.onerror = error => reject(error);
          reader.readAsDataURL(bgImageFile);
        });
      }

      const payload = { ...formData };
      if (bgImageData !== undefined) {
        payload.bgImageData = bgImageData;
      }

      const res = await fetch('http://localhost:5000/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': localStorage.getItem('token')
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setSuccessMsg('Settings updated successfully!');
        setBgImageFile(null); // Reset file input logic
        await fetchSettings(); // refresh global context
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        alert('Failed to update settings');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating settings');
    } finally {
      setIsSaving(false);
    }
  };

  if (!settings) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading settings...</div>;

  return (
    <div className="container main-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <SettingsIcon size={32} /> Global Settings
      </h1>
      
      {successMsg && (
        <div style={{ padding: '1rem', backgroundColor: '#ecfdf5', color: '#065f46', borderRadius: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle size={20} /> {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card">
        
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>General Configuration</h2>
        
        <div className="form-group">
          <label className="form-label">Site Title</label>
          <input 
            type="text" 
            className="form-input" 
            value={formData.siteTitle} 
            onChange={(e) => setFormData({...formData, siteTitle: e.target.value})} 
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ flex: 1 }}>
            <label className="form-label">Contact Email</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.contactEmail} 
              onChange={(e) => setFormData({...formData, contactEmail: e.target.value})} 
            />
          </div>
          <div style={{ flex: 1 }}>
            <label className="form-label">Contact Phone</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.contactPhone} 
              onChange={(e) => setFormData({...formData, contactPhone: e.target.value})} 
            />
          </div>
        </div>

        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', marginTop: '2rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Look & Feel</h2>
        
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.25rem' }}>
          <div style={{ flex: 1 }}>
             <label className="form-label">Primary Theme Color (Accent)</label>
             <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
               <input 
                 type="color" 
                 value={formData.accentColor} 
                 onChange={(e) => setFormData({...formData, accentColor: e.target.value})} 
                 style={{ width: '50px', height: '40px', padding: '0', cursor: 'pointer', border: 'none', borderRadius: '4px' }}
               />
               <span style={{ fontSize: '0.875rem', fontFamily: 'monospace' }}>{formData.accentColor}</span>
             </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ImageIcon size={16} /> Background Image Overlay
          </label>
          {settings.backgroundImage && bgImageFile !== 'REMOVE' && (
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={settings.backgroundImage} alt="Current Background" style={{ height: '80px', objectFit: 'contain', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
              <button type="button" onClick={() => setBgImageFile('REMOVE')} className="btn btn-outline" style={{ color: 'red', borderColor: 'red' }}>Remove Current</button>
            </div>
          )}
          <input 
            type="file" 
            accept="image/*"
            onChange={handleImageChange}
            style={{
              display: 'block', width: '100%', padding: '0.5rem', 
              border: '1px dashed var(--border-color)', borderRadius: '0.5rem',
              backgroundColor: 'var(--bg-color)', cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          />
        </div>

        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', marginTop: '2rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Departments
          <button type="button" onClick={addDepartment} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
             <Plus size={16} /> Add Department
          </button>
        </h2>
        
        {formData.departments.map((dept, idx) => (
          <div key={idx} style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', marginBottom: '1rem', backgroundColor: 'var(--bg-color)' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
               <div style={{ width: '80px' }}>
                 <label className="form-label" style={{ fontSize: '0.75rem' }}>Short ID</label>
                 <input type="text" className="form-input" value={dept.id} onChange={(e) => handleDeptChange(idx, 'id', e.target.value)} required />
               </div>
               <div style={{ flex: 1 }}>
                 <label className="form-label" style={{ fontSize: '0.75rem' }}>Full Name</label>
                 <input type="text" className="form-input" value={dept.name} onChange={(e) => handleDeptChange(idx, 'name', e.target.value)} required />
               </div>
               <div style={{ flex: 1 }}>
                 <label className="form-label" style={{ fontSize: '0.75rem' }}>Description</label>
                 <input type="text" className="form-input" value={dept.desc} onChange={(e) => handleDeptChange(idx, 'desc', e.target.value)} />
               </div>
               <div style={{ width: '60px' }}>
                 <label className="form-label" style={{ fontSize: '0.75rem' }}>Color</label>
                 <input type="color" value={dept.color} onChange={(e) => handleDeptChange(idx, 'color', e.target.value)} style={{ width: '100%', height: '40px', border: 'none', cursor: 'pointer' }} />
               </div>
               <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                 <button type="button" onClick={() => removeDepartment(idx)} className="btn btn-outline" style={{ height: '40px', padding: '0 0.5rem', color: 'red', borderColor: 'red' }}>
                   <Trash2 size={18} />
                 </button>
               </div>
            </div>
          </div>
        ))}

        <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          <button type="submit" className="btn btn-primary" disabled={isSaving} style={{ width: '100%', padding: '0.75rem', fontSize: '1.1rem' }}>
             {isSaving ? 'Saving Configurations...' : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}><Save size={20} /> Save All Settings</div>}
          </button>
        </div>

      </form>
    </div>
  );
};

export default SettingsDashboard;
