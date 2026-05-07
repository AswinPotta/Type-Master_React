import React from 'react';

const Navbar = ({ user, onViewChange, onLogout, theme, onToggleTheme }) => {
  return (
    <header>
      <a href="#" className="logo" onClick={(e) => { e.preventDefault(); onViewChange('home'); }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10" />
        </svg>
        TypeTrack<span>Pro</span>
      </a>
      <nav>
        <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('leaderboard'); }}>Leaderboard</a>
        {!user ? (
          <div id="auth-nav">
            <a href="#" onClick={(e) => { e.preventDefault(); onViewChange('login'); }}>Login</a>
            <a href="#" className="btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={(e) => { e.preventDefault(); onViewChange('signup'); }}>Sign Up</a>
          </div>
        ) : (
          <div id="user-nav">
            <div className="user-profile">
              <span>{user.username}</span>
              <button onClick={onLogout}>Logout</button>
            </div>
          </div>
        )}
        <button onClick={onToggleTheme} title="Toggle Theme">
          {theme === 'dark' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
