import React, { useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { Clock, Tag, Trash2, Edit, Share2, Sparkles } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const NoticeCard = ({ notice, onDelete, onEdit }) => {
  const { user } = useContext(AuthContext);
  const [lightboxImage, setLightboxImage] = useState(null);
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleShare = async () => {
    const shareLink = `${window.location.origin}/#notice-${notice._id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: notice.title,
          text: `Check out this Notice: ${notice.title}`,
          url: shareLink
        });
      } catch (err) { }
    } else {
      try {
        await navigator.clipboard.writeText(shareLink);
        alert('Notice link copied to clipboard!');
      } catch (err) { }
    }
  };

  const isNew = (new Date() - new Date(notice.createdAt)) <= 60 * 60 * 1000;

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Exam': return '#ef4444'; // Red
      case 'Event': return '#10b981'; // Green
      case 'Emergency': return '#f59e0b'; // Amber
      default: return '#3b82f6'; // Blue
    }
  };

  return (
    <div className={`card ${notice.category === 'Emergency' ? 'emergency-pulse' : ''}`} id={`notice-${notice._id}`} style={{ position: 'relative', overflow: 'hidden', scrollMarginTop: '80px' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', backgroundColor: getCategoryColor(notice.category) }}></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.25rem',
              fontSize: '0.75rem', 
              fontWeight: '600', 
              textTransform: 'uppercase', 
              color: getCategoryColor(notice.category),
              backgroundColor: `${getCategoryColor(notice.category)}15`,
              padding: '0.25rem 0.5rem',
              borderRadius: '1rem'
            }}>
              <Tag size={12} />
              {notice.category}
            </span>
            {isNew && (
              <span className="new-badge-pulse" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.2rem',
                fontSize: '0.65rem', fontWeight: 'bold', color: '#fff',
                backgroundColor: '#ef4444', padding: '0.2rem 0.5rem',
                borderRadius: '1rem', letterSpacing: '0.05em'
              }}>
                <Sparkles size={10} /> NEW
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{notice.title}</h3>
            <button 
              onClick={handleShare}
              style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: '0.2rem', display: 'flex', alignItems: 'center', borderRadius: '50%', transition: 'background-color 0.2s' }}
              title="Share Notice"
              onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <Share2 size={18} />
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <span>By: <strong style={{ color: 'var(--primary)'}}>{notice.authorName}</strong></span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {formatDate(notice.createdAt)}</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          {user?.role === 'ADMIN' && onEdit && (
            <button 
              onClick={() => onEdit(notice)} 
              style={{ background: 'var(--surface-hover)', border: '1px solid var(--border-color)', color: 'var(--accent)', cursor: 'pointer', padding: '0.35rem 0.5rem', borderRadius: '0.375rem', transition: 'all 0.2s' }}
              title="Edit Notice"
            >
              <Edit size={16} />
            </button>
          )}
          {user?.role === 'ADMIN' && onDelete && (
            <button 
              onClick={() => onDelete(notice._id)} 
              style={{ background: 'var(--surface-hover)', border: '1px solid var(--border-color)', color: '#ef4444', cursor: 'pointer', padding: '0.35rem 0.5rem', borderRadius: '0.375rem', transition: 'all 0.2s' }}
              title="Delete Notice"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>
      
      <div style={{ color: 'var(--text-main)', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
        {notice.content}
      </div>

      {notice.images && notice.images.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          {notice.images.map((imgUrl, idx) => (
            <div 
              key={idx} 
              style={{
                width: '100px', height: '100px', borderRadius: '0.5rem', overflow: 'hidden',
                border: '1px solid var(--border-color)', cursor: 'zoom-in',
                backgroundImage: `url(${imgUrl})`, backgroundSize: 'cover', backgroundPosition: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}
              onClick={() => setLightboxImage(imgUrl)}
            ></div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && createPortal(
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out'
          }}
          onClick={() => setLightboxImage(null)}
        >
          <img 
            src={lightboxImage} 
            alt="Enlarged notice attach" 
            style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain', borderRadius: '0.5rem', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }} 
            onClick={(e) => e.stopPropagation()}
          />
          <button 
            style={{ position: 'absolute', top: '1.5rem', right: '2rem', background: 'transparent', border: 'none', color: 'white', fontSize: '3rem', cursor: 'pointer', lineHeight: '1' }}
            onClick={() => setLightboxImage(null)}
          >&times;</button>
        </div>,
        document.body
      )}
    </div>
  );
};

export default NoticeCard;
