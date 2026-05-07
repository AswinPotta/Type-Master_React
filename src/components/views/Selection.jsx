import React from 'react';

const Selection = ({ settings, setSettings, onBegin }) => {
  const timeOptions = [15, 30, 60, 120];
  const levelOptions = ['beginner', 'amateur', 'pro'];

  return (
    <section id="selection-view" className="view active">
      <div className="config-container">
        <h2 style={{ marginBottom: '2rem' }}>Test Configuration</h2>
        <div className="config-grid">
          <div className="config-group">
            <h3>Time Limit</h3>
            <div className="options-row">
              {timeOptions.map(t => (
                <button 
                  key={t}
                  className={`option-btn ${settings.time === t ? 'active' : ''}`}
                  onClick={() => setSettings({ ...settings, time: t })}
                >
                  {t}s
                </button>
              ))}
            </div>
          </div>
          <div className="config-group">
            <h3>Difficulty</h3>
            <div className="options-row">
              {levelOptions.map(l => (
                <button 
                  key={l}
                  className={`option-btn ${settings.level === l ? 'active' : ''}`}
                  onClick={() => setSettings({ ...settings, level: l })}
                >
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button className="btn-primary" style={{ width: '100%' }} onClick={onBegin}>Begin Test</button>
      </div>
    </section>
  );
};

export default Selection;
