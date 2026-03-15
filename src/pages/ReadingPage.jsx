export default function ReadingPage({ unlockedLevel }) {
  const locked = unlockedLevel < 2;
  const readings = [
    { level: 2, title: 'Simple Sentences', hindi: 'सरल वाक्य', icon: '📝', items: [
      { hindi: 'मेरा नाम राज है। मैं चेन्नई से हूँ। मैं हिंदी सीख रहा हूँ।', english: 'My name is Raj. I am from Chennai. I am learning Hindi.', words: { 'मेरा': 'my', 'नाम': 'name', 'से': 'from', 'सीख': 'learning' } },
      { hindi: 'आज मौसम बहुत अच्छा है। धूप निकली है और हवा चल रही है। बच्चे बाहर खेल रहे हैं।', english: 'Today the weather is very nice. The sun is out and wind is blowing. Children are playing outside.', words: { 'मौसम': 'weather', 'धूप': 'sunshine', 'हवा': 'wind', 'खेल': 'playing' } },
    ]},
    { level: 3, title: 'Short Stories', hindi: 'छोटी कहानियाँ', icon: '📖', items: [
      { hindi: 'एक बार एक चिड़िया थी। वह रोज़ सुबह गाती थी। सब लोग उसका गाना सुनकर ख़ुश होते थे। एक दिन एक शिकारी आया। चिड़िया ने उसे देखा और उड़ गई। शिकारी ख़ाली हाथ लौट गया।', english: 'Once there was a bird. She sang every morning. Everyone was happy hearing her song. One day a hunter came. The bird saw him and flew away. The hunter returned empty-handed.', words: { 'चिड़िया': 'bird', 'शिकारी': 'hunter', 'उड़ गई': 'flew away', 'ख़ाली हाथ': 'empty-handed' } },
    ]},
    { level: 4, title: 'News-Style Text', hindi: 'समाचार शैली', icon: '📰', items: [
      { hindi: 'प्रधानमंत्री ने आज नई शिक्षा नीति की घोषणा की। इस नीति के अनुसार, सभी विद्यालयों में मातृभाषा में शिक्षा दी जाएगी। शिक्षा मंत्री ने कहा कि यह नीति देश के विकास के लिए महत्वपूर्ण है।', english: 'The Prime Minister announced a new education policy today. According to this policy, education will be given in the mother tongue in all schools. The Education Minister said that this policy is important for the development of the country.', words: { 'शिक्षा नीति': 'education policy', 'घोषणा': 'announcement', 'मातृभाषा': 'mother tongue', 'विकास': 'development' } },
    ]},
    { level: 5, title: 'Literature — Premchand', hindi: 'साहित्य — प्रेमचंद', icon: '📜', items: [
      { hindi: '"ईदगाह" से: हामिद ने सोचा कि दादी के पास चिमटा नहीं है। रोटी पकाते समय उनकी उँगलियाँ जल जाती हैं। अगर वह चिमटा ले जाए तो दादी कितनी ख़ुश होंगी!', english: 'From "Idgah": Hamid thought that grandmother doesn\'t have tongs. While making rotis her fingers get burnt. If he takes tongs, how happy grandmother will be!', words: { 'चिमटा': 'tongs', 'रोटी पकाना': 'to cook roti', 'उँगलियाँ': 'fingers', 'जल जाना': 'to burn' } },
    ]},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>📖 Reading <span className="hindi">पठन</span></h1>
        <p className="page-subtitle">Read Hindi texts with word-by-word translations</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 2</h3></div>
      ) : (
        readings.filter(r => r.level <= unlockedLevel).map(section => (
          <div key={section.level} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12 }}>{section.icon} {section.title} <span className="hindi" style={{ fontSize: '0.9rem' }}>{section.hindi}</span></h2>
            {section.items.map((item, i) => (
              <div key={i} className="glass-card" style={{ marginBottom: 16 }}>
                <div className="hindi" style={{ fontSize: '1.15rem', lineHeight: 1.8, marginBottom: 12 }}>
                  {item.hindi.split(' ').map((w, wi) => (
                    <span key={wi} style={{ cursor: item.words[w] ? 'help' : 'default', borderBottom: item.words[w] ? '2px dotted var(--accent-gold)' : 'none', position: 'relative' }} title={item.words[w] || ''}>
                      {w}{' '}
                    </span>
                  ))}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', borderTop: '1px solid var(--bg-glass-border)', paddingTop: 12 }}>{item.english}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                  {Object.entries(item.words).map(([h, e]) => <span key={h} className="badge badge-gold">{h} = {e}</span>)}
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
