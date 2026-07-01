import React, { useContext } from 'react';
import { Mic, Clock, Trash2, PlayCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const BroadcastCard = ({ broadcast, onDelete, onPlay }) => {
  const { user } = useContext(AuthContext);
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }}>
      <button 
        onClick={() => onPlay && onPlay(broadcast.audioUrl, broadcast.title)}
        style={{
          width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--accent)',
          color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: 'none', cursor: 'pointer', flexShrink: 0
        }}
        title="Play Broadcast"
      >
        <PlayCircle size={28} />
      </button>

      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
           {broadcast.title}
        </h3>
        
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>Speaker: <strong style={{ color: 'var(--primary)'}}>{broadcast.authorName}</strong></span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={12} /> {formatDate(broadcast.createdAt)}</span>
        </div>
      </div>

      {user?.role === 'ADMIN' && onDelete && (
        <button 
          onClick={() => onDelete(broadcast._id)} 
          style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.5rem' }}
          title="Delete Broadcast Log"
        >
          <Trash2 size={20} />
        </button>
      )}
    </div>
  );
};

export default BroadcastCard;
