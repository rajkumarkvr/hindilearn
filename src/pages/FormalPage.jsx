export default function FormalPage({ unlockedLevel }) {
  const locked = unlockedLevel < 4;
  const sections = [
    { title: 'News Hindi', hindi: 'समाचार हिंदी', icon: '📰', items: [
      { topic: 'Common News Phrases', pairs: [
        { formal: 'बताया गया कि', meaning: 'It was reported that' },
        { formal: 'सूत्रों के अनुसार', meaning: 'According to sources' },
        { formal: 'घोषणा की गई', meaning: 'It was announced' },
        { formal: 'निर्णय लिया गया', meaning: 'A decision was taken' },
        { formal: 'प्रभाव में आएगा', meaning: 'Will come into effect' },
        { formal: 'जारी किया गया', meaning: 'Was issued/released' },
        { formal: 'ज़ोरदार विरोध', meaning: 'Strong opposition' },
        { formal: 'मांग उठाई गई', meaning: 'A demand was raised' },
      ]},
      { topic: 'Government Vocabulary', pairs: [
        { formal: 'प्रधानमंत्री', meaning: 'Prime Minister' },
        { formal: 'लोकसभा', meaning: 'House of People (Lower House)' },
        { formal: 'राज्यसभा', meaning: 'Council of States (Upper House)' },
        { formal: 'विधेयक', meaning: 'Bill (legislative)' },
        { formal: 'संविधान', meaning: 'Constitution' },
        { formal: 'न्यायालय', meaning: 'Court' },
        { formal: 'सर्वोच्च न्यायालय', meaning: 'Supreme Court' },
      ]},
    ]},
    { title: 'Official Letters', hindi: 'औपचारिक पत्र', icon: '✉️', items: [
      { topic: 'Letter Format', pairs: [
        { formal: 'सेवा में,', meaning: 'To (formal addressing)' },
        { formal: 'विषय:', meaning: 'Subject:' },
        { formal: 'महोदय/महोदया,', meaning: 'Sir/Madam,' },
        { formal: 'आपसे निवेदन है कि', meaning: 'I request you that' },
        { formal: 'कृपया ध्यान दें', meaning: 'Please pay attention' },
        { formal: 'सधन्यवाद', meaning: 'With thanks' },
        { formal: 'भवदीय/भवदीया', meaning: 'Yours faithfully (M/F)' },
      ]},
    ]},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🏛️ Formal Hindi <span className="hindi">औपचारिक हिंदी</span></h1>
        <p className="page-subtitle">News, official documents, and formal register</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 4</h3></div>
      ) : (
        sections.map((s, si) => (
          <div key={si} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>{s.icon} {s.title} <span className="hindi" style={{ fontSize: '0.9rem' }}>{s.hindi}</span></h2>
            {s.items.map((item, ii) => (
              <div key={ii} className="glass-card" style={{ marginBottom: 12 }}>
                <h3 style={{ fontSize: '1rem', marginBottom: 12 }}>{item.topic}</h3>
                <div style={{ display: 'grid', gap: 8 }}>
                  {item.pairs.map((p, pi) => (
                    <div key={pi} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--bg-glass-border)' }}>
                      <span className="hindi" style={{ fontWeight: 600 }}>{p.formal}</span>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{p.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
