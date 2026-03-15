export default function CulturePage({ unlockedLevel }) {
  const locked = unlockedLevel < 2;
  const topics = [
    { icon: '🙏', title: 'Greetings & Social Norms', hindi: 'अभिवादन और शिष्टाचार', content: [
      { heading: 'नमस्ते vs. Other Greetings', text: 'नमस्ते (hands folded) is universal. Muslims often say सलाम (salaam). Sikhs say सत श्री अकाल (sat shri akaal). In South India, you might hear प्रणाम (pranaam) for elders.' },
      { heading: 'Respect Through Language', text: 'Hindi has built-in respect: आप (formal you), जी suffix after names (मोहन जी), plural verbs for singular elders (वे आ रहे हैं for one respected person). Using तू with elders is considered very rude.' },
      { heading: 'Meeting & Social Customs', text: 'Touch elders\' feet (पैर छूना/चरण स्पर्श) for blessings. Say "आशीर्वाद" to bless younger people. Guests are honored: "अतिथि देवो भव" (Guest is God). Offer water and chai to all visitors.' },
    ]},
    { icon: '🍛', title: 'Food Culture', hindi: 'खान-पान संस्कृति', content: [
      { heading: 'Regional Cuisines', text: 'North India: रोटी/नान, दाल, पनीर, बिरयानी. South: डोसा, इडली, सांभर. West: ढोकला, पाव भाजी. East: मछली-भात (fish-rice), रसगुल्ला. Street food: चाट, गोल गप्पे/पानी पूरी.' },
      { heading: 'Dining Etiquette', text: 'Traditionally eat with the right hand. Say "बहुत स्वादिष्ट!" (very delicious) to compliment the cook. Refusing food can be considered rude — accept at least a taste.' },
    ]},
    { icon: '🎉', title: 'Festivals', hindi: 'त्योहार', content: [
      { heading: 'Major Festivals', text: 'दीपावली/दिवाली (Festival of Lights), होली (Festival of Colors), दशहरा (Victory of good over evil), ईद (Muslim celebration), बैसाखी (Sikh new year), पोंगल (Tamil harvest). Each has unique greetings.' },
      { heading: 'Festival Vocabulary', text: 'शुभकामनाएँ (best wishes), बधाई (congratulations), मुबारक (blessed/congratulations), पटाखे (firecrackers), रंगोली (floor art), मिठाई (sweets), पूजा (worship).' },
    ]},
    { icon: '🎬', title: 'Bollywood & Entertainment', hindi: 'बॉलीवुड', content: [
      { heading: 'Bollywood\'s Influence on Hindi', text: 'Bollywood has standardized "Hindustani" — a mix of Hindi and Urdu. Many Hindi speakers learn vocabulary from films. Famous dialogues become everyday phrases: "कुछ कुछ होता है" (something happens), "बड़े बड़े देशों में..." (in big countries...)' },
    ]},
    { icon: '👨‍👩‍👧‍👦', title: 'Family System', hindi: 'पारिवारिक व्यवस्था', content: [
      { heading: 'Specific Relationship Terms', text: 'Hindi has UNIQUE words for each family relation: चाचा (father\'s younger brother), ताऊ (father\'s elder brother), मामा (mother\'s brother), मौसी (mother\'s sister), फूफा (father\'s sister\'s husband). English just says "uncle" for all!' },
      { heading: 'Joint Family System', text: 'संयुक्त परिवार (joint family) is traditional — multiple generations live together. The elder/patriarch is called बड़े (bade). Decisions are often communal.' },
    ]},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🎭 Culture & Context <span className="hindi">संस्कृति और संदर्भ</span></h1>
        <p className="page-subtitle">Understand the culture behind the language</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 2</h3></div>
      ) : (
        topics.map((topic, ti) => (
          <div key={ti} style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12 }}>{topic.icon} {topic.title} <span className="hindi" style={{ fontSize: '0.9rem', fontWeight: 400 }}>{topic.hindi}</span></h2>
            {topic.content.map((c, ci) => (
              <div key={ci} className="glass-card" style={{ marginBottom: 12 }}>
                <h3 style={{ fontSize: '0.95rem', color: 'var(--accent-gold)', marginBottom: 8 }}>{c.heading}</h3>
                <p style={{ lineHeight: 1.7, fontSize: '0.9rem' }}>{c.text}</p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
