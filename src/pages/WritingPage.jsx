import { useState } from 'react';

const prompts = [
  { level: 2, title: 'Basic Writing', items: [
    { prompt: 'Introduce yourself in Hindi (3-4 sentences)', example: 'नमस्ते! मेरा नाम ___ है। मैं ___ से हूँ। मैं ___ हूँ। मुझे हिंदी सीखना पसंद है।', hints: ['Start with नमस्ते', 'Use मेरा नाम...है', 'Use मैं...से हूँ'] },
    { prompt: 'Describe your family (3-4 sentences)', example: 'मेरे परिवार में पाँच लोग हैं। मेरे पिता जी ___ हैं। मेरी माँ ___ हैं। मेरा एक भाई है।', hints: ['Use मेरे/मेरी for possessives', 'Remember gender agreement'] },
    { prompt: 'Write about what you do daily', example: 'मैं सुबह जल्दी उठता हूँ। मैं नाश्ता करता हूँ। फिर मैं काम पर जाता हूँ। शाम को हिंदी पढ़ता हूँ।', hints: ['Use present tense: verb + ता/ती हूँ', ''] },
  ]},
  { level: 3, title: 'Story Writing', items: [
    { prompt: 'Write a short story about your favorite vacation (5+ sentences)', example: 'पिछले साल मैं गोवा गया/गई। वहाँ बहुत सुन्दर समुद्र तट थे। हमने...', hints: ['Use past tense', 'Describe what you saw and did'] },
  ]},
  { level: 4, title: 'Essay & Opinion', items: [
    { prompt: 'Write your opinion on "Technology and Education" (paragraph)', example: 'मेरे विचार में, तकनीक ने शिक्षा को बहुत बदल दिया है...', hints: ['Use मेरे विचार में, क्योंकि, इसलिए', 'Give examples'] },
  ]},
];

export default function WritingPage({ unlockedLevel, addXP }) {
  const [text, setText] = useState('');
  const [activePrompt, setActivePrompt] = useState(null);
  const [showExample, setShowExample] = useState(false);

  const available = prompts.filter(p => p.level <= unlockedLevel);
  const locked = unlockedLevel < 2;

  if (activePrompt) {
    return (
      <div className="animate-fade-in">
        <button className="btn btn-secondary btn-sm" onClick={() => { setActivePrompt(null); setText(''); setShowExample(false); }} style={{ marginBottom: 16 }}>← Back</button>
        <div className="glass-card" style={{ marginBottom: 16, borderLeft: '3px solid var(--accent-gold)' }}>
          <h3 style={{ marginBottom: 8 }}>✍️ Prompt</h3>
          <p style={{ fontSize: '1.05rem' }}>{activePrompt.prompt}</p>
          {activePrompt.hints && (
            <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {activePrompt.hints.filter(Boolean).map((h, i) => <span key={i} className="badge badge-gold">💡 {h}</span>)}
            </div>
          )}
        </div>

        <div className="glass-card" style={{ marginBottom: 16 }}>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Type your Hindi here... (Devanagari or Romanized)" rows={8} style={{ width: '100%', background: 'transparent', border: '1px solid var(--bg-glass-border)', borderRadius: 8, padding: 16, fontSize: '1.1rem', color: 'var(--text-primary)', resize: 'vertical', fontFamily: "'Noto Sans Devanagari', sans-serif" }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>{text.split(/\s+/).filter(Boolean).length} words</span>
            <span>{text.split('।').filter(Boolean).length} sentences</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowExample(!showExample)}>{showExample ? '👁️ Hide' : '👁️ Show'} Example</button>
          <button className="btn btn-primary btn-sm" onClick={() => { addXP(25); setActivePrompt(null); setText(''); }}>✅ Submit (+25 XP)</button>
        </div>

        {showExample && (
          <div className="glass-card" style={{ marginTop: 16, borderLeft: '3px solid var(--accent-emerald)', background: 'rgba(16,185,129,0.05)' }}>
            <h4 style={{ color: 'var(--accent-emerald)', marginBottom: 4 }}>Example:</h4>
            <p className="hindi" style={{ lineHeight: 1.8 }}>{activePrompt.example}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>✍️ Writing <span className="hindi">लेखन</span></h1>
        <p className="page-subtitle">Practice writing Hindi with guided prompts</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 2</h3></div>
      ) : (
        available.map(section => (
          <div key={section.level} style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Level {section.level}: {section.title}</h2>
            <div className="grid-2 stagger-children">
              {section.items.map((item, i) => (
                <div key={i} className="glass-card glass-card--glow-gold animate-fade-in" onClick={() => setActivePrompt(item)} style={{ cursor: 'pointer' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>✍️</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.prompt}</div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
