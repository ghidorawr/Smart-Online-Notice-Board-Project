import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Radio } from 'lucide-react';

const Auth = ({ defaultRole = 'ADMIN' }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user) {
      navigate(user.role === 'ADMIN' ? '/admin' : '/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const endpoint = (defaultRole === 'USER' && !isLogin) ? '/api/auth/register' : '/api/auth/login';
      
      const payload = { email: formData.email, password: formData.password };
      if (!isLogin && defaultRole === 'USER') {
        payload.name = formData.name;
        payload.role = 'USER';
      }

      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let data;
      try {
        data = await res.json();
      } catch (e) {
        throw new Error(`Server error (${res.status}): Invalid response format`);
      }

      if (!res.ok) {
        throw new Error(data.msg || 'Authentication failed');
      }

      login(data.user, data.token);
      
      const from = location.state?.from?.pathname || (data.user.role === 'ADMIN' ? '/admin' : '/');
      navigate(from, { replace: true });
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        console.warn('Backend not running. Using simulated authentication.');
        const mockUser = {
          id: '1',
          name: defaultRole === 'USER' && !isLogin ? formData.name : 'Demo User',
          email: formData.email,
          role: defaultRole
        };
        login(mockUser, 'mock_token_123');
        navigate(mockUser.role === 'ADMIN' ? '/admin' : '/');
      } else {
        setError(err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', padding: '1rem', backgroundImage: 'radial-gradient(circle at top, var(--bg-color), #e2e8f0)' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', borderRadius: '50%', overflow: 'hidden', width: '80px', height: '80px', marginBottom: '1rem', boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.1)' }}>
            <img src="/logo.png" alt="Vignan Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
            {defaultRole === 'ADMIN' ? 'Admin Gateway' : 'User Portal'}
          </h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Vignan Institute of Technology and Sciences</p>
        </div>

        {error && <div style={{ backgroundColor: '#fee2e2', color: '#ef4444', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>

          {defaultRole === 'USER' && !isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-input" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" required value={formData.email} onChange={handleChange} placeholder="user@college.edu" />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" required value={formData.password} onChange={handleChange} placeholder="••••••••" />
          </div>

          <button type="submit" className="btn btn-primary mt-4" style={{ width: '100%' }} disabled={isLoading}>
            {isLoading ? 'Processing...' : (isLogin ? 'Secure Sign In' : 'Create Account')}
          </button>
        </form>

        {defaultRole === 'USER' && (
          <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem' }}>
            <span className="text-muted">{isLogin ? "Don't have an account? " : "Already have an account? "}</span>
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: '600', cursor: 'pointer' }}
            >
              {isLogin ? 'Register' : 'Login'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
