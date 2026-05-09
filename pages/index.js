import { useState } from 'react';

function generateTicketId() {
  const rand = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `TKT-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

const DEFAULT = {
  displayName: 'John Doe',
  username: 'johndoe',
  avatarUrl: '',
  bio: 'This is a sample bio.',
  followers: '1,204',
  following: '348',
  location: 'San Francisco, CA',
  joined: 'March 2018',
  violation: "Your account has been found in violation of the Twitter Rules regarding hateful conduct, harassment, and the distribution of content that poses a risk to user safety. Our systems and review teams identified multiple violations associated with this account.",
  action: "Your account has been permanently suspended and will no longer be accessible. Associated content has been removed from the platform in accordance with our enforcement policies.",
  signoffName: 'Alex Monroe',
  signoffTitle: 'Senior Safety Enforcement Specialist',
  signoffDept: 'X Trust & Safety',
};

export default function Home() {
  const [form, setForm] = useState(DEFAULT);
  const [ticketId] = useState(() => generateTicketId());
  const [avatarError, setAvatarError] = useState(false);

  const set = (key) => (e) => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    if (key === 'avatarUrl') setAvatarError(false);
  };

  const displayName = form.displayName || 'Display Name';
  const username = form.username || 'username';
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #e7e7e7;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          min-height: 100vh;
        }

        .page {
          display: flex;
          gap: 0;
          min-height: 100vh;
        }

        /* ── CONTROL PANEL ── */
        .control-panel {
          width: 300px;
          flex-shrink: 0;
          background: #fff;
          border-right: 1px solid #e1e8ed;
          padding: 24px 20px;
          overflow-y: auto;
          height: 100vh;
          position: sticky;
          top: 0;
        }

        .control-panel h2 {
          font-size: 14px;
          font-weight: 700;
          color: #0f1419;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .x-logo-small { width: 18px; height: 18px; }

        .section-label {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #536471;
          margin: 18px 0 8px;
        }

        .control-panel label {
          display: block;
          font-size: 11px;
          color: #536471;
          margin-bottom: 3px;
          margin-top: 10px;
        }

        .control-panel input,
        .control-panel textarea {
          width: 100%;
          border: 1px solid #e1e8ed;
          border-radius: 6px;
          padding: 7px 10px;
          font-size: 13px;
          font-family: inherit;
          color: #0f1419;
          background: #f7f9f9;
          outline: none;
          resize: vertical;
          transition: border-color 0.15s;
        }

        .control-panel input:focus,
        .control-panel textarea:focus { border-color: #1d9bf0; background: #fff; }

        .print-btn {
          width: 100%;
          margin-top: 20px;
          background: #1d9bf0;
          color: #fff;
          border: none;
          border-radius: 20px;
          padding: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .print-btn:hover { background: #1a8cd8; }

        /* ── EMAIL PREVIEW ── */
        .preview-area {
          flex: 1;
          padding: 40px 24px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          overflow-y: auto;
        }

        .email-wrapper {
          width: 100%;
          max-width: 620px;
        }

        .email-header {
          background: #000;
          border-radius: 8px 8px 0 0;
          padding: 24px 40px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .email-header-title {
          color: #fff;
          font-size: 18px;
          font-weight: 700;
        }

        .email-body {
          background: #fff;
          padding: 36px 40px;
          border-left: 1px solid #e1e8ed;
          border-right: 1px solid #e1e8ed;
        }

        .ticket-id-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .ticket-id-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          color: #536471;
        }

        .ticket-id-value {
          font-size: 11px;
          font-weight: 600;
          color: #1d9bf0;
          background: #e8f5fd;
          padding: 3px 10px;
          border-radius: 12px;
        }

        /* Profile card */
        .profile-card {
          background: #f7f9f9;
          border: 1px solid #e1e8ed;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 28px;
        }

        .profile-banner {
          height: 80px;
          background: linear-gradient(135deg, #1d9bf0, #000);
        }

        .profile-card-body {
          padding: 0 20px 18px;
          position: relative;
        }

        .avatar-wrap {
          position: relative;
          display: inline-block;
          margin-top: -36px;
          margin-bottom: 10px;
        }

        .profile-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          border: 4px solid #fff;
          object-fit: cover;
          display: block;
          background: #1d9bf0;
        }

        .profile-avatar-placeholder {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          border: 4px solid #fff;
          background: #1d9bf0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          font-weight: 700;
          color: #fff;
        }

        .suspended-badge {
          position: absolute;
          bottom: 2px;
          right: 2px;
          background: #f4212e;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 5px;
          border-radius: 4px;
          border: 2px solid #fff;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }

        .profile-display-name {
          font-size: 18px;
          font-weight: 800;
          color: #0f1419;
          line-height: 1.2;
        }

        .profile-handle {
          font-size: 13px;
          color: #536471;
          margin-top: 2px;
        }

        .profile-bio {
          font-size: 13px;
          color: #0f1419;
          margin: 10px 0;
          line-height: 1.5;
        }

        .profile-meta-row {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 8px;
        }

        .profile-meta-item {
          font-size: 12px;
          color: #536471;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .profile-meta-item span {
          font-weight: 700;
          color: #0f1419;
        }

        .stats-row {
          display: flex;
          gap: 20px;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #e1e8ed;
        }

        .stat { font-size: 13px; color: #536471; }
        .stat strong { font-weight: 700; color: #0f1419; }

        .divider { height: 1px; background: #e1e8ed; margin: 24px 0; }

        .greeting { font-size: 15px; color: #0f1419; margin-bottom: 16px; line-height: 1.5; }
        .body-text { font-size: 14px; color: #536471; line-height: 1.7; margin-bottom: 14px; }

        .violation-box {
          background: #fff0f1;
          border-left: 4px solid #f4212e;
          border-radius: 0 8px 8px 0;
          padding: 14px 18px;
          margin: 20px 0;
        }

        .violation-title {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #f4212e;
          margin-bottom: 6px;
        }

        .editable-area {
          font-size: 14px;
          color: #0f1419;
          line-height: 1.6;
          outline: none;
          width: 100%;
          background: transparent;
          border: none;
          font-family: inherit;
          resize: none;
        }

        .action-box {
          background: #f7f9f9;
          border-radius: 8px;
          padding: 16px 20px;
          margin: 20px 0;
          border: 1px solid #e1e8ed;
        }

        .action-title {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #536471;
          margin-bottom: 8px;
        }

        .signoff { margin-top: 28px; font-size: 14px; color: #0f1419; line-height: 1.8; }
        .signoff-name { font-weight: 800; color: #0f1419; font-size: 15px; }
        .signoff-title-text { color: #1d9bf0; font-size: 13px; font-weight: 600; }
        .signoff-dept { color: #536471; font-size: 12px; }
        .x-brand { font-weight: 800; color: #0f1419; }

        .email-footer {
          background: #f7f9f9;
          border: 1px solid #e1e8ed;
          border-top: none;
          border-radius: 0 0 8px 8px;
          padding: 18px 40px;
          text-align: center;
        }

        .footer-text { font-size: 11px; color: #536471; line-height: 1.6; }
        .footer-ticket { font-size: 11px; color: #aaa; margin-top: 4px; }

        @media print {
          .control-panel { display: none !important; }
          .preview-area { padding: 0; }
          body { background: #fff; }
        }
      `}</style>

      <div className="page">

        {/* ── CONTROL PANEL ── */}
        <div className="control-panel">
          <h2>
            <svg className="x-logo-small" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            Ticket Builder
          </h2>

          <div className="section-label">User Profile</div>

          <label>Display Name</label>
          <input value={form.displayName} onChange={set('displayName')} placeholder="John Doe" />

          <label>Username (without @)</label>
          <input value={form.username} onChange={set('username')} placeholder="johndoe" />

          <label>Avatar URL (optional)</label>
          <input value={form.avatarUrl} onChange={set('avatarUrl')} placeholder="https://..." />

          <label>Bio</label>
          <textarea rows={2} value={form.bio} onChange={set('bio')} />

          <label>Followers</label>
          <input value={form.followers} onChange={set('followers')} placeholder="1,204" />

          <label>Following</label>
          <input value={form.following} onChange={set('following')} placeholder="348" />

          <label>Location</label>
          <input value={form.location} onChange={set('location')} placeholder="San Francisco, CA" />

          <label>Joined</label>
          <input value={form.joined} onChange={set('joined')} placeholder="March 2018" />

          <div className="section-label">Ticket Content</div>

          <label>Violation Text</label>
          <textarea rows={4} value={form.violation} onChange={set('violation')} />

          <label>Action Taken</label>
          <textarea rows={3} value={form.action} onChange={set('action')} />

          <div className="section-label">Sign-off</div>

          <label>Name</label>
          <input value={form.signoffName} onChange={set('signoffName')} />

          <label>Title</label>
          <input value={form.signoffTitle} onChange={set('signoffTitle')} />

          <label>Department</label>
          <input value={form.signoffDept} onChange={set('signoffDept')} />

          <button className="print-btn" onClick={() => window.print()}>Print / Save as PDF</button>
        </div>

        {/* ── EMAIL PREVIEW ── */}
        <div className="preview-area">
          <div className="email-wrapper">

            <div className="email-header">
              <svg style={{width:28,height:28,fill:'#fff'}} viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <div className="email-header-title">X (Twitter) Trust &amp; Safety</div>
            </div>

            <div className="email-body">

              <div className="ticket-id-bar">
                <span className="ticket-id-label">Case Reference</span>
                <span className="ticket-id-value">{ticketId}</span>
              </div>

              {/* Profile Card */}
              <div className="profile-card">
                <div className="profile-banner" />
                <div className="profile-card-body">
                  <div className="avatar-wrap">
                    {form.avatarUrl && !avatarError ? (
                      <img
                        className="profile-avatar"
                        src={form.avatarUrl}
                        alt={displayName}
                        onError={() => setAvatarError(true)}
                      />
                    ) : (
                      <div className="profile-avatar-placeholder">{initials}</div>
                    )}
                    <div className="suspended-badge">Suspended</div>
                  </div>

                  <div className="profile-display-name">{displayName}</div>
                  <div className="profile-handle">@{username}</div>

                  {form.bio && <div className="profile-bio">{form.bio}</div>}

                  <div className="profile-meta-row">
                    {form.location && (
                      <div className="profile-meta-item">📍 {form.location}</div>
                    )}
                    {form.joined && (
                      <div className="profile-meta-item">📅 Joined {form.joined}</div>
                    )}
                  </div>

                  <div className="stats-row">
                    <div className="stat"><strong>{form.following}</strong> Following</div>
                    <div className="stat"><strong>{form.followers}</strong> Followers</div>
                  </div>
                </div>
              </div>

              <div className="divider" />

              <div className="greeting">Hello,</div>

              <div className="body-text">
                We are writing to notify you that the <span className="x-brand">X</span> account <strong>@{username}</strong> has been reviewed by our Trust &amp; Safety team following reports submitted by members of the community. After a thorough investigation, we have determined the following:
              </div>

              <div className="violation-box">
                <div className="violation-title">Reported Violation</div>
                <textarea
                  className="editable-area"
                  rows={4}
                  value={form.violation}
                  onChange={set('violation')}
                  spellCheck={false}
                />
              </div>

              <div className="body-text">
                In accordance with the <span className="x-brand">X</span> Rules and our enforcement policies, the following action has been applied to this account:
              </div>

              <div className="action-box">
                <div className="action-title">Action Taken</div>
                <textarea
                  className="editable-area"
                  rows={3}
                  value={form.action}
                  onChange={set('action')}
                  spellCheck={false}
                />
              </div>

              <div className="body-text">
                If you believe this action was taken in error, you may submit an appeal through the official <span className="x-brand">X</span> Help Center. Please reference the case number above in all correspondence.
              </div>

              <div className="divider" />

              <div className="signoff">
                <div>Sincerely,</div>
                <br />
                <div className="signoff-name">{form.signoffName}</div>
                <div className="signoff-title-text">{form.signoffTitle}</div>
                <div className="signoff-dept">{form.signoffDept}</div>
                <br />
                <div style={{color:'#536471', fontSize:13}}>
                  <span className="x-brand">X</span> Trust &amp; Safety Team
                </div>
              </div>

            </div>

            <div className="email-footer">
              <div className="footer-text">
                This message was sent by X's automated Trust &amp; Safety case management system.<br />
                1355 Market Street, San Francisco, CA 94103
              </div>
              <div className="footer-ticket">Case Ref: {ticketId}</div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
