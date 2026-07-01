import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import NoticeCard from '../components/NoticeCard';
import NoticeForm from '../components/NoticeForm';
import BroadcastCard from '../components/BroadcastCard';
import BroadcastForm from '../components/BroadcastForm';
import { AuthContext } from '../context/AuthContext';
import { Settings, ListPlus, RadioTower } from 'lucide-react';

const AdminDashboard = () => {
  const [notices, setNotices] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bLoading, setBLoading] = useState(true);
  const [editingNotice, setEditingNotice] = useState(null);
  const { user } = useContext(AuthContext);

  const fetchNotices = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notices');
      if (res.ok) setNotices(await res.json());
    } catch (err) { } finally { setLoading(false); }
  };

  const fetchBroadcasts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/broadcasts');
      if (res.ok) setBroadcasts(await res.json());
    } catch (err) { } finally { setBLoading(false); }
  };

  useEffect(() => {
    fetchNotices();
    fetchBroadcasts();
  }, []);

  const handleCreateNotice = async (noticeData) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify(noticeData)
      });
      if (res.ok) fetchNotices();
    } catch (err) {}
  };

  const handleUpdateNotice = async (noticeData) => {
    if (!editingNotice) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/notices/${editingNotice._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify(noticeData)
      });
      if (res.ok) {
        fetchNotices();
        setEditingNotice(null);
      }
    } catch (err) {}
  };

  const handleDeleteNotice = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/notices/${id}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token }
      });
      if (res.ok) setNotices(notices.filter(n => n._id !== id));
    } catch (err) {}
  };

  const handleCreateBroadcast = async (broadcastData) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/broadcasts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify(broadcastData)
      });
      if (res.ok) fetchBroadcasts();
    } catch (err) {}
  };

  const handleDeleteBroadcast = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/broadcasts/${id}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token }
      });
      if (res.ok) setBroadcasts(broadcasts.filter(b => b._id !== id));
    } catch (err) {}
  };

  // Trigger floating player explicitly
  const handlePlayBroadcast = (url, title) => {
    if (window.playBroadcast) {
      window.playBroadcast(url, title);
    }
  };

  return (
    <div className="container main-content">
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
            <Settings size={28} color="var(--primary)" />
            Admin Control Center
          </h1>
          <Link to="/admin/settings" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Settings size={18} />
            Settings
          </Link>
        </div>
        <p className="text-muted mt-4">Manage notices and campus broadcasts from here.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* Left Column: Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <NoticeForm onSubmit={handleCreateNotice} />
          <BroadcastForm onSubmit={handleCreateBroadcast} />
        </div>

        {/* Right Column: Manage Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {/* Active Broadcasts History */}
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <RadioTower size={20} color="var(--accent)" />
              Radio Broadcast Archive
            </h2>
            {bLoading ? (
              <div className="text-center mt-8 text-muted">Loading Radio Modules...</div>
            ) : broadcasts.length === 0 ? (
              <div className="card text-center text-muted" style={{ padding: '2rem' }}>
                No active audio broadcasts.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {broadcasts.map(b => (
                  <BroadcastCard 
                    key={b._id} 
                    broadcast={b} 
                    onDelete={handleDeleteBroadcast} 
                    onPlay={handlePlayBroadcast} 
                  />
                ))}
              </div>
            )}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />

          {/* Active text notices */}
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ListPlus size={20} />
              Manage Displayed Notices
            </h2>
            {loading ? (
              <div className="text-center mt-8 text-muted">Loading...</div>
            ) : notices.length === 0 ? (
              <div className="card text-center text-muted" style={{ padding: '3rem' }}>
                No notices active. Post a notice to see it here.
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                {notices.map(notice => (
                  <NoticeCard
                    key={notice._id}
                    notice={notice}
                    onDelete={handleDeleteNotice}
                    onEdit={() => setEditingNotice(notice)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editing Modal Overlay */}
      {editingNotice && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}>
            <NoticeForm 
              initialData={editingNotice} 
              isEdit={true} 
              onSubmit={handleUpdateNotice} 
              onCancel={() => setEditingNotice(null)} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
