import React from 'react';

const Results = ({ result, onRetry, onSave }) => {
  if (!result) return null;

  return (
    <section id="results-view" className="view active">
      <div className="results-container">
        <h2 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Session Results</h2>
        <div className="results-header">
          <div className="result-card">
            <div className="stat-label">WPM</div>
            <div className="value">{result.wpm}</div>
          </div>
          <div className="result-card">
            <div className="stat-label">Accuracy</div>
            <div className="value">{result.acc}%</div>
          </div>
          <div className="result-card">
            <div className="stat-label">Characters</div>
            <div className="value">{result.chars}</div>
          </div>
          <div className="result-card">
            <div className="stat-label">Errors</div>
            <div className="value" style={{ color: 'var(--error-color)' }}>{result.errors}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={onRetry}>Try Again</button>
          <button className="option-btn" onClick={() => {
            const lb = JSON.parse(localStorage.getItem('ttp_leaderboard') || '[]');
            const user = JSON.parse(localStorage.getItem('ttp_current_user'));
            lb.push({
              user: user ? user.username : 'Guest',
              wpm: result.wpm,
              acc: result.acc,
              date: new Date().toLocaleDateString()
            });
            lb.sort((a, b) => b.wpm - a.wpm);
            localStorage.setItem('ttp_leaderboard', JSON.stringify(lb.slice(0, 50)));
            onSave();
          }}>Save to Leaderboard</button>
        </div>
      </div>
    </section>
  );
};

export default Results;
