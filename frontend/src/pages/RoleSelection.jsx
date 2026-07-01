import React from 'react';
import { Link } from 'react-router-dom';
import { User, ShieldCheck } from 'lucide-react';

const RoleSelection = () => {
  return (
    <div style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{ width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Access Portal</h1>
          <p className="text-muted">Please select your designated login portal.</p>
        </div>

        <Link to="/login/admin" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }} 
               onMouseOver={e => e.currentTarget.style.borderColor = 'var(--accent)'} 
               onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}>
            <div style={{ padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '50%', color: 'var(--accent)' }}>
              <ShieldCheck size={32} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>Administrator Login</h2>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>For faculty and authorized system operators.</p>
            </div>
          </div>
        </Link>
        
        <Link to="/login/user" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }} 
               onMouseOver={e => e.currentTarget.style.borderColor = 'var(--purple)'} 
               onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}>
            <div style={{ padding: '1rem', backgroundColor: '#faf5ff', borderRadius: '50%', color: 'var(--purple)' }}>
              <User size={32} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>User Portal</h2>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Create an account or login to stay tuned.</p>
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default RoleSelection;
