import { useState, useEffect } from 'react';
import './App.css';

// Import newly refactored sub-components
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import FlowGuide from './components/FlowGuide';
import ConceptExplorer from './components/ConceptExplorer';

function App() {
  // Navigation Tabs: 'demo' or 'concepts'
  const [activeTab, setActiveTab] = useState('demo');
  
  // Auth Form View: 'login' or 'register'
  const [authView, setAuthView] = useState('login'); 

  // Session User State
  const [user, setUser] = useState(null); // stores { username, name }
  
  // Login input states
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register input states
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  
  // Status states
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  // 1. Initial Auth Check (Run on mount)
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // CRITICAL FOR COOKIE AUTH: We must include { credentials: 'include' }
      // This tells the browser to send cookies along with this cross-origin request.
      const response = await fetch(`${BACKEND_URL}/api/me`, {
        method: 'GET',
        credentials: 'include',
      });
      
      const data = await response.json();
      if (response.ok && data.loggedIn) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error('Failed to check auth status:', err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Handle Login Submission
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginUsername.trim() || !loginPassword.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${BACKEND_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // CRITICAL: Tells the browser to accept and store session cookie
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        setSuccess('Logged in successfully!');
        setLoginUsername('');
        setLoginPassword('');
      } else {
        setError(data.message || 'Login failed.');
      }
    } catch (err) {
      setError('Server connection error. Is the backend running?');
      console.error('Login error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  // 3. Handle Registration Submission
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regName.trim() || !regUsername.trim() || !regPassword.trim()) {
      setError('All fields are required.');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${BACKEND_URL}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // CRITICAL: Auto logs in and injects the session cookie
        body: JSON.stringify({
          name: regName,
          username: regUsername,
          password: regPassword
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
        setSuccess('Registered and logged in successfully!');
        setRegName('');
        setRegUsername('');
        setRegPassword('');
      } else {
        setError(data.message || 'Registration failed.');
      }
    } catch (err) {
      setError('Server connection error. Is the backend running?');
      console.error('Registration error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  // 4. Handle Logout
  const handleLogout = async () => {
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch(`${BACKEND_URL}/api/logout`, {
        method: 'POST',
        credentials: 'include', // Sends the cookie to identify the session to destroy
      });

      if (response.ok) {
        setUser(null);
        setSuccess('Logged out successfully!');
        setAuthView('login');
      } else {
        setError('Logout failed on server.');
      }
    } catch (err) {
      setError('Server connection error during logout.');
      console.error('Logout error:', err);
    }
  };



  return (
    <div style={{ width: '100%' }}>
      {/* Page Title & Status */}
      <div className="demo-header">
        <h1>Express Session Authentication</h1>
        <p>A JWT-free, secure cookie-based authentication demo for students</p>
        
        <div className="badge-container">
          <span className="badge badge-server">
            Backend: {BACKEND_URL}
          </span>
          <span className={`badge badge-state ${user ? 'authenticated' : 'guest'}`}>
            <span className="status-dot"></span>
            {user ? `Authenticated as ${user.username}` : 'Guest Session'}
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="tab-switcher">
          <button 
            className={`tab-btn ${activeTab === 'demo' ? 'active' : ''}`}
            onClick={() => setActiveTab('demo')}
          >
            Interactive Portal
          </button>
          <button 
            className={`tab-btn ${activeTab === 'concepts' ? 'active' : ''}`}
            onClick={() => setActiveTab('concepts')}
          >
            How it Works (Concepts)
          </button>
        </div>
      </div>

      {/* Main Container */}
      {loading ? (
        <div className="auth-container" style={{ display: 'block' }}>
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p style={{ color: 'var(--text-secondary)' }}>Verifying local browser session cookie...</p>
          </div>
        </div>
      ) : (
        <div className="auth-container">
          
          {activeTab === 'demo' ? (
            <>
              {/* Left Column: Forms or Dashboard */}
              <div className="auth-main-card">
                {error && <div className="feedback-banner error">{error}</div>}
                {success && <div className="feedback-banner success">{success}</div>}

                {user ? (
                  <Dashboard 
                    user={user} 
                    handleLogout={handleLogout} 
                  />
                ) : authView === 'login' ? (
                  <Login
                    username={loginUsername}
                    setUsername={setLoginUsername}
                    password={loginPassword}
                    setPassword={setLoginPassword}
                    submitting={submitting}
                    handleLogin={handleLogin}
                    onToggleView={() => {
                      setError('');
                      setAuthView('register');
                    }}
                  />
                ) : (
                  <Register
                    name={regName}
                    setName={setRegName}
                    username={regUsername}
                    setUsername={setRegUsername}
                    password={regPassword}
                    setPassword={setRegPassword}
                    submitting={submitting}
                    handleRegister={handleRegister}
                    onToggleView={() => {
                      setError('');
                      setAuthView('login');
                    }}
                  />
                )}
              </div>

              {/* Right Column: Visual Flow Explanation */}
              <FlowGuide 
                user={user} 
                submitting={submitting} 
                registering={authView === 'register'} 
              />
            </>
          ) : (
            <ConceptExplorer />
          )}

        </div>
      )}
    </div>
  );
}

export default App;
