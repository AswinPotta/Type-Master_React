import React from 'react';

const Home = ({ onStart }) => {
  return (
    <section id="home-view" className="view active">
      <h1 className="hero-title">Type at the speed of <span style={{ color: 'var(--main-color)' }}>thought.</span></h1>
      <p className="hero-subtitle">Measure your typing skills with precision, track your progress, and compete with the best on the leaderboard.</p>
      <button className="btn-primary" onClick={onStart}>Take the Test</button>
    </section>
  );
};

export default Home;
