import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import NoticeCard from '../components/NoticeCard';
import { Bell, ArrowLeft } from 'lucide-react';

const DepartmentDashboard = () => {
  const { deptName } = useParams();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5000/api/notices?department=${encodeURIComponent(deptName)}`);
        if (res.ok) setNotices(await res.json());
      } catch (err) { } finally { setLoading(false); }
    };
    
    fetchNotices();
  }, [deptName]);

  return (
    <div className="container main-content" style={{ maxWidth: '900px', margin: '0 auto' }}>
      
      <div>
        <div style={{ marginBottom: '1rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-muted)' }}>
            <ArrowLeft size={16} /> Back to Departments
          </Link>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Bell size={28} color="var(--accent)" />
              {deptName === 'General' ? 'General Announcements' : `${deptName} Department Notices`}
            </h1>
            <p className="text-muted mt-4">Stay updated with the latest news for this department.</p>
          </div>
        </div>

        {loading ? (
          <div className="text-center mt-8 text-muted">Loading notices...</div>
        ) : notices.length === 0 ? (
          <div className="card text-center text-muted" style={{ padding: '3rem' }}>
            <Bell size={48} style={{ opacity: 0.2, margin: '0 auto 1rem' }} />
            No notices to display right now.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem', direction: 'rtl' }}>
            {notices.map(notice => (
               <div key={notice._id} style={{ direction: 'ltr' }}>
                 <NoticeCard notice={notice} />
               </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default DepartmentDashboard;
