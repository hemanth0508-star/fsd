import React from 'react';

function FlowGuide({ user, submitting, registering }) {
  return (
    <div className="concept-panel">
      <h3 className="concept-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
        </svg>
        Interactive Flow Guide
      </h3>
      <p className="concept-desc">
        This panel visualizes what occurs behind the scenes in real-time as you authenticate or access resources.
      </p>

      <div className="auth-diagram">
        <div className="diagram-title">Session State Checklist</div>
        <div className="diagram-flow">
          <div className="flow-step">
            <div className={`step-num ${user || submitting ? 'completed' : ''}`}>1</div>
            <div className="step-content">
              <div className="step-title">
                {registering ? 'Credentials Registration' : 'Credentials Submission'}
              </div>
              <div className="step-desc">
                React sends name/username/password to Express. The request explicitly includes credentials configuration.
              </div>
              <span className="step-detail-tag">credentials: 'include'</span>
            </div>
          </div>
          
          <div className="flow-step">
            <div className={`step-num ${user ? 'completed' : ''}`}>2</div>
            <div className="step-content">
              <div className="step-title">Session Instantiation</div>
              <div className="step-desc">
                Express validates parameters, instantiates a session in memory, and maps the details to a unique Session ID.
              </div>
              <span className="step-detail-tag">req.session.user = user</span>
            </div>
          </div>

          <div className="flow-step">
            <div className={`step-num ${user ? 'completed' : ''}`}>3</div>
            <div className="step-content">
              <div className="step-title">HttpOnly Cookie Injected</div>
              <div className="step-desc">
                Express responds with a header setting the session cookie. Browser stores this cookie securely.
              </div>
              <span className="step-detail-tag">Set-Cookie: connect.sid=s%3A...</span>
            </div>
          </div>

          <div className="flow-step">
            <div className={`step-num ${user ? 'completed' : ''}`}>4</div>
            <div className="step-content">
              <div className="step-title">Automatic Auth Sync</div>
              <div className="step-desc">
                Every subsequent API request automatically appends this cookie. The React app is fully signed in!
              </div>
              <span className="step-detail-tag">Cookie: connect.sid=s%3A...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlowGuide;
