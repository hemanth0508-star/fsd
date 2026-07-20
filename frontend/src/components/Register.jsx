import React from 'react';

function Register({
  name,
  setName,
  username,
  setUsername,
  password,
  setPassword,
  submitting,
  handleRegister,
  onToggleView
}) {
  return (
    <div>
      <form onSubmit={handleRegister}>
        <h2 className="form-title">Student Registration</h2>
        <p className="form-subtitle">Create a new local mock user and log in instantly</p>
        
        <div className="input-group">
          <label htmlFor="reg-name">Full Name</label>
          <div className="input-wrapper">
            <input
              id="reg-name"
              type="text"
              className="form-input"
              placeholder="e.g., John Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={submitting}
              autoComplete="name"
            />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="reg-username">Username</label>
          <div className="input-wrapper">
            <input
              id="reg-username"
              type="text"
              className="form-input"
              placeholder="e.g., jsmith"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={submitting}
              autoComplete="username"
            />
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="reg-password">Password</label>
          <div className="input-wrapper">
            <input
              id="reg-password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              autoComplete="new-password"
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Registering...' : 'Create Account & Sign In'}
        </button>

        <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <button 
            type="button" 
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: '600', padding: 0 }}
            onClick={onToggleView}
          >
            Sign in here
          </button>
        </p>
      </form>
    </div>
  );
}

export default Register;
