import React, { useState, useEffect, useRef } from 'react';
import { SENTENCES } from '../../data/sentences';

const Typing = ({ settings, onFinish, onRestart }) => {
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [timer, setTimer] = useState(settings.time);
  const [isActive, setIsActive] = useState(false);
  const [stats, setStats] = useState({ wpm: 0, acc: 100, correctChars: 0, typedChars: 0, errors: 0 });
  
  const inputRef = useRef(null);
  const wordsRef = useRef(null);
  const caretRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    generateWords();
    inputRef.current?.focus();
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (isActive && timer > 0) {
      timerRef.current = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (timer === 0) {
      handleFinish();
    }
    return () => clearInterval(timerRef.current);
  }, [isActive, timer]);

  useEffect(() => {
    updateCaret();
    updateStats();
  }, [inputValue, currentWordIndex]);

  const generateWords = () => {
    const pool = SENTENCES[settings.level] || SENTENCES.beginner;
    const selected = [];
    const targetCount = settings.time > 60 ? 50 : 30;
    for (let i = 0; i < targetCount; i++) {
      selected.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    const fullText = selected.join(' ');
    setWords(fullText.split(' ').map((w, i, arr) => i === arr.length - 1 ? w : w + ' '));
  };

  const handleInput = (e) => {
    if (!isActive && e.target.value.length > 0) setIsActive(true);
    
    const val = e.target.value;
    const currentWord = words[currentWordIndex];
    
    if (val.endsWith(' ') && val.trim() === currentWord.trim()) {
      // Word completed correctly
      validateWord(val);
      setCurrentWordIndex(i => i + 1);
      setCurrentCharIndex(0);
      setInputValue('');
    } else {
      setInputValue(val);
      setCurrentCharIndex(val.length);
    }
  };

  const validateWord = (val) => {
    const currentWord = words[currentWordIndex];
    let correct = 0;
    let errors = 0;
    
    for (let i = 0; i < currentWord.length; i++) {
      if (val[i] === currentWord[i]) correct++;
      else errors++;
    }
    
    setStats(s => ({
      ...s,
      correctChars: s.correctChars + correct,
      typedChars: s.typedChars + currentWord.length,
      errors: s.errors + errors
    }));
  };

  const updateStats = () => {
    const elapsedMinutes = (settings.time - timer) / 60;
    if (elapsedMinutes > 0) {
      const wpm = Math.round((stats.correctChars / 5) / elapsedMinutes);
      const acc = Math.round((stats.correctChars / (stats.typedChars || 1)) * 100);
      setStats(s => ({ ...s, wpm, acc }));
    }
  };

  const updateCaret = () => {
    if (!wordsRef.current || !caretRef.current) return;
    const activeWord = wordsRef.current.children[currentWordIndex];
    if (!activeWord) return;
    
    const letters = activeWord.children;
    const targetLetter = letters[currentCharIndex] || letters[letters.length - 1];
    
    const rect = targetLetter.getBoundingClientRect();
    const containerRect = wordsRef.current.getBoundingClientRect();
    
    caretRef.current.style.left = `${rect.left - containerRect.left}px`;
    caretRef.current.style.top = `${rect.top - containerRect.top + 5}px`;

    if (rect.top - containerRect.top > 100) {
        wordsRef.current.style.transform = `translateY(-${rect.top - containerRect.top - 50}px)`;
    }
  };

  const handleFinish = () => {
    setIsActive(false);
    clearInterval(timerRef.current);
    onFinish({ ...stats, chars: stats.typedChars });
  };

  const handleRestart = () => {
    clearInterval(timerRef.current);
    onRestart();
  };

  return (
    <section id="typing-view" className="view active">
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Time</span>
          <span className="stat-value">{timer}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">WPM</span>
          <span className="stat-value">{stats.wpm}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Accuracy</span>
          <span className="stat-value">{stats.acc}%</span>
        </div>
      </div>
      
      <div className="words-wrapper">
        <div className="caret" ref={caretRef}></div>
        <div className="words" ref={wordsRef}>
          {words.map((word, wIdx) => (
            <div key={wIdx} className={`word ${wIdx < currentWordIndex ? 'completed' : ''}`}>
              {word.split('').map((char, cIdx) => {
                let status = '';
                if (wIdx < currentWordIndex) status = 'correct'; // Simplified for past words
                else if (wIdx === currentWordIndex) {
                  if (cIdx < inputValue.length) {
                    status = inputValue[cIdx] === char ? 'correct' : 'incorrect';
                  } else if (cIdx === inputValue.length) {
                    status = 'active';
                  }
                }
                return <span key={cIdx} className={`letter ${status}`}>{char}</span>;
              })}
            </div>
          ))}
        </div>
      </div>
      
      <input 
        type="text" 
        className="input-field" 
        ref={inputRef}
        value={inputValue}
        onChange={handleInput}
        onKeyDown={(e) => e.key === 'Tab' && handleRestart()}
        autoComplete="off" 
        autoFocus
      />
      
      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <button className="option-btn" style={{ width: 'auto', padding: '0.5rem 1.5rem' }} onClick={handleRestart}>Restart (Esc)</button>
      </div>
    </section>
  );
};

export default Typing;
