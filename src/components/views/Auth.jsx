import React, { useState } from 'react';

const Auth = ({ mode, setUser, setView }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('ttp_users') || '[]');

    if (mode === 'signup') {
      if (users.find(u => u.username === username)) {
        alert('Username already exists');
        return;
      }
      const newUser = { username, password, history: [] };
      users.push(newUser);
      localStorage.setItem('ttp_users', JSON.stringify(users));
      setUser(newUser);
      localStorage.setItem('ttp_current_user', JSON.stringify(newUser));
      setView('home');
    } else {
      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        setUser(user);
        localStorage.setItem('ttp_current_user', JSON.stringify(user));
        setView('home');
      } else {
        alert('Invalid credentials');
      }
    }
  };

  return (
    <section id={`${mode}-view`} className="view active">
      <div className="auth-container">
        <h2>{mode === 'login' ? 'Login' : 'Create Account'}</h2>
        <p style={{ color: 'var(--sub-color)', marginBottom: '2rem' }}>
          {mode === 'login' ? 'Welcome back to TypeTrack Pro.' : 'Start tracking your progress today.'}
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            {mode === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <div className="auth-footer">
          {mode === 'login' ? (
            <>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setView('signup'); }}>Sign up</a></>
          ) : (
            <>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setView('login'); }}>Login</a></>
          )}
        </div>
      </div>
    </section>
  );
};

export default Auth;
