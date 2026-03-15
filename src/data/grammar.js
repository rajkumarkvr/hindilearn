// Grammar Lessons Data — Part 1: Levels 1-2

export const grammarLessonsL1 = [
  {
    id: 'sentence-structure', title: 'Sentence Structure: SOV', titleHindi: 'वाक्य रचना', level: 1,
    rule: 'Hindi follows Subject-Object-Verb (SOV) order, unlike English SVO.',
    comparison: {
      english: { label: 'English (SVO)', examples: ['I eat food.', 'She reads books.', 'We drink water.'] },
      hindi: { label: 'Hindi (SOV)', examples: ['मैं खाना खाता हूँ।', 'वह किताबें पढ़ती है।', 'हम पानी पीते हैं।'], romanized: ['main khaana khaata hoon', 'vah kitaabein padhti hai', 'ham paani peete hain'] }
    },
    cultureNote: 'Hindi word order is flexible — SOV is default, but you can rearrange for emphasis.',
    keyPoints: ['Subject comes first', 'Object in the middle', 'Verb ALWAYS at the end', 'Biggest difference from English'],
    exercises: [
      { type: 'reorder', question: 'Arrange: खाता / मैं / हूँ / सेब', answer: 'मैं सेब खाता हूँ', translation: 'I eat an apple' },
      { type: 'mcq', question: 'In Hindi, where does the verb go?', options: ['Beginning', 'Middle', 'End', 'Anywhere'], answer: 2 },
    ]
  },
  {
    id: 'gender', title: 'Gender System (लिंग)', titleHindi: 'लिंग', level: 1,
    rule: 'Every Hindi noun is either masculine or feminine. This affects adjectives and verbs too.',
    comparison: {
      english: { label: 'English', examples: ['The big book (no gender)', 'The big table (no gender)'] },
      hindi: { label: 'Hindi', examples: ['बड़ा लड़का (masculine)', 'बड़ी लड़की (feminine)', 'बड़ी किताब (feminine!)'], romanized: ['bada ladka', 'badi ladki', 'badi kitaab'] }
    },
    cultureNote: 'Most nouns ending in आ are masculine, most ending in ई are feminine.',
    keyPoints: ['All nouns have gender - even objects!', 'Masculine: -आ ending (लड़का)', 'Feminine: -ई/-इ ending (लड़की)', 'Adjectives change: अच्छा→अच्छी'],
    exercises: [
      { type: 'mcq', question: 'किताब (book) is:', options: ['Masculine', 'Feminine'], answer: 1 },
      { type: 'fill', question: 'अच्छ__ लड़की (good girl)', answer: 'ी', hint: 'Feminine ending' },
    ]
  },
  {
    id: 'singular-plural', title: 'Singular & Plural', titleHindi: 'वचन', level: 1,
    rule: 'Masculine -आ→-ए. Feminine -ई→-इयाँ. Other feminine add -एँ.',
    comparison: {
      english: { label: 'English', examples: ['boy → boys (add -s)'] },
      hindi: { label: 'Hindi', examples: ['लड़का → लड़के', 'लड़की → लड़कियाँ', 'किताब → किताबें'], romanized: ['ladka→ladke', 'ladki→ladkiyaan', 'kitaab→kitaabein'] }
    },
    keyPoints: ['M -आ → -ए', 'F -ई → -इयाँ', 'Other F: add -एँ'],
    exercises: [
      { type: 'fill', question: 'कमरा → कमर__ (rooms)', answer: 'े', hint: 'Masculine plural' },
      { type: 'mcq', question: 'Plural of लड़की:', options: ['लड़के', 'लड़कियाँ', 'लड़कीएँ'], answer: 1 },
    ]
  },
  {
    id: 'pronouns', title: 'Pronouns (सर्वनाम)', titleHindi: 'सर्वनाम', level: 1,
    rule: '"You" has THREE forms: तू (intimate), तुम (informal), आप (formal).',
    comparison: {
      english: { label: 'English', examples: ['Only ONE "you"'] },
      hindi: { label: 'Hindi', examples: ['तू (intimate) < तुम (friendly) < आप (respectful)'], romanized: ['tu < tum < aap'] }
    },
    cultureNote: 'Using तू with a stranger is rude. Always start with आप.',
    keyPoints: ['मैं = I', 'तू = you (intimate)', 'तुम = you (friendly)', 'आप = you (respectful)', 'वह = he/she', 'हम = we', 'वे = they'],
    exercises: [
      { type: 'mcq', question: 'With a teacher, use:', options: ['तू', 'तुम', 'आप'], answer: 2 },
    ]
  },
  {
    id: 'hona-verb', title: 'होना (To Be)', titleHindi: 'होना', level: 1,
    rule: 'होना conjugates differently with each pronoun: हूँ/है/हो/हैं.',
    comparison: {
      english: { label: 'English', examples: ['I am, you are, he is'] },
      hindi: { label: 'Hindi', examples: ['मैं हूँ, तू है, तुम हो, आप हैं, वह है, हम हैं'], romanized: ['main hoon, tu hai, tum ho, aap hain, vah hai, ham hain'] }
    },
    keyPoints: ['मैं हूँ', 'तू है', 'तुम हो', 'आप हैं', 'वह है', 'हम हैं', 'वे हैं'],
    exercises: [
      { type: 'fill', question: 'मैं अच्छा __ (I am good)', answer: 'हूँ', hint: 'with मैं' },
      { type: 'mcq', question: 'वह __ (He is):', options: ['हूँ', 'है', 'हो', 'हैं'], answer: 1 },
    ]
  },
  {
    id: 'simple-present', title: 'Simple Present Tense', titleHindi: 'वर्तमान काल', level: 1,
    rule: 'Verb stem + ता/ती/ते + होना. The -ता changes with gender!',
    comparison: {
      english: { label: 'English', examples: ['I eat, She eats'] },
      hindi: { label: 'Hindi', examples: ['मैं खाता हूँ (M)', 'मैं खाती हूँ (F)', 'हम खाते हैं'], romanized: ['main khaata hoon', 'main khaati hoon', 'ham khaate hain'] }
    },
    keyPoints: ['stem + ता (M.sg)', 'stem + ती (F)', 'stem + ते (M.pl)', 'Then add होना form'],
    exercises: [
      { type: 'fill', question: 'मैं पानी पी__ हूँ (male)', answer: 'ता', hint: 'masculine' },
      { type: 'mcq', question: '"हम जाते हैं" means:', options: ['We go', 'We went', 'We will go'], answer: 0 },
    ]
  },
  {
    id: 'postpositions', title: 'Postpositions', titleHindi: 'परसर्ग', level: 1,
    rule: 'Hindi uses POSTpositions (after noun) vs English PREpositions (before noun).',
    comparison: {
      english: { label: 'English', examples: ['IN the house', 'ON the table'] },
      hindi: { label: 'Hindi', examples: ['घर में (house IN)', 'मेज पर (table ON)'], romanized: ['ghar mein', 'mez par'] }
    },
    keyPoints: ['में = in', 'पर = on', 'से = from/by', 'को = to', 'के लिए = for', 'तक = until'],
    exercises: [
      { type: 'fill', question: 'घर __ (in the house)', answer: 'में', hint: 'in' },
    ]
  },
  {
    id: 'question-words', title: 'Question Words', titleHindi: 'प्रश्नवाचक', level: 1,
    rule: 'Hindi question words mostly start with क. Yes/no questions use क्या at the start.',
    comparison: {
      english: { label: 'English', examples: ['What, Who, Where, When, Why, How'] },
      hindi: { label: 'Hindi', examples: ['क्या, कौन, कहाँ, कब, क्यों, कैसे, कितना'], romanized: ['kya, kaun, kahaan, kab, kyon, kaise, kitna'] }
    },
    keyPoints: ['क्या = what/is it?', 'कौन = who', 'कहाँ = where', 'कब = when', 'क्यों = why', 'कैसे = how', 'कितना = how much'],
    exercises: [
      { type: 'mcq', question: '"Where" in Hindi:', options: ['क्या', 'कहाँ', 'कब', 'कौन'], answer: 1 },
    ]
  },
];

export const grammarLessonsL2 = [
  {
    id: 'past-tense', title: 'Past Tense (भूतकाल)', titleHindi: 'भूतकाल', level: 2,
    rule: 'Simple past: stem + आ/ई/ए. Transitive verbs use ने and verb agrees with OBJECT.',
    comparison: {
      english: { label: 'English', examples: ['I ate, She went'] },
      hindi: { label: 'Hindi', examples: ['मैंने खाना खाया', 'वह गई'], romanized: ['mainne khaana khaaya', 'vah gayi'] }
    },
    keyPoints: ['Intransitive: subject agrees (वह गया/गई)', 'Transitive: uses ने (मैंने)', 'With ने: verb agrees with OBJECT', 'If object has को: default masculine singular'],
    exercises: [
      { type: 'fill', question: 'मैंने खाना खा__ (I ate food)', answer: 'या', hint: 'खाना is masculine' },
      { type: 'mcq', question: '"She went" = वह:', options: ['गया', 'गई', 'गए'], answer: 1 },
    ]
  },
  {
    id: 'future-tense', title: 'Future Tense', titleHindi: 'भविष्यकाल', level: 2,
    rule: 'Future = stem + ऊँगा/एगा/एगी/एँगे etc.',
    comparison: {
      english: { label: 'English', examples: ['I will go, She will go'] },
      hindi: { label: 'Hindi', examples: ['मैं जाऊँगा', 'वह जाएगी'], romanized: ['main jaaunga', 'vah jaayegi'] }
    },
    keyPoints: ['मैं -ऊँगा/-ऊँगी', 'तुम -ओगे/-ओगी', 'आप/वह -एँगे/-एँगी/-एगा/-एगी'],
    exercises: [
      { type: 'fill', question: 'मैं कल आ__ (tomorrow, male)', answer: 'ऊँगा', hint: 'मैं + masculine' },
    ]
  },
  {
    id: 'adjectives', title: 'Adjective Inflection', titleHindi: 'विशेषण', level: 2,
    rule: 'Adjectives ending in -आ change: -आ (M.sg), -ई (F), -ए (M.pl/oblique).',
    comparison: {
      english: { label: 'English', examples: ['big boy, big girl (same)'] },
      hindi: { label: 'Hindi', examples: ['बड़ा लड़का, बड़ी लड़की, बड़े लड़के'], romanized: ['bada ladka, badi ladki, bade ladke'] }
    },
    keyPoints: ['-आ→-ई (F)', '-आ→-ए (M.pl)', 'Unchangeable adjectives: लाल, सुन्दर'],
    exercises: [
      { type: 'fill', question: 'छोट__ बच्चे (small children M)', answer: 'े', hint: 'M plural' },
    ]
  },
  {
    id: 'imperatives', title: 'Commands & Requests', titleHindi: 'आज्ञार्थक', level: 2,
    rule: 'Three formality levels: तू→stem, तुम→stem+ओ, आप→stem+इए.',
    comparison: {
      english: { label: 'English', examples: ['Sit! (one form)'] },
      hindi: { label: 'Hindi', examples: ['बैठ! (तू)', 'बैठो (तुम)', 'बैठिए (आप)'], romanized: ['baith', 'baitho', 'baithiye'] }
    },
    keyPoints: ['तू: stem (बैठ)', 'तुम: +ओ (बैठो)', 'आप: +इए (बैठिए)', 'मत = don\'t'],
    exercises: [
      { type: 'mcq', question: 'Polite "please sit" to elder:', options: ['बैठ', 'बैठो', 'बैठिए'], answer: 2 },
    ]
  },
  {
    id: 'negation', title: 'Negation (नकार)', titleHindi: 'नकार', level: 2,
    rule: 'नहीं (not, statements), मत (don\'t, commands), न (softened no).',
    comparison: {
      english: { label: 'English', examples: ['I don\'t go', 'Don\'t go!'] },
      hindi: { label: 'Hindi', examples: ['मैं नहीं जाता', 'मत जाओ!'], romanized: ['main nahin jaata', 'mat jaao!'] }
    },
    keyPoints: ['नहीं = not', 'मत = don\'t (commands)', 'न = no/not (requests)'],
    exercises: [
      { type: 'mcq', question: 'For "Don\'t eat!", use:', options: ['नहीं', 'मत', 'न'], answer: 1 },
    ]
  },
  {
    id: 'possessives', title: 'Possessives', titleHindi: 'संबंधवाचक', level: 2,
    rule: 'Possessives change by GENDER of thing possessed: मेरा/मेरी/मेरे.',
    comparison: {
      english: { label: 'English', examples: ['my book, my pen (same "my")'] },
      hindi: { label: 'Hindi', examples: ['मेरा कमरा, मेरी किताब'], romanized: ['mera kamra, meri kitaab'] }
    },
    keyPoints: ['मेरा/ी/े (my)', 'तुम्हारा/ी/े (your-तुम)', 'आपका/की/के (your-आप)', 'उसका/की/के (his/her)'],
    exercises: [
      { type: 'fill', question: '__ किताब (my book F)', answer: 'मेरी', hint: 'feminine' },
    ]
  },
  {
    id: 'oblique-case', title: 'Oblique Case', titleHindi: 'विभक्ति', level: 2,
    rule: 'Nouns change before postpositions: M -आ→-ए, M.pl -ए→-ओं.',
    comparison: {
      english: { label: 'English', examples: ['the boy, to the boy (no change)'] },
      hindi: { label: 'Hindi', examples: ['लड़का → लड़के को'], romanized: ['ladka → ladke ko'] }
    },
    keyPoints: ['M.sg -आ → -ए', 'M.pl add -ओं', 'F.pl add -ओं', 'Only before postpositions!'],
    exercises: [
      { type: 'fill', question: 'लड़क__ को (to the boy)', answer: 'े', hint: 'oblique' },
    ]
  },
  {
    id: 'adverbs', title: 'Adverbs', titleHindi: 'क्रिया विशेषण', level: 2,
    rule: 'Common adverbs: बहुत (very), अभी (now), हमेशा (always), कभी (sometimes).',
    comparison: {
      english: { label: 'English', examples: ['slowly, quickly, very'] },
      hindi: { label: 'Hindi', examples: ['धीरे-धीरे, जल्दी, बहुत'], romanized: ['dheere-dheere, jaldi, bahut'] }
    },
    keyPoints: ['बहुत = very', 'अभी = now', 'हमेशा = always', 'कभी = sometimes', 'कभी नहीं = never'],
    exercises: [
      { type: 'mcq', question: '"always" in Hindi:', options: ['अभी', 'कभी', 'हमेशा'], answer: 2 },
    ]
  },
];
