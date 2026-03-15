import { useState } from 'react';

function speak(text, rate = 0.8) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'hi-IN'; u.rate = rate;
    speechSynthesis.speak(u);
  }
}

const exercises = [
  { level: 1, items: [
    { text: 'नमस्ते', answer: 'namaste', english: 'Hello' },
    { text: 'मेरा नाम', answer: 'mera naam', english: 'My name' },
    { text: 'आप कैसे हैं', answer: 'aap kaise hain', english: 'How are you' },
    { text: 'धन्यवाद', answer: 'dhanyavaad', english: 'Thank you' },
    { text: 'एक दो तीन', answer: 'ek do teen', english: 'One two three' },
  ]},
  { level: 2, items: [
    { text: 'मैं स्कूल जाता हूँ', answer: 'main school jaata hoon', english: 'I go to school' },
    { text: 'कृपया बैठिए', answer: 'kripaya baithiye', english: 'Please sit down' },
    { text: 'रास्ता बताइए', answer: 'raasta bataiye', english: 'Tell me the way' },
  ]},
  { level: 3, items: [
    { text: 'अगर आप कल आएँ तो अच्छा होगा', answer: 'agar aap kal aayen to achcha hoga', english: 'It would be good if you come tomorrow' },
    { text: 'मैंने किताब पढ़ ली है', answer: 'maine kitaab padh li hai', english: 'I have finished reading the book' },
  ]},
];

export default function ListeningPage({ unlockedLevel, addXP }) {
  const [speed, setSpeed] = useState(0.8);
  const [currentEx, setCurrentEx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);

  const available = exercises.filter(e => e.level <= unlockedLevel);
  const currentLevel = available.find(e => e.level === level);
  const items = currentLevel?.items || [];
  const item = items[currentEx];

  const speeds = [{ label: '0.5x Slow', value: 0.5 }, { label: '0.7x', value: 0.7 }, { label: '1x Normal', value: 1 }, { label: '1.3x Fast', value: 1.3 }];

  const checkAnswer = () => {
    const correct = userAnswer.trim().toLowerCase() === item.answer.toLowerCase();
    setFeedback({ correct, answer: item.answer });
    if (correct) setScore(s => s + 1);
    setTimeout(() => {
      setFeedback(null); setUserAnswer('');
      if (currentEx + 1 >= items.length) {
        addXP(score * 10);
        setCurrentEx(0); setScore(0);
      } else setCurrentEx(c => c + 1);
    }, 2000);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🎧 Listening <span className="hindi">श्रवण</span></h1>
        <p className="page-subtitle">Train your ear — listen and type what you hear</p>
      </div>

      <div className="tabs" style={{ marginBottom: 16 }}>
        {available.map(e => (
          <button key={e.level} className={`tab ${level === e.level ? 'tab--active' : ''}`} onClick={() => { setLevel(e.level); setCurrentEx(0); setScore(0); }}>Level {e.level}</button>
        ))}
      </div>

      {/* Speed Control */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {speeds.map(s => (
          <button key={s.value} className={`btn btn-sm ${speed === s.value ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSpeed(s.value)}>{s.label}</button>
        ))}
      </div>

      {item ? (
        <div className="glass-card" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <div className="badge badge-gold" style={{ marginBottom: 16 }}>Exercise {currentEx + 1}/{items.length}</div>
          <div className="progress-bar" style={{ marginBottom: 24, height: 4 }}>
            <div className="progress-bar-fill" style={{ width: `${((currentEx + 1) / items.length) * 100}%` }} />
          </div>

          <button className="btn btn-primary btn-lg" onClick={() => speak(item.text, speed)} style={{ marginBottom: 24, fontSize: '1.2rem' }}>
            🔊 Play Audio
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => speak(item.text, 0.5)} style={{ marginBottom: 24, marginLeft: 8 }}>🐢 Slow</button>

          <div style={{ marginBottom: 16 }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>Type what you hear (romanized):</p>
            <input value={userAnswer} onChange={e => setUserAnswer(e.target.value)} placeholder="Type here..." style={{ width: '100%', padding: '14px 16px', fontSize: '1.1rem', textAlign: 'center' }} onKeyDown={e => { if (e.key === 'Enter') checkAnswer(); }} />
          </div>

          <button className="btn btn-primary" onClick={checkAnswer} disabled={!userAnswer.trim()}>Check ✓</button>

          {feedback && (
            <div style={{ marginTop: 16, padding: 16, borderRadius: 8, background: feedback.correct ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', color: feedback.correct ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
              {feedback.correct ? '✅ Correct!' : `❌ Answer: ${feedback.answer}`}
              <div className="hindi" style={{ marginTop: 4 }}>{item.text}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.english}</div>
            </div>
          )}

          <div style={{ marginTop: 16, fontSize: '0.85rem', color: 'var(--text-muted)' }}>Score: {score}/{currentEx + (feedback ? 1 : 0)}</div>
        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><p>No exercises at this level yet.</p></div>
      )}
    </div>
  );
}
