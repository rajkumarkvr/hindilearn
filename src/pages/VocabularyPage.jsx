import { useState, useMemo } from 'react';
import { vocabularyCategories } from '../data/vocabulary';

function speak(text) {
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'hi-IN'; u.rate = 0.8;
    speechSynthesis.speak(u);
  }
}

export default function VocabularyPage({ unlockedLevel, reviewSRSCard, addXP, progress }) {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [activeCategory, setActiveCategory] = useState(null);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [quizQ, setQuizQ] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [anticipation, setAnticipation] = useState(false);

  const categories = vocabularyCategories[selectedLevel] || [];
  const locked = selectedLevel > unlockedLevel;

  const allWords = useMemo(() => {
    if (!activeCategory) return [];
    const cat = categories.find(c => c.id === activeCategory);
    return cat ? cat.words : [];
  }, [activeCategory, categories]);

  const handleSRSRating = (quality) => {
    const word = allWords[cardIdx];
    if (word) {
      reviewSRSCard(`vocab_${word.hindi}`, quality);
      if (quality >= 3) addXP(5);
    }
    setFlipped(false);
    if (cardIdx + 1 < allWords.length) setCardIdx(cardIdx + 1);
    else { setActiveCategory(null); setCardIdx(0); }
  };

  const startQuiz = () => {
    setQuizMode(true); setQuizQ(0); setQuizScore(0); setSelected(null);
  };

  const quizAnswer = (opt) => {
    const correct = opt.english === allWords[quizQ % allWords.length].english;
    setSelected({ opt, correct });
    if (correct) setQuizScore(s => s + 1);
    setTimeout(() => {
      setSelected(null);
      if (quizQ + 1 >= Math.min(allWords.length, 10)) {
        addXP((correct ? quizScore + 1 : quizScore) * 5);
        setQuizMode(false);
      } else setQuizQ(q => q + 1);
    }, 1200);
  };

  // Anticipation mode (Pimsleur-style)
  const startAnticipation = () => { setAnticipation(true); setCardIdx(0); setFlipped(false); };

  if (activeCategory) {
    const word = allWords[cardIdx];
    if (!word) return <p>No words found.</p>;

    if (anticipation) {
      return (
        <div className="animate-fade-in">
          <button className="btn btn-secondary btn-sm" onClick={() => { setAnticipation(false); setCardIdx(0); }} style={{ marginBottom: 16 }}>← Back</button>
          <div className="glass-card" style={{ maxWidth: 500, margin: '0 auto', textAlign: 'center', padding: 40 }}>
            <span className="badge badge-gold" style={{ marginBottom: 16 }}>Anticipation Mode (Pimsleur)</span>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 24 }}>See the English → recall Hindi BEFORE revealing!</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: 24 }}>{word.english}</div>
            {!flipped ? (
              <button className="btn btn-primary btn-lg" onClick={() => setFlipped(true)}>🤔 Reveal Hindi</button>
            ) : (
              <div className="animate-scale-in">
                <div className="hindi-xl" style={{ marginBottom: 8 }}>{word.hindi}</div>
                <div style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{word.roman}</div>
                <button className="btn btn-sm btn-secondary" onClick={() => speak(word.hindi)} style={{ marginBottom: 16 }}>🔊 Listen</button>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button className="btn btn-sm" style={{ background: 'rgba(244,63,94,0.15)', color: 'var(--accent-rose)' }} onClick={() => { setFlipped(false); setCardIdx(c => c + 1 < allWords.length ? c + 1 : 0); }}>😐 Again</button>
                  <button className="btn btn-sm" style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-emerald)' }} onClick={() => { handleSRSRating(4); setFlipped(false); }}>✅ Got it</button>
                </div>
              </div>
            )}
            <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{cardIdx + 1} / {allWords.length}</div>
          </div>
        </div>
      );
    }

    if (quizMode) {
      const q = allWords[quizQ % allWords.length];
      const opts = [...allWords].sort(() => 0.5 - Math.random()).slice(0, 4);
      if (!opts.find(o => o.english === q.english)) opts[0] = q;
      return (
        <div className="animate-fade-in">
          <button className="btn btn-secondary btn-sm" onClick={() => setQuizMode(false)} style={{ marginBottom: 16 }}>← Back</button>
          <div className="glass-card" style={{ maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
            <div className="badge badge-gold" style={{ marginBottom: 12 }}>Quiz {quizQ + 1}/{Math.min(allWords.length, 10)}</div>
            <div className="hindi-xl" style={{ marginBottom: 24 }}>{q.hindi}</div>
            <div style={{ textAlign: 'left' }}>
              {opts.map((o, i) => {
                let cls = 'quiz-option';
                if (selected) {
                  if (o.english === q.english) cls += ' quiz-option--correct';
                  else if (selected.opt === o && !selected.correct) cls += ' quiz-option--wrong';
                }
                return <button key={i} className={cls} disabled={!!selected} onClick={() => quizAnswer(o)}>{o.english}</button>;
              })}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="animate-fade-in">
        <button className="btn btn-secondary btn-sm" onClick={() => { setActiveCategory(null); setCardIdx(0); }} style={{ marginBottom: 16 }}>← Back</button>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <button className="btn btn-primary btn-sm" onClick={startAnticipation}>🧠 Anticipation Mode</button>
          <button className="btn btn-secondary btn-sm" onClick={startQuiz}>🎯 Quiz</button>
        </div>

        {/* Flashcard */}
        <div className="flashcard-container" onClick={() => setFlipped(!flipped)} style={{ maxWidth: 400, margin: '0 auto', marginBottom: 16 }}>
          <div className={`flashcard ${flipped ? 'flashcard--flipped' : ''}`}>
            <div className="flashcard-face" style={{ textAlign: 'center' }}>
              <div className="hindi-xl">{word.hindi}</div>
              <div style={{ color: 'var(--text-muted)', marginTop: 8, fontSize: '0.85rem' }}>Tap to flip</div>
            </div>
            <div className="flashcard-face flashcard-back" style={{ textAlign: 'center' }}>
              <div className="hindi-large">{word.hindi}</div>
              <div style={{ fontSize: '1.2rem', marginTop: 4 }}>{word.roman}</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--accent-gold)', marginTop: 8 }}>{word.english}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 8 }} className="hindi">{word.example}</div>
              <button className="btn btn-sm btn-secondary" style={{ marginTop: 12 }} onClick={(e) => { e.stopPropagation(); speak(word.hindi); }}>🔊</button>
            </div>
          </div>
        </div>

        {/* SRS Buttons */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
          <button className="btn btn-sm" style={{ background: 'rgba(244,63,94,0.15)', color: 'var(--accent-rose)' }} onClick={() => handleSRSRating(1)}>❌ Forgot</button>
          <button className="btn btn-sm" style={{ background: 'rgba(245,166,35,0.15)', color: 'var(--accent-gold)' }} onClick={() => handleSRSRating(3)}>🤔 Hard</button>
          <button className="btn btn-sm" style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-emerald)' }} onClick={() => handleSRSRating(4)}>✅ Good</button>
          <button className="btn btn-sm" style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--accent-blue)' }} onClick={() => handleSRSRating(5)}>💯 Easy</button>
        </div>

        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{cardIdx + 1} / {allWords.length} words</div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📚 Vocabulary <span className="hindi">शब्दावली</span></h1>
        <p className="page-subtitle">Build your word bank with SM-2 spaced repetition</p>
      </div>

      <div className="tabs">
        {[1, 2, 3, 4, 5].map(l => (
          <button key={l} className={`tab ${selectedLevel === l ? 'tab--active' : ''}`} style={{ opacity: l > unlockedLevel ? 0.4 : 1 }} onClick={() => { if (l <= unlockedLevel) setSelectedLevel(l); }}>
            {l > unlockedLevel ? '🔒 ' : ''}Level {l}
          </button>
        ))}
      </div>

      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: '3rem' }}>🔒</div>
          <h3>Level {selectedLevel} Locked</h3>
        </div>
      ) : (
        <div className="grid-2 stagger-children">
          {categories.map(cat => (
            <div key={cat.id} className="glass-card glass-card--glow-gold animate-fade-in" onClick={() => { setActiveCategory(cat.id); setCardIdx(0); setFlipped(false); }} style={{ cursor: 'pointer' }}>
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>{cat.icon}</div>
              <div style={{ fontWeight: 600 }}>{cat.name}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{cat.words.length} words</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
