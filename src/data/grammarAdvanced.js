// Grammar Lessons Data — Part 2: Levels 3-5

export const grammarLessonsL3 = [
  {
    id: 'compound-verbs', title: 'Compound Verbs', titleHindi: 'संयुक्त क्रियाएँ', level: 3,
    rule: 'Two verbs together: second verb adds nuance. लेना=for self, देना=for others, जाना=suddenness.',
    comparison: {
      english: { label: 'English', examples: ['I ate (simple)'] },
      hindi: { label: 'Hindi', examples: ['मैंने खा लिया (ate up for self)', 'मैंने खा दिया (done with it)'], romanized: ['maine kha liya', 'maine kha diya'] }
    },
    cultureNote: 'Compound verbs are uniquely Hindi — no English equivalent!',
    keyPoints: ['लेना = for self', 'देना = for others', 'जाना = suddenness', 'उठना = sudden blurt'],
    exercises: [{ type: 'mcq', question: '"पढ़ लेना" suggests:', options: ['Read for others', 'Read for yourself', 'Start reading'], answer: 1 }]
  },
  {
    id: 'continuous-tense', title: 'Continuous Tenses', titleHindi: 'अपूर्ण काल', level: 3,
    rule: 'Stem + रहा/रही/रहे + होना form.',
    comparison: {
      english: { label: 'English', examples: ['I am eating', 'I was eating'] },
      hindi: { label: 'Hindi', examples: ['मैं खा रहा हूँ', 'मैं खा रहा था'], romanized: ['main kha raha hoon', 'main kha raha tha'] }
    },
    keyPoints: ['रहा (M.sg)', 'रही (F)', 'रहे (M.pl)', 'Present: +है', 'Past: +था'],
    exercises: [{ type: 'fill', question: 'वह खा रह__ है (She)', answer: 'ी', hint: 'feminine' }]
  },
  {
    id: 'perfect-tense', title: 'Perfect Tenses', titleHindi: 'पूर्ण काल', level: 3,
    rule: 'Stem + चुका/चुकी/चुके + होना. Emphasizes COMPLETE finish.',
    comparison: {
      english: { label: 'English', examples: ['I have eaten', 'I had already eaten'] },
      hindi: { label: 'Hindi', examples: ['मैं खा चुका हूँ', 'मैं खा चुका था'], romanized: ['main kha chuka hoon', 'main kha chuka tha'] }
    },
    keyPoints: ['चुका (M.sg)', 'चुकी (F)', 'चुके (M.pl)', 'Means "already done"'],
    exercises: [{ type: 'fill', question: 'वह जा चुक__ है (She)', answer: 'ी', hint: 'feminine' }]
  },
  {
    id: 'subjunctive', title: 'Subjunctive Mood', titleHindi: 'संभावना', level: 3,
    rule: 'Possibility/desire: stem + ऊँ/ए/ओ/एँ. With अगर…तो (if…then).',
    comparison: {
      english: { label: 'English', examples: ['If I go...', 'I wish...'] },
      hindi: { label: 'Hindi', examples: ['अगर मैं जाऊँ तो...', 'शायद वह आए...'], romanized: ['agar main jaaun to...', 'shaayad vah aaye...'] }
    },
    keyPoints: ['मैं -ऊँ', 'तू -ए', 'तुम -ओ', 'वह/आप -एँ', 'अगर…तो = if…then', 'शायद = maybe'],
    exercises: [{ type: 'mcq', question: '"अगर वह आए" means:', options: ['If he comes', 'He came', 'He will come'], answer: 0 }]
  },
  {
    id: 'passive-voice', title: 'Passive Voice', titleHindi: 'कर्मवाच्य', level: 3,
    rule: 'Object + stem + आ/ई/ए + जाना. Also used for ability/inability.',
    comparison: {
      english: { label: 'English', examples: ['The food was eaten.'] },
      hindi: { label: 'Hindi', examples: ['खाना खाया गया।', 'मुझसे चला नहीं जाता।'], romanized: ['khaana khaaya gaya.', 'mujhse chala nahin jaata.'] }
    },
    keyPoints: ['जाना = passive helper', 'Used for inability: मुझसे नहीं होता', 'More common than in English'],
    exercises: [{ type: 'translate', question: 'The book was read.', answer: 'किताब पढ़ी गई।', romanized: 'kitaab padhi gayi.' }]
  },
  {
    id: 'relative-clauses', title: 'Relative Clauses (जो…वो)', titleHindi: 'संबंधवाचक', level: 3,
    rule: 'Correlative pairs: जो…वो, जहाँ…वहाँ, जब…तब.',
    comparison: {
      english: { label: 'English', examples: ['The boy WHO came...'] },
      hindi: { label: 'Hindi', examples: ['जो लड़का आया वो मेरा दोस्त है।'], romanized: ['jo ladka aaya vo mera dost hai.'] }
    },
    keyPoints: ['जो…वो = who…that', 'जहाँ…वहाँ = where…there', 'जब…तब = when…then'],
    exercises: [{ type: 'mcq', question: 'जो…वो means:', options: ['if…then', 'who…that', 'where…there'], answer: 1 }]
  },
  {
    id: 'conjunctions', title: 'Conjunctions', titleHindi: 'समुच्चयबोधक', level: 3,
    rule: 'और (and), लेकिन (but), क्योंकि (because), इसलिए (therefore).',
    keyPoints: ['और = and', 'लेकिन/पर/मगर = but', 'क्योंकि = because', 'इसलिए = therefore', 'ताकि = so that'],
    comparison: {
      english: { label: 'English', examples: ['and, but, because'] },
      hindi: { label: 'Hindi', examples: ['और, लेकिन, क्योंकि'], romanized: ['aur, lekin, kyonki'] }
    },
    exercises: [{ type: 'fill', question: 'मैं गया __ वह नहीं आया', answer: 'लेकिन', hint: 'but' }]
  },
  {
    id: 'causative-verbs', title: 'Causative Verbs', titleHindi: 'प्रेरणार्थक', level: 3,
    rule: 'करना→कराना→करवाना. Make someone do, get done through someone. UNIQUE to Hindi!',
    comparison: {
      english: { label: 'English', examples: ['I eat → I make eat → I get someone to feed (awkward!)'] },
      hindi: { label: 'Hindi', examples: ['खाना → खिलाना → खिलवाना (one word each!)'], romanized: ['khaana → khilaana → khilvaana'] }
    },
    cultureNote: 'Causative verbs are one of Hindi\'s most elegant features — English has NO equivalent!',
    keyPoints: ['करना→कराना→करवाना', 'पढ़ना→पढ़ाना→पढ़वाना', 'सीखना→सिखाना→सिखवाना'],
    exercises: [{ type: 'mcq', question: '"पढ़ाना" means:', options: ['To read', 'To teach', 'To get taught'], answer: 1 }]
  },
];

export const grammarLessonsL4 = [
  {
    id: 'participles', title: 'Participles', titleHindi: 'कृदंत', level: 4,
    rule: 'Present: stem + ता हुआ. Past: stem + आ हुआ. Used as adjectives.',
    comparison: {
      english: { label: 'English', examples: ['The running boy', 'The broken glass'] },
      hindi: { label: 'Hindi', examples: ['दौड़ता हुआ लड़का', 'टूटा हुआ गिलास'], romanized: ['daudta hua ladka', 'toota hua gilas'] }
    },
    keyPoints: ['Present: stem + ता हुआ', 'Past: stem + आ हुआ', 'Agree with noun gender'],
    exercises: [{ type: 'translate', question: 'A sleeping child', answer: 'सोता हुआ बच्चा', romanized: 'sota hua bachcha' }]
  },
  {
    id: 'infinitive-constructions', title: 'Infinitive Constructions', titleHindi: 'क्रियार्थक', level: 4,
    rule: 'Verb+ना+postposition: -ने के लिए (to/for), -ने से (by/from), -ने पर (upon).',
    comparison: {
      english: { label: 'English', examples: ['In order to eat', 'By reading daily'] },
      hindi: { label: 'Hindi', examples: ['खाने के लिए', 'रोज़ पढ़ने से'], romanized: ['khaane ke liye', 'roz padhne se'] }
    },
    keyPoints: ['-ने के लिए = in order to', '-ने से = by doing', '-ने पर = upon doing', '-ने वाला = doer'],
    exercises: [{ type: 'translate', question: 'In order to learn Hindi', answer: 'हिंदी सीखने के लिए', romanized: 'hindi seekhne ke liye' }]
  },
  {
    id: 'complex-postpositions', title: 'Complex Postpositions', titleHindi: 'जटिल परसर्ग', level: 4,
    rule: 'Compound: के/की + word: के बारे में (about), की वजह से (because of).',
    keyPoints: ['के बारे में = about', 'की वजह से = because of', 'के अलावा = besides', 'के बिना = without', 'के सामने = in front of', 'के पीछे = behind'],
    comparison: {
      english: { label: 'English', examples: ['about, because of, in front of'] },
      hindi: { label: 'Hindi', examples: ['के बारे में, की वजह से, के सामने'], romanized: ['ke baare mein, ki vajah se, ke saamne'] }
    },
    exercises: [{ type: 'mcq', question: '"about" in Hindi:', options: ['के लिए', 'के बारे में', 'के बिना'], answer: 1 }]
  },
  {
    id: 'correlatives', title: 'Correlatives', titleHindi: 'सहसंबंधी', level: 4,
    rule: 'Paired structures: जितना…उतना (as much…that much), जैसा…वैसा (as…so).',
    keyPoints: ['जितना…उतना', 'जैसा…वैसा', 'जैसे-जैसे = gradually as'],
    comparison: {
      english: { label: 'English', examples: ['The more you practice, the better'] },
      hindi: { label: 'Hindi', examples: ['जितना अभ्यास करोगे, उतना अच्छा होगा'], romanized: ['jitna abhyaas karoge, utna achcha hoga'] }
    },
    exercises: [{ type: 'mcq', question: '"जितना…उतना" means:', options: ['if…then', 'as much…that much', 'where…there'], answer: 1 }]
  },
  {
    id: 'reported-speech', title: 'Reported Speech', titleHindi: 'अप्रत्यक्ष कथन', level: 4,
    rule: 'Use कि (that). Unlike English, tense shift is optional.',
    comparison: {
      english: { label: 'English', examples: ['He said he WAS going (tense shift)'] },
      hindi: { label: 'Hindi', examples: ['उसने कहा कि वह जा रहा है (no shift needed)'], romanized: ['usne kaha ki vah ja raha hai'] }
    },
    keyPoints: ['कि (ki) = that', 'Tense shift optional', 'Direct: "मैं जाऊँगा"', 'Indirect: कि वह जाएगा'],
    exercises: [{ type: 'translate', question: 'She said she will come.', answer: 'उसने कहा कि वह आएगी।', romanized: 'usne kaha ki vah aayegi.' }]
  },
  {
    id: 'honorifics', title: 'Honorific System', titleHindi: 'आदरसूचक', level: 4,
    rule: 'Beyond pronouns: plural verbs for respect, जी suffix, special address forms.',
    keyPoints: ['जी after names: मोहन जी', 'Plural verb for 1 person: वे आ रहे हैं', 'भैया/दीदी for elders'],
    comparison: {
      english: { label: 'English', examples: ['Mr. Smith (limited formality)'] },
      hindi: { label: 'Hindi', examples: ['मोहन जी आ रहे हैं (plural verb = respect)'], romanized: ['mohan ji aa rahe hain'] }
    },
    exercises: [{ type: 'mcq', question: 'Respectful: elder is coming:', options: ['वह आ रहा है', 'वे आ रहे हैं'], answer: 1 }]
  },
  {
    id: 'word-derivation', title: 'Word Formation', titleHindi: 'शब्द निर्माण', level: 4,
    rule: 'Patterns: noun→adj→adv. Suffixes: -ता (abstract N), -दार (possessor).',
    keyPoints: ['सच→सच्चा→सचमुच', '-ता suffix: मानवता (humanity)', '-दार: ज़िम्मेदार (responsible)'],
    comparison: {
      english: { label: 'English', examples: ['happy → happiness → happily'] },
      hindi: { label: 'Hindi', examples: ['सुख → सुखी → सुख से'], romanized: ['sukh→sukhi→sukh se'] }
    },
    exercises: [{ type: 'mcq', question: 'ज्ञान=knowledge, ज्ञानी=?', options: ['Ignorant', 'Knowledgeable'], answer: 1 }]
  },
];

export const grammarLessonsL5 = [
  {
    id: 'literary-constructions', title: 'Literary Hindi', titleHindi: 'साहित्यिक रचनाएँ', level: 5,
    rule: 'Formal constructions: यद्यपि…तथापि (although…nevertheless), अतः (therefore).',
    keyPoints: ['यद्यपि…तथापि = although…nevertheless', 'अतः = therefore', 'किन्तु/परन्तु = but (formal)', 'एवं = and (formal)'],
    comparison: {
      english: { label: 'Formal English', examples: ['Furthermore…', 'Notwithstanding…'] },
      hindi: { label: 'Formal Hindi', examples: ['इसके अतिरिक्त…', 'आपत्तियों के बावजूद…'], romanized: ['iske atirikt...', 'aapattiyonke baavjood...'] }
    },
    exercises: [{ type: 'mcq', question: '"यद्यपि…तथापि" =', options: ['If…then', 'Although…nevertheless'], answer: 1 }]
  },
  {
    id: 'tatsam-tadbhav', title: 'तत्सम vs तद्भव', titleHindi: 'तत्सम-तद्भव', level: 5,
    rule: 'तत्सम = direct Sanskrit (formal). तद्भव = evolved (everyday).',
    keyPoints: ['अग्नि vs आग (fire)', 'क्षेत्र vs खेत (field)', 'कार्य vs काम (work)', 'News prefers तत्सम'],
    comparison: {
      english: { label: 'English (Latin vs Germanic)', examples: ['commence vs begin', 'utilize vs use'] },
      hindi: { label: 'Hindi', examples: ['अग्नि vs आग', 'कार्य vs काम'], romanized: ['agni vs aag', 'karya vs kaam'] }
    },
    exercises: [{ type: 'mcq', question: 'Which is formal (तत्सम)?', options: ['काम', 'कार्य'], answer: 1 }]
  },
  {
    id: 'formal-register', title: 'Formal Register', titleHindi: 'औपचारिक भाषा', level: 5,
    rule: 'News/official Hindi: passive constructions, Sanskrit vocabulary.',
    keyPoints: ['बताया गया कि = it was reported', 'के अनुसार = according to', 'निर्णय लिया गया = decision taken'],
    comparison: {
      english: { label: 'News English', examples: ['The PM has announced…'] },
      hindi: { label: 'News Hindi', examples: ['प्रधानमंत्री ने घोषणा की…'], romanized: ['pradhaanmantri ne ghoshna ki...'] }
    },
    exercises: [{ type: 'translate', question: 'According to the government', answer: 'सरकार के अनुसार', romanized: 'sarkaar ke anusaar' }]
  },
  {
    id: 'common-errors', title: 'Common Errors', titleHindi: 'सामान्य गलतियाँ', level: 5,
    rule: 'Mistakes even advanced learners make. Fixing them = fluency.',
    keyPoints: ['❌ मैंने गया → ✅ मैं गया (no ने with intransitive)', '❌ अच्छा लड़की → ✅ अच्छी लड़की', 'Tricky genders: पानी (M!), हवा (F)'],
    comparison: {
      english: { label: 'Wrong', examples: ['मैंने गया', 'अच्छा लड़की'] },
      hindi: { label: 'Correct', examples: ['मैं गया', 'अच्छी लड़की'], romanized: ['main gaya', 'achchi ladki'] }
    },
    exercises: [{ type: 'mcq', question: 'Which is correct?', options: ['मैंने गया', 'मैं गया'], answer: 1 }]
  },
];

// Combine all levels
export const grammarLessons = {
  1: grammarLessonsL1,
  2: grammarLessonsL2,
  3: grammarLessonsL3,
  4: grammarLessonsL4,
  5: grammarLessonsL5,
};

// Import L1 and L2 from main grammar file
import { grammarLessonsL1, grammarLessonsL2 } from './grammar.js';

export function getLessonsForLevel(level) { return grammarLessons[level] || []; }
export function getTotalGrammarLessons() {
  return Object.values(grammarLessons).reduce((sum, l) => sum + l.length, 0);
}
