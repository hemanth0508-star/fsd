import React from 'react';

function Login({ 
  username, 
  setUsername, 
  password, 
  setPassword, 
  submitting, 
  handleLogin, 
  onToggleView 
}) {
  return (
    <div>
      <form onSubmit={handleLogin}>
        <h2 className="form-title">Student Login Portal</h2>
        <p className="form-subtitle">Enter credentials to establish a server session</p>
        
        <div className="input-group">
          <label htmlFor="login-username">Username</label>
          <div className="input-wrapper">
            <input
              id="login-username"
              type="text"
              className="form-input"
              placeholder="e.g., student"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={submitting}
              autoComplete="username"
            />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="login-password">Password</label>
          <div className="input-wrapper">
            <input
              id="login-password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              autoComplete="current-password"
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Authenticating...' : 'Sign In'}
        </button>

        <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <button 
            type="button" 
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: '600', padding: 0 }}
            onClick={onToggleView}
          >
            Register here
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
