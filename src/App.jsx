import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/views/Home';
import Selection from './components/views/Selection';
import Typing from './components/views/Typing';
import Results from './components/views/Results';
import Leaderboard from './components/views/Leaderboard';
import Auth from './components/views/Auth';

function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({ time: 30, level: 'beginner' });
  const [testResult, setTestResult] = useState(null);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // Load user and theme from localStorage
    const savedUser = localStorage.getItem('ttp_current_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedTheme = localStorage.getItem('ttp_theme') || 'dark';
    setTheme(savedTheme);
    document.body.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('ttp_theme', newTheme);
    document.body.setAttribute('data-theme', newTheme);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ttp_current_user');
    setView('home');
  };

  const handleFinishTest = (result) => {
    setTestResult(result);
    setView('results');

    // Save to user history if logged in
    if (user) {
      const updatedUser = { ...user };
      updatedUser.history = [...(updatedUser.history || []), { ...result, date: new Date().toISOString() }];
      setUser(updatedUser);
      
      const users = JSON.parse(localStorage.getItem('ttp_users') || '[]');
      const userIdx = users.findIndex(u => u.username === user.username);
      if (userIdx !== -1) {
        users[userIdx].history = updatedUser.history;
        localStorage.setItem('ttp_users', JSON.stringify(users));
        localStorage.setItem('ttp_current_user', JSON.stringify(updatedUser));
      }
    }
  };

  const renderView = () => {
    switch (view) {
      case 'home': return <Home onStart={() => setView('selection')} />;
      case 'selection': return <Selection settings={settings} setSettings={setSettings} onBegin={() => setView('typing')} />;
      case 'typing': return <Typing settings={settings} onFinish={handleFinishTest} onRestart={() => setView('typing')} />;
      case 'results': return <Results result={testResult} onRetry={() => setView('typing')} onSave={() => setView('leaderboard')} />;
      case 'leaderboard': return <Leaderboard />;
      case 'login': return <Auth mode="login" setUser={setUser} setView={setView} />;
      case 'signup': return <Auth mode="signup" setUser={setUser} setView={setView} />;
      default: return <Home onStart={() => setView('selection')} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        user={user} 
        onViewChange={setView} 
        onLogout={logout} 
        theme={theme} 
        onToggleTheme={toggleTheme} 
      />
      <main>
        {renderView()}
      </main>
      <footer>
        <div className="footer-left">
          <span className="key-hint">Tab</span> + <span className="key-hint">Enter</span> - restart test
        </div>
        <div className="footer-right">
          &copy; 2026 TypeTrack Pro. Built with React.
        </div>
      </footer>
    </div>
  );
}

export default App;
