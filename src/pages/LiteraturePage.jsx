export default function LiteraturePage({ unlockedLevel }) {
  const locked = unlockedLevel < 5;
  const sections = [
    { icon: '📜', title: 'Hindi Poetry (कविता)', items: [
      { author: 'कबीर (Kabir)', period: '15th century', desc: 'Sufi-Bhakti poet. Simple yet profound couplets (दोहे).', poems: [
        { hindi: 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय,\nजो दिल खोजा आपना, मुझसे बुरा न कोय।', english: 'When I went looking for the wicked, I found none;\nWhen I searched my own heart, I found none worse than me.' },
        { hindi: 'दुख में सुमिरन सब करें, सुख में करे न कोय,\nजो सुख में सुमिरन करे, तो दुख काहे होय।', english: 'Everyone remembers God in sorrow, none in joy;\nIf one remembers God in joy, why would sorrow come?' },
      ]},
      { author: 'तुलसीदास (Tulsidas)', period: '16th century', desc: 'Author of रामचरितमानस (Ramcharitmanas), retelling of Ramayana in Awadhi Hindi.' },
      { author: 'मीराबाई (Mirabai)', period: '16th century', desc: 'Rajasthani princess who wrote devotional poetry to Krishna. Known for beautiful भजन (bhajan).' },
      { author: 'हरिवंश राय बच्चन (Harivansh Rai Bachchan)', period: '20th century', desc: 'Father of Amitabh Bachchan. Famous for "मधुशाला" (The Tavern).', poems: [
        { hindi: 'मृदु भावों के अंगूरों की आज बना लाया हाला,\nप्रियतम, मेरी भावुक बातों की बनी रहे यह मधुशाला।', english: 'From grapes of tender emotions I\'ve brewed wine today,\nBeloved, may this tavern of my heartfelt words remain.' },
      ]},
    ]},
    { icon: '📖', title: 'Hindi Prose (गद्य)', items: [
      { author: 'प्रेमचंद (Premchand)', period: '1880-1936', desc: 'The "Shakespeare of Hindi literature". Famous stories: गोदान (Godan), ईदगाह, कफ़न, बड़े घर की बेटी.' },
      { author: 'हज़ारी प्रसाद द्विवेदी', period: '20th century', desc: 'Essayist and novelist. Famous for बाणभट्ट की आत्मकथा.' },
      { author: 'फणीश्वर नाथ रेणु', period: '20th century', desc: 'Regional novelist. मैला आँचल (Dirty Veil) captures village life.' },
    ]},
    { icon: '💡', title: 'Literary Terms', items: [
      { term: 'कविता (kavita)', meaning: 'Poetry' },
      { term: 'कहानी (kahaani)', meaning: 'Short story' },
      { term: 'उपन्यास (upanyaas)', meaning: 'Novel' },
      { term: 'नाटक (naatak)', meaning: 'Drama/Play' },
      { term: 'दोहा (doha)', meaning: 'Couplet (Kabir style)' },
      { term: 'छंद (chhand)', meaning: 'Verse/Meter' },
      { term: 'अलंकार (alankaar)', meaning: 'Figure of speech' },
      { term: 'रस (ras)', meaning: 'Aesthetic flavor/emotion' },
    ]},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📜 Literature <span className="hindi">साहित्य</span></h1>
        <p className="page-subtitle">Explore Hindi's rich literary heritage</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 5</h3></div>
      ) : (
        sections.map((s, si) => (
          <div key={si} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>{s.icon} {s.title}</h2>
            {s.items.map((item, ii) => (
              <div key={ii} className="glass-card" style={{ marginBottom: 12 }}>
                {item.author && <h3 className="hindi" style={{ fontSize: '1.05rem', marginBottom: 4 }}>{item.author}</h3>}
                {item.period && <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginBottom: 4 }}>{item.period}</div>}
                {item.desc && <p style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 12 }}>{item.desc}</p>}
                {item.poems && item.poems.map((p, pi) => (
                  <div key={pi} style={{ background: 'var(--bg-glass)', padding: 16, borderRadius: 8, marginBottom: 8, borderLeft: '3px solid var(--accent-gold)' }}>
                    <div className="hindi" style={{ whiteSpace: 'pre-line', lineHeight: 1.8, fontSize: '1.05rem' }}>{p.hindi}</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 8, fontSize: '0.85rem', fontStyle: 'italic' }}>{p.english}</div>
                  </div>
                ))}
                {item.term && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="hindi" style={{ fontWeight: 600 }}>{item.term}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.meaning}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
