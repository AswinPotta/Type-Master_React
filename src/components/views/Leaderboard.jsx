import React, { useState, useEffect } from 'react';

const Leaderboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const lb = JSON.parse(localStorage.getItem('ttp_leaderboard') || '[]');
    setData(lb);
  }, []);

  return (
    <section id="leaderboard-view" className="view active">
      <h2 style={{ marginBottom: '2rem' }}>Global Leaderboard</h2>
      <div className="config-container" style={{ maxWidth: '100%' }}>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>User</th>
              <th>WPM</th>
              <th>Accuracy</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? data.map((entry, i) => (
              <tr key={i}>
                <td className={`rank-${i + 1}`}>{i + 1}</td>
                <td>{entry.user}</td>
                <td style={{ color: 'var(--main-color)', fontWeight: 'bold' }}>{entry.wpm}</td>
                <td>{entry.acc}%</td>
                <td style={{ color: 'var(--sub-color)', fontSize: '0.8rem' }}>{entry.date}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No scores yet. Be the first!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Leaderboard;
