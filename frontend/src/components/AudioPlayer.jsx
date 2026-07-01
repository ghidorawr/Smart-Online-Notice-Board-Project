import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Volume2, Mic } from 'lucide-react';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBroadcast, setCurrentBroadcast] = useState(null);
  const audioRef = useRef(null);

  // Expose a global method to let other components trigger specific broadcasts
  useEffect(() => {
    window.playBroadcast = (url, title) => {
      setCurrentBroadcast({ audioUrl: url, title });
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.error(e));
      }
    };

    return () => {
      delete window.playBroadcast;
    };
  }, []);

  const fetchLatestBroadcast = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/broadcasts/latest');
      if (res.ok) {
        const data = await res.json();
        setCurrentBroadcast(data);
      }
    } catch (err) {
      console.warn('Could not fetch latest broadcast');
    }
  };

  useEffect(() => {
    fetchLatestBroadcast();
  }, []);

  const togglePlay = () => {
    if (!audioRef.current || !currentBroadcast) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (!audioRef.current.src || !audioRef.current.src.includes(currentBroadcast.audioUrl)) {
        audioRef.current.src = currentBroadcast.audioUrl;
      }
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.error("Audio playback failed:", err);
          alert("Could not play audio. File may be missing or browser blocked autoplay.");
          setIsPlaying(false);
        });
    }
  };

  return (
    <>
      {/* Hidden audio element tied directly to the React reference */}
      <audio
        ref={audioRef}
        onEnded={() => setIsPlaying(false)}
        style={{ display: 'none' }}
      />

      <div style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        backgroundColor: 'var(--primary)',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '2rem',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: isPlaying ? '#10b981' : (currentBroadcast ? '#3b82f6' : '#ef4444'),
            boxShadow: isPlaying ? '0 0 10px #10b981' : 'none',
            animation: isPlaying ? 'pulse 1.5s infinite' : 'none'
          }}></div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '150px' }}>
            <span style={{ fontWeight: '600', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Mic size={14} /> Campus Radio
            </span>
            <span style={{
              fontSize: '0.75rem',
              opacity: 0.8,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {currentBroadcast ? (isPlaying ? currentBroadcast.title : 'Ready to Play') : 'Offline'}
            </span>
          </div>
        </div>

        <div style={{ width: '1px', height: '24px', backgroundColor: 'rgba(255,255,255,0.2)' }}></div>

        <button
          onClick={togglePlay}
          disabled={!currentBroadcast}
          style={{
            backgroundColor: currentBroadcast ? 'white' : 'rgba(255,255,255,0.5)',
            color: 'var(--primary)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: currentBroadcast ? 'pointer' : 'not-allowed',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => { if (currentBroadcast) e.currentTarget.style.transform = 'scale(1.1)'; }}
          onMouseOut={(e) => { if (currentBroadcast) e.currentTarget.style.transform = 'scale(1)'; }}
        >
          {isPlaying ? <Square size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" style={{ marginLeft: '2px' }} />}
        </button>

        <style>
          {`
            @keyframes pulse {
              0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
              70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
              100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }
          `}
        </style>
      </div>
    </>
  );
};

export default AudioPlayer;
