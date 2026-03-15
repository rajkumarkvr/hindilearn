// Complete Devanagari Script Data

export const vowels = [
  { char: 'अ', roman: 'a', ipa: '/ə/', english: 'u in "but"', example: 'अब (ab) = now', matra: '' },
  { char: 'आ', roman: 'aa/ā', ipa: '/aː/', english: 'a in "father"', example: 'आम (aam) = mango', matra: 'ा' },
  { char: 'इ', roman: 'i', ipa: '/ɪ/', english: 'i in "bit"', example: 'इधर (idhar) = here', matra: 'ि' },
  { char: 'ई', roman: 'ee/ī', ipa: '/iː/', english: 'ee in "feet"', example: 'ईख (eekh) = sugarcane', matra: 'ी' },
  { char: 'उ', roman: 'u', ipa: '/ʊ/', english: 'u in "put"', example: 'उल्लू (ullu) = owl', matra: 'ु' },
  { char: 'ऊ', roman: 'oo/ū', ipa: '/uː/', english: 'oo in "boot"', example: 'ऊन (oon) = wool', matra: 'ू' },
  { char: 'ऋ', roman: 'ri/ṛ', ipa: '/ɾɪ/', english: 'ri in "ritual"', example: 'ऋषि (rishi) = sage', matra: 'ृ' },
  { char: 'ए', roman: 'e', ipa: '/eː/', english: 'a in "gate"', example: 'एक (ek) = one', matra: 'े' },
  { char: 'ऐ', roman: 'ai', ipa: '/ɛː/', english: 'a in "cat"', example: 'ऐनक (ainak) = spectacles', matra: 'ै' },
  { char: 'ओ', roman: 'o', ipa: '/oː/', english: 'o in "go"', example: 'ओर (or) = side', matra: 'ो' },
  { char: 'औ', roman: 'au', ipa: '/ɔː/', english: 'ow in "how"', example: 'और (aur) = and', matra: 'ौ' },
  { char: 'अं', roman: 'an/ṁ', ipa: '/əŋ/', english: 'ng nasal sound', example: 'अंगूर (angoor) = grapes', matra: 'ं' },
  { char: 'अः', roman: 'ah/ḥ', ipa: '/əh/', english: 'breath "h" sound', example: 'दुःख (dukh) = sorrow', matra: 'ः' },
];

export const consonants = [
  // Ka-varga (velar)
  { char: 'क', roman: 'ka', ipa: '/k/', english: 'k in "kite"', example: 'कमल (kamal) = lotus', varga: 'ka' },
  { char: 'ख', roman: 'kha', ipa: '/kʰ/', english: 'kh (aspirated k)', example: 'खरगोश (khargosh) = rabbit', varga: 'ka' },
  { char: 'ग', roman: 'ga', ipa: '/ɡ/', english: 'g in "go"', example: 'गाय (gaay) = cow', varga: 'ka' },
  { char: 'घ', roman: 'gha', ipa: '/ɡʱ/', english: 'gh (aspirated g)', example: 'घर (ghar) = house', varga: 'ka' },
  { char: 'ङ', roman: 'ṅa', ipa: '/ŋ/', english: 'ng in "ring"', example: 'अंग (ang) = limb', varga: 'ka' },

  // Cha-varga (palatal)
  { char: 'च', roman: 'cha', ipa: '/tʃ/', english: 'ch in "church"', example: 'चाय (chaay) = tea', varga: 'cha' },
  { char: 'छ', roman: 'chha', ipa: '/tʃʰ/', english: 'chh (aspirated ch)', example: 'छाता (chhaata) = umbrella', varga: 'cha' },
  { char: 'ज', roman: 'ja', ipa: '/dʒ/', english: 'j in "jump"', example: 'जल (jal) = water', varga: 'cha' },
  { char: 'झ', roman: 'jha', ipa: '/dʒʱ/', english: 'jh (aspirated j)', example: 'झंडा (jhanda) = flag', varga: 'cha' },
  { char: 'ञ', roman: 'ña', ipa: '/ɲ/', english: 'ny in "canyon"', example: 'used in conjuncts', varga: 'cha' },

  // Ta-varga (retroflex)
  { char: 'ट', roman: 'ṭa', ipa: '/ʈ/', english: 't (tongue curled back)', example: 'टमाटर (tamaatar) = tomato', varga: 'Ta' },
  { char: 'ठ', roman: 'ṭha', ipa: '/ʈʰ/', english: 'th (retroflex aspirated)', example: 'ठंडा (thanda) = cold', varga: 'Ta' },
  { char: 'ड', roman: 'ḍa', ipa: '/ɖ/', english: 'd (tongue curled back)', example: 'डर (dar) = fear', varga: 'Ta' },
  { char: 'ढ', roman: 'ḍha', ipa: '/ɖʱ/', english: 'dh (retroflex aspirated)', example: 'ढक्कन (dhakkan) = lid', varga: 'Ta' },
  { char: 'ण', roman: 'ṇa', ipa: '/ɳ/', english: 'n (retroflex)', example: 'गुण (guṇ) = quality', varga: 'Ta' },

  // ta-varga (dental)
  { char: 'त', roman: 'ta', ipa: '/t̪/', english: 't (tongue on teeth)', example: 'तारा (taara) = star', varga: 'ta' },
  { char: 'थ', roman: 'tha', ipa: '/t̪ʰ/', english: 'th (dental aspirated)', example: 'थाली (thaali) = plate', varga: 'ta' },
  { char: 'द', roman: 'da', ipa: '/d̪/', english: 'd (tongue on teeth)', example: 'दूध (doodh) = milk', varga: 'ta' },
  { char: 'ध', roman: 'dha', ipa: '/d̪ʱ/', english: 'dh (dental aspirated)', example: 'धन (dhan) = wealth', varga: 'ta' },
  { char: 'न', roman: 'na', ipa: '/n/', english: 'n in "name"', example: 'नमक (namak) = salt', varga: 'ta' },

  // Pa-varga (labial)
  { char: 'प', roman: 'pa', ipa: '/p/', english: 'p in "pen"', example: 'पानी (paani) = water', varga: 'pa' },
  { char: 'फ', roman: 'pha', ipa: '/pʰ/', english: 'ph (aspirated p)', example: 'फल (phal) = fruit', varga: 'pa' },
  { char: 'ब', roman: 'ba', ipa: '/b/', english: 'b in "ball"', example: 'बच्चा (bachcha) = child', varga: 'pa' },
  { char: 'भ', roman: 'bha', ipa: '/bʱ/', english: 'bh (aspirated b)', example: 'भारत (bharat) = India', varga: 'pa' },
  { char: 'म', roman: 'ma', ipa: '/m/', english: 'm in "man"', example: 'माँ (maa) = mother', varga: 'pa' },

  // Semi-vowels
  { char: 'य', roman: 'ya', ipa: '/j/', english: 'y in "yes"', example: 'याद (yaad) = memory', varga: 'semi' },
  { char: 'र', roman: 'ra', ipa: '/ɾ/', english: 'r (tapped)', example: 'राजा (raaja) = king', varga: 'semi' },
  { char: 'ल', roman: 'la', ipa: '/l/', english: 'l in "love"', example: 'लड़का (ladka) = boy', varga: 'semi' },
  { char: 'व', roman: 'va/wa', ipa: '/ʋ/', english: 'v/w blend', example: 'वन (van) = forest', varga: 'semi' },

  // Sibilants & Aspirate
  { char: 'श', roman: 'sha', ipa: '/ʃ/', english: 'sh in "ship"', example: 'शेर (sher) = lion', varga: 'sibilant' },
  { char: 'ष', roman: 'ṣha', ipa: '/ʂ/', english: 'sh (retroflex)', example: 'षट् (shat) = six', varga: 'sibilant' },
  { char: 'स', roman: 'sa', ipa: '/s/', english: 's in "sun"', example: 'सूरज (sooraj) = sun', varga: 'sibilant' },
  { char: 'ह', roman: 'ha', ipa: '/ɦ/', english: 'h in "home"', example: 'हाथी (haathi) = elephant', varga: 'sibilant' },
];

export const conjuncts = [
  { char: 'क्ष', components: 'क + ष', roman: 'ksha', example: 'क्षमा (kshama) = forgiveness' },
  { char: 'त्र', components: 'त + र', roman: 'tra', example: 'त्रिशूल (trishool) = trident' },
  { char: 'ज्ञ', components: 'ज + ञ', roman: 'gya/jña', example: 'ज्ञान (gyaan) = knowledge' },
  { char: 'श्र', components: 'श + र', roman: 'shra', example: 'श्री (shree) = Mr./auspicious' },
  { char: 'द्ध', components: 'द + ध', roman: 'ddha', example: 'बुद्ध (buddha) = Buddha' },
  { char: 'द्व', components: 'द + व', roman: 'dva', example: 'द्वार (dvaar) = door' },
  { char: 'न्न', components: 'न + न', roman: 'nna', example: 'अन्न (ann) = grain' },
  { char: 'प्र', components: 'प + र', roman: 'pra', example: 'प्रेम (prem) = love' },
  { char: 'स्त', components: 'स + त', roman: 'sta', example: 'नमस्ते (namaste) = hello' },
  { char: 'स्थ', components: 'स + थ', roman: 'stha', example: 'स्थान (sthaan) = place' },
  { char: 'क्र', components: 'क + र', roman: 'kra', example: 'क्रम (kram) = order' },
  { char: 'ड्र', components: 'ड + र', roman: 'dra', example: 'ड्राइवर (driver) = driver' },
  { char: 'ट्र', components: 'ट + र', roman: 'tra', example: 'ट्रेन (train) = train' },
  { char: 'न्द', components: 'न + द', roman: 'nda', example: 'वन्दे (vande) = salute' },
  { char: 'म्ब', components: 'म + ब', roman: 'mba', example: 'बम्बई (bambai) = Bombay' },
];

export const hindiNumbers = [
  { num: 0, hindi: '०', word: 'शून्य', roman: 'shunya' },
  { num: 1, hindi: '१', word: 'एक', roman: 'ek' },
  { num: 2, hindi: '२', word: 'दो', roman: 'do' },
  { num: 3, hindi: '३', word: 'तीन', roman: 'teen' },
  { num: 4, hindi: '४', word: 'चार', roman: 'chaar' },
  { num: 5, hindi: '५', word: 'पाँच', roman: 'paanch' },
  { num: 6, hindi: '६', word: 'छह', roman: 'chhah' },
  { num: 7, hindi: '७', word: 'सात', roman: 'saat' },
  { num: 8, hindi: '८', word: 'आठ', roman: 'aath' },
  { num: 9, hindi: '९', word: 'नौ', roman: 'nau' },
  { num: 10, hindi: '१०', word: 'दस', roman: 'das' },
  { num: 11, hindi: '११', word: 'ग्यारह', roman: 'gyaarah' },
  { num: 12, hindi: '१२', word: 'बारह', roman: 'baarah' },
  { num: 13, hindi: '१३', word: 'तेरह', roman: 'terah' },
  { num: 14, hindi: '१४', word: 'चौदह', roman: 'chaudah' },
  { num: 15, hindi: '१५', word: 'पंद्रह', roman: 'pandrah' },
  { num: 16, hindi: '१६', word: 'सोलह', roman: 'solah' },
  { num: 17, hindi: '१७', word: 'सत्रह', roman: 'satrah' },
  { num: 18, hindi: '१८', word: 'अठारह', roman: 'athaarah' },
  { num: 19, hindi: '१९', word: 'उन्नीस', roman: 'unnees' },
  { num: 20, hindi: '२०', word: 'बीस', roman: 'bees' },
  { num: 30, hindi: '३०', word: 'तीस', roman: 'tees' },
  { num: 40, hindi: '४०', word: 'चालीस', roman: 'chaalees' },
  { num: 50, hindi: '५०', word: 'पचास', roman: 'pachaas' },
  { num: 60, hindi: '६०', word: 'साठ', roman: 'saath' },
  { num: 70, hindi: '७०', word: 'सत्तर', roman: 'sattar' },
  { num: 80, hindi: '८०', word: 'अस्सी', roman: 'assee' },
  { num: 90, hindi: '९०', word: 'नब्बे', roman: 'nabbe' },
  { num: 100, hindi: '१००', word: 'सौ', roman: 'sau' },
];

export const scriptUnits = [
  { id: 'vowels', title: 'Vowels (स्वर)', subtitle: 'The foundation sounds of Hindi', icon: '🔤', count: vowels.length },
  { id: 'ka-varga', title: 'Ka-Varga (क वर्ग)', subtitle: 'Velar consonants: क ख ग घ ङ', icon: '🗣️', count: 5 },
  { id: 'cha-varga', title: 'Cha-Varga (च वर्ग)', subtitle: 'Palatal consonants: च छ ज झ ञ', icon: '🗣️', count: 5 },
  { id: 'Ta-varga', title: 'Ṭa-Varga (ट वर्ग)', subtitle: 'Retroflex consonants: ट ठ ड ढ ण', icon: '🗣️', count: 5 },
  { id: 'ta-varga', title: 'ta-Varga (त वर्ग)', subtitle: 'Dental consonants: त थ द ध न', icon: '🗣️', count: 5 },
  { id: 'pa-varga', title: 'Pa-Varga (प वर्ग)', subtitle: 'Labial consonants: प फ ब भ म', icon: '🗣️', count: 5 },
  { id: 'semi-vowels', title: 'Semi-vowels & Sibilants', subtitle: 'य र ल व श ष स ह', icon: '🎵', count: 8 },
  { id: 'conjuncts', title: 'Conjuncts (संयुक्त अक्षर)', subtitle: 'Combined consonant forms', icon: '🔗', count: conjuncts.length },
  { id: 'numbers', title: 'Numbers (अंक)', subtitle: 'Hindi numerals ० to १००', icon: '🔢', count: hindiNumbers.length },
];
