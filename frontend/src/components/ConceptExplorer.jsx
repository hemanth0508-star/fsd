import React from 'react';

function ConceptExplorer() {
  return (
    <div className="concept-explorer">
      <h2 className="form-title" style={{ textAlign: 'center' }}>Cookie Sessions vs JSON Web Tokens (JWT)</h2>
      <p className="form-subtitle" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 1.5rem' }}>
        Traditional session-based authentication is stateful, storing user sessions in the database or server memory. JWT-based authentication is stateless, sending signed payloads that the client stores in memory or local storage.
      </p>

      <div className="explorer-grid">
        <div className="explorer-card highlight">
          <h3>🔑 Cookie/Session Auth (This Demo)</h3>
          <ul>
            <li><strong>Stateful:</strong> The server holds the source of truth (session store) and can revoke sessions instantly.</li>
            <li><strong>Secure:</strong> Protected by browser-level Cookie policies (<code>HttpOnly</code>, <code>SameSite</code>). Zero JavaScript exposure.</li>
            <li><strong>Automatic:</strong> Browser handles sending and receiving the token automatically with every fetch request.</li>
            <li><strong>Best For:</strong> Monolith apps, first-party web clients, and highly sensitive banking/finance applications.</li>
          </ul>
        </div>

        <div className="explorer-card">
          <h3>🪙 JSON Web Tokens (JWT)</h3>
          <ul>
            <li><strong>Stateless:</strong> The server doesn't store active tokens. It decodes the signed token on every request.</li>
            <li><strong>Hard to Revoke:</strong> Once issued, a JWT is valid until it expires unless complex blocklisting is coded.</li>
            <li><strong>Storage Hazards:</strong> Often stored in <code>localStorage</code> which is highly vulnerable to XSS script injection.</li>
            <li><strong>Best For:</strong> Distributed microservices, mobile apps, and public-facing APIs across multiple domains.</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="concept-title" style={{ margin: '1rem 0 0.5rem' }}>Understanding the Cookie Properties</h3>
        <div className="cookie-properties-grid">
          <div className="cookie-prop-item">
            <code>HttpOnly</code>
            <p>Blocks client-side JavaScript from accessing the cookie via <code>document.cookie</code>. This prevents hackers from stealing session IDs using XSS (cross-site scripting) attacks.</p>
          </div>
          <div className="cookie-prop-item">
            <code>Secure</code>
            <p>Instructs the browser to only transmit the cookie over encrypted (HTTPS) connections. In this demo, we set it to <code>false</code> to support local <code>http://localhost</code> development.</p>
          </div>
          <div className="cookie-prop-item">
            <code>SameSite: Lax</code>
            <p>Controls whether cookies are sent with cross-site requests. Setting to <code>Lax</code> offers robust protection against CSRF (cross-site request forgery) attacks while allowing normal navigation.</p>
          </div>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="comparison-row">
        <h3 className="concept-title" style={{ margin: '0 0 0.5rem' }}>Comparison Matrix</h3>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Express Sessions (Cookies)</th>
              <th>JWT (LocalStorage / Memory)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Storage Location</strong></td>
              <td>Server Memory (or Redis) + Secure Browser Cookie Store</td>
              <td>Browser <code>localStorage</code>, <code>sessionStorage</code>, or JS State</td>
            </tr>
            <tr>
              <td><strong>XSS Vulnerability</strong></td>
              <td>Low (Shielded by <code>HttpOnly</code> browser flag)</td>
              <td>High (JavaScript can read <code>localStorage</code> easily)</td>
            </tr>
            <tr>
              <td><strong>CSRF Vulnerability</strong></td>
              <td>Medium (Requires mitigation via <code>SameSite</code> properties)</td>
              <td>Low (Since cookies are not used, requests must manually attach header)</td>
            </tr>
            <tr>
              <td><strong>Session Revocation</strong></td>
              <td>Instant (Server deletes session, immediately logging out user)</td>
              <td>Difficult (Requires token expiration or blocklisting backend cache)</td>
            </tr>
            <tr>
              <td><strong>Server Scale Strategy</strong></td>
              <td>Requires shared session store (e.g. Redis) for clustered nodes</td>
              <td>Scale out horizontally without storing session state</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ConceptExplorer;
