import React from 'react';

function Dashboard({ user, handleLogout }) {
  return (
    <div className="dashboard-view">
      <h2 className="form-title">Student Dashboard</h2>
      <p className="form-subtitle" style={{ marginBottom: '1.5rem' }}>
        You have successfully bypassed JWT and logged in via secure Express Sessions!
      </p>
      
      <div className="dashboard-user-card">
        <div className="user-avatar-circle">
          {user.name ? user.name[0] : 'U'}
        </div>
        <div className="welcome-msg">Logged In Successfully</div>
        <div className="user-full-name">{user.name}</div>
        <div className="user-username">{user.username}</div>
        
        <button 
          type="button" 
          className="btn btn-danger" 
          onClick={handleLogout}
        >
          Sign Out / Terminate Session
        </button>
      </div>

      <div style={{ marginTop: '1.5rem', textAlign: 'left', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        <p style={{ fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>🎓 Lesson Highlight:</p>
        <p>
          Notice how you did not have to write code to store tokens in <code>localStorage</code> or attach headers like <code>Authorization: Bearer ...</code>. 
          The browser is sending the <code>connect.sid</code> cookie automatically on every backend request.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
