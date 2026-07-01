import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Component, Users, Cpu, Server, Radio, BookOpen, Building } from 'lucide-react';
import { SettingsContext } from '../context/SettingsContext';

const ICONS_MAP = {
  'General': BookOpen,
  'CSE': Component,
  'CSM': Users,
  'AI&DS': Server,
  'CSD': Cpu,
  'ECE': Radio
};

const UserDashboard = () => {
  const { settings } = useContext(SettingsContext);

  if (!settings) return null;

  const departments = settings.departments || [];
  const generalDept = departments.find(d => d.id === 'General') || { 
    id: 'General', name: 'General Announcements', desc: 'Campus-wide alerts & events', color: 'var(--accent)'
  };
  return (
    <div className="container main-content" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Campus Notice Boards</h1>
        <p className="text-muted" style={{ fontSize: '1.1rem' }}>Select a department to view specific announcements and notices.</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <Link to={`/department/General`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="card" style={{ 
            display: 'flex', alignItems: 'center', padding: '2rem', cursor: 'pointer',
            borderLeft: `5px solid var(--accent)`,
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
          onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
          >
            <div style={{ 
              width: '80px', height: '80px', borderRadius: '50%', 
              backgroundColor: `var(--accent)15`, color: 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginRight: '2rem', flexShrink: 0
            }}>
              <BookOpen size={40} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{generalDept.name}</h2>
              <p className="text-muted" style={{ fontSize: '1.1rem' }}>{generalDept.desc}</p>
            </div>
          </div>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem' }}>
        {departments.filter(d => d.id !== 'General').map((dept) => (
          <Link 
            to={`/department/${encodeURIComponent(dept.id)}`} 
            key={dept.id}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="card" style={{ 
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', 
              padding: '1.5rem 1rem', cursor: 'pointer',
              borderTop: `4px solid ${dept.color}`,
              aspectRatio: '1 / 1',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
            >
              <div style={{ 
                width: '56px', height: '56px', borderRadius: '50%', 
                backgroundColor: `${dept.color}15`, color: dept.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                {React.createElement(ICONS_MAP[dept.id] || Building, { size: 28 })}
              </div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', lineHeight: '1.2' }}>{dept.id}</h3>
              <p className="text-muted" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>{dept.name}</p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default UserDashboard;
