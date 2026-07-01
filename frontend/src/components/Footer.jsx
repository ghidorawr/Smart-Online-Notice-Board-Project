import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#1a1a1a', color: '#a1a1aa', padding: '4rem 1rem 2rem 1rem', fontSize: '0.875rem', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
        
        {/* Column 1: Branding & Contact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ backgroundColor: 'white', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem' }}>
              <img src="/logo.png" alt="Vignan Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <h2 style={{ color: '#38bdf8', fontSize: '1.25rem', fontWeight: 'bold', margin: 0, letterSpacing: '1px' }}>VIGNAN</h2>
              <span style={{ color: '#38bdf8', fontSize: '0.65rem' }}>Institute of Technology and Science</span>
            </div>
          </div>
          
          <div style={{ lineHeight: '1.8' }}>
            Deshmukhi(V),Pochampally(M),<br />
            Yadadri-Bhuvanagiri District,<br />
            Telangana,508284.
          </div>
          
          <div style={{ lineHeight: '1.8' }}>
            <strong style={{ color: 'white' }}>Tel:</strong> 08685-226128, 9866399776 / 861
          </div>
          
          <div style={{ lineHeight: '1.8', display: 'flex', flexDirection: 'column' }}>
            <strong style={{ color: 'white' }}>Email:</strong>
            <span>principal.vgnt89@gmail.com,</span>
            <span>principal.vits@gmail.com,</span>
            <span>principal.vgnt@vignanits.ac.in</span>
          </div>
        </div>

        {/* Column 2: More Links */}
        <div>
          <h3 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '2px solid var(--purple)', paddingBottom: '0.5rem', display: 'inline-block' }}>More Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {['Student Start-Ups & Careers', 'VGNT In Media', 'Industrial Consultancy Bureau', 'Professional Bodies', 'Institutional Values and Best Practices', 'EDC Centre', 'News Letters', 'ARIIA', 'Alumni', 'IT Policy', 'Maintenance Policy', 'Blog', 'NIRF-2025'].map((link, i) => (
              <li key={i}><a href="#" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color='var(--accent)'} onMouseOut={e => e.target.style.color='#a1a1aa'}>{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Column 3: Campus Life */}
        <div>
          <h3 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '2px solid var(--purple)', paddingBottom: '0.5rem', display: 'inline-block' }}>Campus Life</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {['Mandatory Disclosures', 'College Level Committees', 'College Level Events', 'Strategic Plans', 'Green Initiatives', 'Right to Information (RTI)', 'VITS-NSS', 'Achievements', 'Online Grievance', 'Skills Enhancement', 'Innovation & Incubation Center', 'IDEA LAB', 'I & E Activities', 'Student Registration Form', 'Route Map'].map((link, i) => (
              <li key={i}><a href="#" style={{ color: '#a1a1aa', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color='var(--accent)'} onMouseOut={e => e.target.style.color='#a1a1aa'}>{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Column 4: Login Links */}
        <div>
          <h3 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '2px solid var(--purple)', paddingBottom: '0.5rem', display: 'inline-block', width: '100%' }}>Login Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              'Student counseling Portal', 
              'OBE-Portal', 
              'V-Learn(Moodle)', 
              'VIMS-Login', 
              'Webmail Login'
            ].map((link, i) => (
              <li key={i} style={{ borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
                <a href="#" style={{ color: '#a1a1aa', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color='var(--accent)'} onMouseOut={e => e.target.style.color='#a1a1aa'}>
                  <span style={{ fontSize: '1.2rem', lineHeight: '1' }}>→</span> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
