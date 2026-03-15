import { useState } from 'react';
import { conversations } from '../data/conversations';

function speak(text) {
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'hi-IN'; u.rate = 0.8;
    speechSynthesis.speak(u);
  }
}

export default function ConversationPage({ unlockedLevel, addXP }) {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [activeConvo, setActiveConvo] = useState(null);
  const [showRoman, setShowRoman] = useState(true);
  const [rolePlay, setRolePlay] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [userInput, setUserInput] = useState('');

  const convos = conversations[selectedLevel] || [];
  const locked = selectedLevel > unlockedLevel;

  if (activeConvo) {
    const c = convos.find(x => x.id === activeConvo);
    if (!c) return null;

    if (rolePlay) {
      const line = c.dialogue[roleIdx];
      const isUserTurn = line?.speaker === 'B' || line?.speaker === 'You' || line?.speaker === 'Customer';
      return (
        <div className="animate-fade-in">
          <button className="btn btn-secondary btn-sm" onClick={() => { setRolePlay(false); setRoleIdx(0); }} style={{ marginBottom: 16 }}>← Back</button>
          <h2 style={{ marginBottom: 16 }}>🎭 Role Play: {c.title}</h2>
          <div className="glass-card" style={{ maxWidth: 600, margin: '0 auto' }}>
            {c.dialogue.slice(0, roleIdx + 1).map((d, i) => (
              <div key={i} style={{ marginBottom: 12, padding: 12, borderRadius: 12, background: i === roleIdx && isUserTurn ? 'rgba(245,166,35,0.1)' : 'var(--bg-glass)', textAlign: (d.speaker === 'B' || d.speaker === 'You' || d.speaker === 'Customer') ? 'right' : 'left' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 4 }}>{d.speaker}</div>
                <div className="hindi" style={{ fontSize: '1.1rem' }}>{d.hindi}</div>
                {showRoman && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{d.roman}</div>}
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 2 }}>{d.english}</div>
              </div>
            ))}
            {roleIdx < c.dialogue.length - 1 && (
              <button className="btn btn-primary w-full" onClick={() => setRoleIdx(r => r + 1)} style={{ marginTop: 8 }}>Next →</button>
            )}
            {roleIdx >= c.dialogue.length - 1 && (
              <div style={{ textAlign: 'center', marginTop: 16 }}>
                <div style={{ fontSize: '2rem' }}>🎉</div>
                <p style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Conversation Complete!</p>
                <button className="btn btn-primary btn-sm" onClick={() => { addXP(20); setRolePlay(false); setRoleIdx(0); }} style={{ marginTop: 8 }}>+20 XP ✓</button>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="animate-fade-in">
        <button className="btn btn-secondary btn-sm" onClick={() => setActiveConvo(null)} style={{ marginBottom: 16 }}>← Back</button>
        <div className="page-header">
          <h1>{c.icon} {c.title} <span className="hindi">{c.titleHindi}</span></h1>
          <p className="page-subtitle">{c.situation}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          <button className="btn btn-primary btn-sm" onClick={() => { setRolePlay(true); setRoleIdx(0); }}>🎭 Role Play</button>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowRoman(!showRoman)}>{showRoman ? '🔤 Hide' : '🔤 Show'} Romanization</button>
          <button className="btn btn-secondary btn-sm" onClick={() => c.dialogue.forEach(d => speak(d.hindi))}>🔊 Play All</button>
        </div>

        {/* Dialogue */}
        <div className="glass-card" style={{ marginBottom: 24 }}>
          {c.dialogue.map((d, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', color: '#000', flexShrink: 0 }}>
                {d.speaker[0]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>{d.speaker}</div>
                <div className="hindi" style={{ fontSize: '1.1rem', cursor: 'pointer' }} onClick={() => speak(d.hindi)}>{d.hindi} 🔊</div>
                {showRoman && <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>{d.roman}</div>}
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 2 }}>{d.english}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Phrases */}
        {c.phrases && (
          <div className="glass-card" style={{ borderLeft: '3px solid var(--accent-gold)' }}>
            <h3 style={{ marginBottom: 12 }}>📝 Key Phrases</h3>
            {c.phrases.map((p, i) => <div key={i} style={{ padding: '6px 0', fontSize: '0.9rem', borderBottom: '1px solid var(--bg-glass-border)' }}>• {p}</div>)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>💬 Conversation <span className="hindi">बातचीत</span></h1>
        <p className="page-subtitle">Real-world dialogues with role-play practice</p>
      </div>
      <div className="tabs">
        {[1, 2, 3, 4, 5].map(l => (
          <button key={l} className={`tab ${selectedLevel === l ? 'tab--active' : ''}`} style={{ opacity: l > unlockedLevel ? 0.4 : 1 }} onClick={() => { if (l <= unlockedLevel) setSelectedLevel(l); }}>
            {l > unlockedLevel ? '🔒 ' : ''}Level {l}
          </button>
        ))}
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Locked</h3></div>
      ) : (
        <div className="grid-2 stagger-children">
          {convos.map(c => (
            <div key={c.id} className="glass-card glass-card--glow-gold animate-fade-in" onClick={() => setActiveConvo(c.id)} style={{ cursor: 'pointer' }}>
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>{c.icon}</div>
              <div style={{ fontWeight: 600 }}>{c.title}</div>
              <div className="hindi" style={{ fontSize: '0.85rem' }}>{c.titleHindi}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 4 }}>{c.dialogue.length} lines</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
