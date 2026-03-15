import { useState } from 'react';

const idioms = [
  { hindi: 'नाक में दम करना', roman: 'naak mein dam karna', literal: 'To fill breath in the nose', meaning: 'To annoy/bother someone terribly', example: 'बच्चों ने माँ की नाक में दम कर दिया।', exampleEn: 'The children drove their mother crazy.' },
  { hindi: 'दाल में कुछ काला', roman: 'daal mein kuchh kaala', literal: 'Something black in the lentils', meaning: 'Something suspicious / fishy', example: 'इस सौदे में दाल में कुछ काला है।', exampleEn: 'There is something fishy in this deal.' },
  { hindi: 'अंगूठा दिखाना', roman: 'angootha dikhaana', literal: 'To show the thumb', meaning: 'To refuse/deny', example: 'जब मैंने पैसे माँगे तो उसने अंगूठा दिखा दिया।', exampleEn: 'When I asked for money, he flatly refused.' },
  { hindi: 'आँखों का तारा', roman: 'aankhon ka taara', literal: 'Star of the eyes', meaning: 'Beloved person, apple of one\'s eye', example: 'बेटा उनकी आँखों का तारा है।', exampleEn: 'The son is the apple of their eye.' },
  { hindi: 'नौ दो ग्यारह होना', roman: 'nau do gyaarah hona', literal: '9+2=11 (to become 11)', meaning: 'To run away/flee', example: 'पुलिस को देखकर चोर नौ दो ग्यारह हो गए।', exampleEn: 'Seeing the police, the thieves ran away.' },
  { hindi: 'घर की मुर्गी दाल बराबर', roman: 'ghar ki murgi daal baraabar', literal: 'Home\'s chicken equals lentils', meaning: 'Family talent is undervalued', example: 'वे बाहर के लोगों की तारीफ़ करते हैं — घर की मुर्गी दाल बराबर।', exampleEn: 'They praise outsiders — what you have at home is taken for granted.' },
  { hindi: 'बंदर क्या जाने अदरक का स्वाद', roman: 'bandar kya jaane adrak ka svaad', literal: 'What does a monkey know of ginger\'s taste?', meaning: 'An ignorant person can\'t appreciate fine things', example: 'उसे संगीत की समझ नहीं — बंदर क्या जाने अदरक का स्वाद।', exampleEn: 'He doesn\'t understand music — pearls before swine.' },
  { hindi: 'लोहा गर्म है, मार दो हथौड़ा', roman: 'loha garm hai, maar do hathoda', literal: 'Iron is hot, strike the hammer', meaning: 'Strike while the iron is hot', example: 'मौक़ा है, लोहा गर्म है — मार दो हथौड़ा!', exampleEn: 'It\'s the opportunity — strike while the iron is hot!' },
  { hindi: 'अकल बड़ी या भैंस', roman: 'akal badi ya bhains', literal: 'Wisdom is bigger or the buffalo?', meaning: 'Brain beats brawn', example: 'ताक़त से नहीं, बुद्धि से काम लो — अकल बड़ी या भैंस!', exampleEn: 'Use your brain, not strength — brain beats brawn!' },
  { hindi: 'जैसा देश वैसा भेश', roman: 'jaisa desh vaisa bhesh', literal: 'As the country, so the dress', meaning: 'When in Rome, do as the Romans do', example: 'भारत में भारतीय खाना खाओ — जैसा देश वैसा भेश।', exampleEn: 'Eat Indian food in India — when in Rome...' },
];

export default function IdiomsPage({ unlockedLevel, addXP }) {
  const [revealed, setRevealed] = useState({});
  const locked = unlockedLevel < 3;

  const toggle = (i) => setRevealed(p => ({ ...p, [i]: !p[i] }));

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>🗣️ Idioms & Proverbs <span className="hindi">मुहावरे और कहावतें</span></h1>
        <p className="page-subtitle">Master Hindi's colorful expressions</p>
      </div>
      {locked ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: 40 }}><div style={{ fontSize: '3rem' }}>🔒</div><h3>Unlock at Level 3</h3></div>
      ) : (
        <div className="stagger-children">
          {idioms.map((idiom, i) => (
            <div key={i} className="glass-card animate-fade-in" style={{ cursor: 'pointer', marginBottom: 12 }} onClick={() => toggle(i)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div className="hindi" style={{ fontSize: '1.15rem', fontWeight: 600 }}>{idiom.hindi}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{idiom.roman}</div>
                </div>
                <span style={{ fontSize: '1.2rem' }}>{revealed[i] ? '▼' : '▶'}</span>
              </div>
              {revealed[i] && (
                <div className="animate-fade-in" style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--bg-glass-border)' }}>
                  <div style={{ marginBottom: 8 }}>
                    <span className="badge badge-gold">Literal</span> {idiom.literal}
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <span className="badge badge-emerald">Meaning</span> <strong>{idiom.meaning}</strong>
                  </div>
                  <div className="hindi" style={{ background: 'var(--bg-glass)', padding: 12, borderRadius: 8, marginBottom: 4 }}>
                    {idiom.example}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{idiom.exampleEn}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
