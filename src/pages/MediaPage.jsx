export default function MediaPage({ unlockedLevel }) {
  const locked = unlockedLevel < 3;
  const sections = [
    { icon: '🎬', title: 'Bollywood Essentials', hindi: 'बॉलीवुड', items: [
      { name: 'Iconic Dialogues to Know', content: [
        { text: 'कभी कभी जीतने के लिए कुछ हारना पड़ता है।', roman: 'Kabhi kabhi jeetne ke liye kuchh haarna padta hai.', meaning: 'Sometimes to win, you have to lose something.', source: 'Shah Rukh Khan' },
        { text: 'रिश्ते में तो हम तुम्हारे बाप लगते हैं।', roman: 'Rishte mein to hum tumhaare baap lagte hain.', meaning: 'In terms of relations, I am like your father.', source: 'Gangs of Wasseypur' },
        { text: 'ज़िन्दगी जीने के दो ही तरीक़े होते हैं — एक जो हो रहा है होने दो, या फिर ज़िम्मेदारी उठाओ उसे बदलने की।', roman: 'Zindagi jeene ke do hi tareeqe hote hain...', meaning: 'There are only two ways to live — let things happen, or take responsibility to change.', source: '3 Idiots' },
      ]},
      { name: 'Must-Watch Hindi Films for Learners', content: [
        { text: 'Lagaan (2001)', meaning: 'Great for village Hindi and cricket terminology.' },
        { text: '3 Idiots (2009)', meaning: 'Modern conversational Hindi, education theme.' },
        { text: 'Piku (2015)', meaning: 'Everyday family conversations, Bengali-Hindi mix.' },
        { text: 'Dangal (2016)', meaning: 'Haryanvi influence, rural Hindi.' },
        { text: 'Dil Chahta Hai (2001)', meaning: 'Urban, youth Hindi.' },
      ]},
    ]},
    { icon: '📻', title: 'Hindi Music', hindi: 'हिंदी संगीत', items: [
      { name: 'Song Types', content: [
        { text: 'ग़ज़ल (Ghazal)', meaning: 'Urdu-Hindi poetry set to music. Lyrical and emotional.' },
        { text: 'भजन (Bhajan)', meaning: 'Devotional songs. Great for Sanskrit-origin vocabulary.' },
        { text: 'क़व्वाली (Qawwali)', meaning: 'Sufi devotional music, Urdu-heavy.' },
        { text: 'फ़िल्मी गाने (Filmi Songs)', meaning: 'Bollywood songs — most popular Hindi music worldwide.' },
      ]},
    ]},
    { icon: '📺', title: 'Hindi TV & Web', hindi: 'टीवी और वेब', items: [
      { name: 'Recommended for Learners', content: [
        { text: 'Panchayat (Amazon)', meaning: 'Simple village Hindi, great for beginners.' },
        { text: 'Kota Factory (Netflix)', meaning: 'Student Hindi, modern conversations.' },
        { text: 'TVF Pitchers', meaning: 'Startup culture, urban Hindi.' },
        { text: 'News Channels: NDTV India, Aaj Tak', meaning: 'Formal Hindi practice.' },
      ]},
    ]},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📺 Media <span className="hindi">मीडिया</span></h1>
        <p className="page-subtitle">Learn Hindi through Bollywood, music, and TV</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 3</h3></div>
      ) : (
        sections.map((s, si) => (
          <div key={si} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>{s.icon} {s.title} <span className="hindi" style={{ fontSize: '0.9rem' }}>{s.hindi}</span></h2>
            {s.items.map((item, ii) => (
              <div key={ii} className="glass-card" style={{ marginBottom: 12 }}>
                <h3 style={{ fontSize: '0.95rem', marginBottom: 12 }}>{item.name}</h3>
                {item.content.map((c, ci) => (
                  <div key={ci} style={{ padding: '10px 0', borderBottom: '1px solid var(--bg-glass-border)' }}>
                    <div className="hindi" style={{ fontWeight: 600 }}>{c.text}</div>
                    {c.roman && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{c.roman}</div>}
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 2 }}>{c.meaning}</div>
                    {c.source && <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginTop: 2 }}>— {c.source}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
