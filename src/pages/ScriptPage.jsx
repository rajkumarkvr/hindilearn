import { useState } from 'react';
import { vowels, consonants, conjuncts, hindiNumbers, scriptUnits } from '../data/devanagari';

function speak(text) {
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'hi-IN'; u.rate = 0.8;
    speechSynthesis.speak(u);
  }
}

function FlashCard({ item, type }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flashcard-container" onClick={() => setFlipped(!flipped)}>
      <div className={`flashcard ${flipped ? 'flashcard--flipped' : ''}`}>
        <div className="flashcard-face" style={{ textAlign: 'center' }}>
          <div className="hindi-xl" style={{ fontSize: type === 'conjunct' ? '3rem' : '4.5rem' }}>{item.char || item.hindi || item.word}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 8 }}>Tap to reveal</div>
        </div>
        <div className="flashcard-face flashcard-back" style={{ textAlign: 'center' }}>
          <div className="hindi-large">{item.char || item.hindi || item.word}</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 600, marginTop: 8, color: 'var(--text-primary)' }}>{item.roman || item.roman}</div>
          {item.ipa && <div style={{ fontSize: '0.9rem', color: 'var(--accent-blue)' }}>{item.ipa}</div>}
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 4 }}>{item.english || `${item.num}`}</div>
          {item.example && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 8 }}>{item.example}</div>}
          {item.matra && <div style={{ marginTop: 8 }}><span className="badge badge-gold">Matra: {item.matra || '—'}</span></div>}
          <button className="btn btn-sm btn-secondary" style={{ marginTop: 12 }} onClick={(e) => { e.stopPropagation(); speak(item.char || item.word || item.hindi); }}>
            🔊 Listen
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ScriptPage({ addXP, completeLesson }) {
  const [activeUnit, setActiveUnit] = useState('vowels');
  const [quizMode, setQuizMode] = useState(false);
  const [quizQ, setQuizQ] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const getItems = () => {
    if (activeUnit === 'vowels') return vowels;
    if (activeUnit === 'conjuncts') return conjuncts;
    if (activeUnit === 'numbers') return hindiNumbers;
    return consonants.filter(c => c.varga === activeUnit.replace('-varga', ''));
  };

  const items = getItems();

  const startQuiz = () => { setQuizMode(true); setQuizQ(0); setQuizScore(0); setSelected(null); };

  const quizItems = items.length > 0 ? items : vowels;
  const currentQ = quizItems[quizQ % quizItems.length];
  const options = quizItems.sort(() => 0.5 - Math.random()).slice(0, 4);
  if (!options.find(o => (o.roman || o.word) === (currentQ.roman || currentQ.word))) {
    options[0] = currentQ;
  }

  const handleQuizAnswer = (opt) => {
    const correct = (opt.roman || opt.word) === (currentQ.roman || currentQ.word);
    setSelected({ opt, correct });
    if (correct) setQuizScore(s => s + 1);
    setTimeout(() => {
      setSelected(null);
      if (quizQ + 1 >= Math.min(quizItems.length, 10)) {
        const score = Math.round(((correct ? quizScore + 1 : quizScore) / Math.min(quizItems.length, 10)) * 100);
        completeLesson('script', activeUnit, score);
        setQuizMode(false);
      } else {
        setQuizQ(q => q + 1);
      }
    }, 1200);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🔤 Devanagari Script <span className="hindi">देवनागरी लिपि</span></h1>
        <p className="page-subtitle">Master the letters — the foundation of reading Hindi</p>
      </div>

      {/* Unit Tabs */}
      <div className="tabs" style={{ marginBottom: 24 }}>
        {scriptUnits.map(unit => (
          <button key={unit.id} className={`tab ${activeUnit === unit.id ? 'tab--active' : ''}`} onClick={() => { setActiveUnit(unit.id); setQuizMode(false); }}>
            {unit.icon} {unit.title}
          </button>
        ))}
      </div>

      {!quizMode ? (
        <>
          {/* Flashcard Grid */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{scriptUnits.find(u => u.id === activeUnit)?.title} — {items.length} characters</h2>
            <button className="btn btn-primary btn-sm" onClick={startQuiz}>🎯 Take Quiz</button>
          </div>
          <div className="grid-4 stagger-children">
            {items.map((item, i) => (
              <FlashCard key={i} item={item} type={activeUnit === 'conjuncts' ? 'conjunct' : 'char'} />
            ))}
          </div>
        </>
      ) : (
        /* Quiz Mode */
        <div className="glass-card" style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <span className="badge badge-gold">Question {quizQ + 1}/{Math.min(quizItems.length, 10)}</span>
          </div>
          <div className="progress-bar" style={{ marginBottom: 24, height: 6 }}>
            <div className="progress-bar-fill" style={{ width: `${((quizQ + 1) / Math.min(quizItems.length, 10)) * 100}%` }} />
          </div>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div className="hindi-xl" style={{ fontSize: '5rem' }}>{currentQ.char || currentQ.hindi || currentQ.word}</div>
            <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>What is this character?</p>
          </div>
          <div>
            {options.map((opt, i) => {
              let cls = 'quiz-option';
              if (selected) {
                if ((opt.roman || opt.word) === (currentQ.roman || currentQ.word)) cls += ' quiz-option--correct';
                else if (selected.opt === opt && !selected.correct) cls += ' quiz-option--wrong';
              }
              return (
                <button key={i} className={cls} disabled={!!selected} onClick={() => handleQuizAnswer(opt)}>
                  {opt.roman || opt.word} {opt.english ? `— ${opt.english}` : ''}
                </button>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 16, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Score: {quizScore}/{quizQ + (selected ? 1 : 0)}
          </div>
        </div>
      )}
    </div>
  );
}
