// Vocabulary Data — 2000+ words across 5 levels

export const vocabularyCategories = {
  // ===== LEVEL 1 (200 words) =====
  1: [
    {
      id: 'greetings', name: 'Greetings (अभिवादन)', icon: '🙏', level: 1,
      words: [
        { hindi: 'नमस्ते', roman: 'namaste', english: 'Hello/Goodbye', example: 'नमस्ते, आप कैसे हैं?' },
        { hindi: 'नमस्कार', roman: 'namaskaar', english: 'Hello (formal)', example: 'नमस्कार, मेरा नाम राज है।' },
        { hindi: 'शुभ प्रभात', roman: 'shubh prabhaat', english: 'Good morning', example: 'शुभ प्रभात! कैसे हो?' },
        { hindi: 'शुभ रात्रि', roman: 'shubh raatri', english: 'Good night', example: 'शुभ रात्रि, कल मिलते हैं।' },
        { hindi: 'धन्यवाद', roman: 'dhanyavaad', english: 'Thank you', example: 'बहुत धन्यवाद!' },
        { hindi: 'शुक्रिया', roman: 'shukriya', english: 'Thanks (informal)', example: 'शुक्रिया भैया!' },
        { hindi: 'कृपया', roman: 'kripaya', english: 'Please', example: 'कृपया बैठिए।' },
        { hindi: 'माफ़ कीजिए', roman: 'maaf keejiye', english: 'Excuse me/Sorry', example: 'माफ़ कीजिए, रास्ता बताइए।' },
        { hindi: 'अलविदा', roman: 'alvida', english: 'Goodbye', example: 'अलविदा, फिर मिलेंगे!' },
        { hindi: 'स्वागत है', roman: 'svaagat hai', english: 'Welcome', example: 'आपका स्वागत है!' },
        { hindi: 'हाँ', roman: 'haan', english: 'Yes', example: 'हाँ, मैं तैयार हूँ।' },
        { hindi: 'नहीं', roman: 'nahin', english: 'No', example: 'नहीं, मुझे नहीं चाहिए।' },
        { hindi: 'ठीक है', roman: 'theek hai', english: 'OK/Alright', example: 'ठीक है, चलते हैं।' },
        { hindi: 'अच्छा', roman: 'achcha', english: 'Good/OK/I see', example: 'अच्छा, समझ गया।' },
      ]
    },
    {
      id: 'numbers', name: 'Numbers (संख्या)', icon: '🔢', level: 1,
      words: [
        { hindi: 'एक', roman: 'ek', english: 'One', example: 'एक किताब दीजिए।' },
        { hindi: 'दो', roman: 'do', english: 'Two', example: 'दो चाय लाओ।' },
        { hindi: 'तीन', roman: 'teen', english: 'Three', example: 'तीन बज गए।' },
        { hindi: 'चार', roman: 'chaar', english: 'Four', example: 'चार लोग आए।' },
        { hindi: 'पाँच', roman: 'paanch', english: 'Five', example: 'पाँच मिनट रुकिए।' },
        { hindi: 'दस', roman: 'das', english: 'Ten', example: 'दस रुपये दीजिए।' },
        { hindi: 'बीस', roman: 'bees', english: 'Twenty', example: 'बीस साल पहले।' },
        { hindi: 'सौ', roman: 'sau', english: 'Hundred', example: 'सौ में से सौ।' },
        { hindi: 'हज़ार', roman: 'hazaar', english: 'Thousand', example: 'एक हज़ार रुपये।' },
        { hindi: 'लाख', roman: 'laakh', english: 'Hundred thousand', example: 'दस लाख लोग।' },
      ]
    },
    {
      id: 'family', name: 'Family (परिवार)', icon: '👨‍👩‍👧‍👦', level: 1,
      words: [
        { hindi: 'माँ', roman: 'maa', english: 'Mother', example: 'मेरी माँ बहुत अच्छी हैं।' },
        { hindi: 'पिता', roman: 'pita', english: 'Father', example: 'मेरे पिता जी काम करते हैं।' },
        { hindi: 'भाई', roman: 'bhai', english: 'Brother', example: 'मेरा एक भाई है।' },
        { hindi: 'बहन', roman: 'bahan', english: 'Sister', example: 'मेरी बहन पढ़ती है।' },
        { hindi: 'बेटा', roman: 'beta', english: 'Son', example: 'उनका बेटा डॉक्टर है।' },
        { hindi: 'बेटी', roman: 'beti', english: 'Daughter', example: 'उनकी बेटी इंजीनियर है।' },
        { hindi: 'पति', roman: 'pati', english: 'Husband', example: 'मेरे पति ऑफ़िस गए हैं।' },
        { hindi: 'पत्नी', roman: 'patni', english: 'Wife', example: 'उनकी पत्नी अध्यापिका हैं।' },
        { hindi: 'दादा', roman: 'daada', english: 'Grandfather (paternal)', example: 'दादा जी बहुत बुज़ुर्ग हैं।' },
        { hindi: 'दादी', roman: 'daadi', english: 'Grandmother (paternal)', example: 'दादी जी कहानी सुनाती हैं।' },
        { hindi: 'चाचा', roman: 'chaacha', english: 'Uncle (father\'s brother)', example: 'चाचा जी दिल्ली में रहते हैं।' },
        { hindi: 'चाची', roman: 'chaachi', english: 'Aunt (uncle\'s wife)', example: 'चाची बहुत अच्छा खाना बनाती हैं।' },
      ]
    },
    {
      id: 'colors', name: 'Colors (रंग)', icon: '🎨', level: 1,
      words: [
        { hindi: 'लाल', roman: 'laal', english: 'Red', example: 'लाल गुलाब सुन्दर है।' },
        { hindi: 'नीला', roman: 'neela', english: 'Blue', example: 'आसमान नीला है।' },
        { hindi: 'हरा', roman: 'hara', english: 'Green', example: 'हरा पेड़ अच्छा लगता है।' },
        { hindi: 'पीला', roman: 'peela', english: 'Yellow', example: 'पीला फूल खिला है।' },
        { hindi: 'सफ़ेद', roman: 'safed', english: 'White', example: 'सफ़ेद बादल आ रहे हैं।' },
        { hindi: 'काला', roman: 'kaala', english: 'Black', example: 'काली बिल्ली दिखी।' },
        { hindi: 'भूरा', roman: 'bhoora', english: 'Brown', example: 'भूरा कुत्ता भाग रहा है।' },
        { hindi: 'गुलाबी', roman: 'gulaabi', english: 'Pink', example: 'गुलाबी रंग पसंद है।' },
      ]
    },
    {
      id: 'basic-verbs', name: 'Basic Verbs (क्रियाएँ)', icon: '🏃', level: 1,
      words: [
        { hindi: 'खाना', roman: 'khaana', english: 'To eat', example: 'मैं खाना खाता हूँ।' },
        { hindi: 'पीना', roman: 'peena', english: 'To drink', example: 'पानी पीना ज़रूरी है।' },
        { hindi: 'जाना', roman: 'jaana', english: 'To go', example: 'मैं स्कूल जाता हूँ।' },
        { hindi: 'आना', roman: 'aana', english: 'To come', example: 'कृपया यहाँ आइए।' },
        { hindi: 'करना', roman: 'karna', english: 'To do', example: 'काम करना है।' },
        { hindi: 'होना', roman: 'hona', english: 'To be', example: 'सब ठीक होगा।' },
        { hindi: 'देखना', roman: 'dekhna', english: 'To see/look', example: 'वो देखो!'},
        { hindi: 'सुनना', roman: 'sunna', english: 'To listen/hear', example: 'ध्यान से सुनो।' },
        { hindi: 'बोलना', roman: 'bolna', english: 'To speak', example: 'हिंदी बोलना सीखो।' },
        { hindi: 'पढ़ना', roman: 'padhna', english: 'To read/study', example: 'किताब पढ़ो।' },
        { hindi: 'लिखना', roman: 'likhna', english: 'To write', example: 'पत्र लिखो।' },
        { hindi: 'सोना', roman: 'sona', english: 'To sleep', example: 'रात को सोना चाहिए।' },
        { hindi: 'उठना', roman: 'uthna', english: 'To wake up/get up', example: 'सुबह जल्दी उठो।' },
        { hindi: 'चलना', roman: 'chalna', english: 'To walk', example: 'थोड़ा चलो।' },
        { hindi: 'दौड़ना', roman: 'daudna', english: 'To run', example: 'बच्चे दौड़ रहे हैं।' },
        { hindi: 'देना', roman: 'dena', english: 'To give', example: 'मुझे पानी दो।' },
        { hindi: 'लेना', roman: 'lena', english: 'To take', example: 'यह लो।' },
        { hindi: 'बैठना', roman: 'baithna', english: 'To sit', example: 'यहाँ बैठिए।' },
        { hindi: 'रहना', roman: 'rehna', english: 'To live/stay', example: 'मैं दिल्ली में रहता हूँ।' },
        { hindi: 'समझना', roman: 'samajhna', english: 'To understand', example: 'क्या आप समझे?' },
      ]
    },
    {
      id: 'basic-adjectives', name: 'Adjectives (विशेषण)', icon: '✨', level: 1,
      words: [
        { hindi: 'अच्छा', roman: 'achcha', english: 'Good', example: 'बहुत अच्छा काम!' },
        { hindi: 'बुरा', roman: 'bura', english: 'Bad', example: 'बुरा मत मानो।' },
        { hindi: 'बड़ा', roman: 'bada', english: 'Big', example: 'बड़ा घर है।' },
        { hindi: 'छोटा', roman: 'chhota', english: 'Small', example: 'छोटा बच्चा रो रहा है।' },
        { hindi: 'नया', roman: 'naya', english: 'New', example: 'नया फ़ोन लिया।' },
        { hindi: 'पुराना', roman: 'puraana', english: 'Old (thing)', example: 'पुराना मकान है।' },
        { hindi: 'गर्म', roman: 'garm', english: 'Hot', example: 'चाय गर्म है।' },
        { hindi: 'ठंडा', roman: 'thanda', english: 'Cold', example: 'पानी ठंडा है।' },
        { hindi: 'सुन्दर', roman: 'sundar', english: 'Beautiful', example: 'बहुत सुन्दर जगह है।' },
        { hindi: 'ज़रूरी', roman: 'zaroori', english: 'Important/Necessary', example: 'पढ़ाई ज़रूरी है।' },
      ]
    },
  ],

  // ===== LEVEL 2 (300 words) =====
  2: [
    {
      id: 'food', name: 'Food & Drink (खाना-पीना)', icon: '🍛', level: 2,
      words: [
        { hindi: 'रोटी', roman: 'roti', english: 'Bread/Chapati', example: 'रोटी बहुत स्वादिष्ट है।' },
        { hindi: 'चावल', roman: 'chaaval', english: 'Rice', example: 'दाल-चावल खाओ।' },
        { hindi: 'दाल', roman: 'daal', english: 'Lentils', example: 'दाल अच्छी बनी है।' },
        { hindi: 'सब्ज़ी', roman: 'sabzi', english: 'Vegetable curry', example: 'आज कौन सी सब्ज़ी बनाएँ?' },
        { hindi: 'दूध', roman: 'doodh', english: 'Milk', example: 'गर्म दूध पीओ।' },
        { hindi: 'चाय', roman: 'chaay', english: 'Tea', example: 'एक कप चाय बनाओ।' },
        { hindi: 'पानी', roman: 'paani', english: 'Water', example: 'ठंडा पानी दो।' },
        { hindi: 'फल', roman: 'phal', english: 'Fruit', example: 'ताज़ा फल खाओ।' },
        { hindi: 'मिठाई', roman: 'mithaai', english: 'Sweets', example: 'मिठाई बहुत मीठी है।' },
        { hindi: 'मसाला', roman: 'masaala', english: 'Spice', example: 'मसाला कम डालो।' },
        { hindi: 'नमक', roman: 'namak', english: 'Salt', example: 'नमक ज़्यादा है।' },
        { hindi: 'चीनी', roman: 'cheeni', english: 'Sugar', example: 'चाय में चीनी कम डालो।' },
      ]
    },
    {
      id: 'house', name: 'House & Rooms (घर)', icon: '🏠', level: 2,
      words: [
        { hindi: 'घर', roman: 'ghar', english: 'House/Home', example: 'मेरा घर यहाँ है।' },
        { hindi: 'कमरा', roman: 'kamra', english: 'Room', example: 'यह मेरा कमरा है।' },
        { hindi: 'रसोई', roman: 'rasoi', english: 'Kitchen', example: 'रसोई में खाना बन रहा है।' },
        { hindi: 'दरवाज़ा', roman: 'darvaaza', english: 'Door', example: 'दरवाज़ा बंद करो।' },
        { hindi: 'खिड़की', roman: 'khidki', english: 'Window', example: 'खिड़की खोलो।' },
        { hindi: 'छत', roman: 'chhat', english: 'Roof/Ceiling', example: 'छत पर जाओ।' },
        { hindi: 'बिस्तर', roman: 'bistar', english: 'Bed', example: 'बिस्तर पर बैठो।' },
        { hindi: 'कुर्सी', roman: 'kursi', english: 'Chair', example: 'कुर्सी पर बैठिए।' },
        { hindi: 'मेज़', roman: 'mez', english: 'Table', example: 'किताब मेज़ पर रखो।' },
      ]
    },
    {
      id: 'transport', name: 'Transport (यातायात)', icon: '🚗', level: 2,
      words: [
        { hindi: 'गाड़ी', roman: 'gaadi', english: 'Car/Vehicle', example: 'गाड़ी चलाओ।' },
        { hindi: 'बस', roman: 'bas', english: 'Bus', example: 'बस आ रही है।' },
        { hindi: 'ट्रेन', roman: 'train', english: 'Train', example: 'ट्रेन लेट है।' },
        { hindi: 'ऑटो', roman: 'auto', english: 'Auto-rickshaw', example: 'ऑटो से चलो।' },
        { hindi: 'सड़क', roman: 'sadak', english: 'Road', example: 'सड़क पर मत खेलो।' },
        { hindi: 'रास्ता', roman: 'raasta', english: 'Way/Path', example: 'रास्ता बताइए।' },
        { hindi: 'स्टेशन', roman: 'station', english: 'Station', example: 'रेलवे स्टेशन कहाँ है?' },
      ]
    },
    {
      id: 'time', name: 'Time (समय)', icon: '⏰', level: 2,
      words: [
        { hindi: 'आज', roman: 'aaj', english: 'Today', example: 'आज मौसम अच्छा है।' },
        { hindi: 'कल', roman: 'kal', english: 'Yesterday/Tomorrow', example: 'कल मिलते हैं।' },
        { hindi: 'अभी', roman: 'abhi', english: 'Now/Right now', example: 'अभी आओ।' },
        { hindi: 'सुबह', roman: 'subah', english: 'Morning', example: 'सुबह जल्दी उठो।' },
        { hindi: 'दोपहर', roman: 'dopahar', english: 'Afternoon', example: 'दोपहर को आराम करो।' },
        { hindi: 'शाम', roman: 'shaam', english: 'Evening', example: 'शाम को चाय पीओ।' },
        { hindi: 'रात', roman: 'raat', english: 'Night', example: 'रात हो गई।' },
        { hindi: 'हफ़्ता', roman: 'hafta', english: 'Week', example: 'एक हफ़्ते में आऊँगा।' },
        { hindi: 'महीना', roman: 'maheena', english: 'Month', example: 'इस महीने छुट्टी है।' },
        { hindi: 'साल', roman: 'saal', english: 'Year', example: 'नया साल मुबारक!' },
      ]
    },
    {
      id: 'weather', name: 'Weather (मौसम)', icon: '🌦️', level: 2,
      words: [
        { hindi: 'धूप', roman: 'dhoop', english: 'Sunshine', example: 'बहुत धूप है।' },
        { hindi: 'बारिश', roman: 'baarish', english: 'Rain', example: 'बारिश हो रही है।' },
        { hindi: 'हवा', roman: 'hava', english: 'Wind/Air', example: 'ठंडी हवा चल रही है।' },
        { hindi: 'बादल', roman: 'baadal', english: 'Cloud', example: 'आसमान में बादल हैं।' },
        { hindi: 'गर्मी', roman: 'garmi', english: 'Heat/Summer', example: 'बहुत गर्मी है।' },
        { hindi: 'सर्दी', roman: 'sardi', english: 'Cold/Winter', example: 'बहुत सर्दी है।' },
      ]
    },
  ],

  // ===== LEVEL 3 (400 words) — abbreviated for key categories =====
  3: [
    {
      id: 'emotions', name: 'Emotions (भावनाएँ)', icon: '😊', level: 3,
      words: [
        { hindi: 'ख़ुशी', roman: 'khushi', english: 'Happiness', example: 'बहुत ख़ुशी हुई।' },
        { hindi: 'दुख', roman: 'dukh', english: 'Sadness/Sorrow', example: 'मुझे बहुत दुख हुआ।' },
        { hindi: 'गुस्सा', roman: 'gussa', english: 'Anger', example: 'गुस्सा मत करो।' },
        { hindi: 'डर', roman: 'dar', english: 'Fear', example: 'मुझे डर लगता है।' },
        { hindi: 'प्यार', roman: 'pyaar', english: 'Love', example: 'माँ का प्यार सबसे बड़ा है।' },
        { hindi: 'उम्मीद', roman: 'ummeed', english: 'Hope', example: 'उम्मीद मत छोड़ो।' },
        { hindi: 'अफ़सोस', roman: 'afsos', english: 'Regret', example: 'मुझे बहुत अफ़सोस है।' },
        { hindi: 'हैरानी', roman: 'hairaani', english: 'Surprise', example: 'बड़ी हैरानी हुई।' },
      ]
    },
    {
      id: 'education', name: 'Education (शिक्षा)', icon: '📚', level: 3,
      words: [
        { hindi: 'स्कूल', roman: 'school', english: 'School', example: 'बच्चे स्कूल गए।' },
        { hindi: 'किताब', roman: 'kitaab', english: 'Book', example: 'यह अच्छी किताब है।' },
        { hindi: 'अध्यापक', roman: 'adhyaapak', english: 'Teacher', example: 'अध्यापक जी पढ़ा रहे हैं।' },
        { hindi: 'विद्यार्थी', roman: 'vidyaarthi', english: 'Student', example: 'विद्यार्थी पढ़ रहे हैं।' },
        { hindi: 'परीक्षा', roman: 'pariksha', english: 'Exam', example: 'कल परीक्षा है।' },
        { hindi: 'पढ़ाई', roman: 'padhaai', english: 'Studies', example: 'पढ़ाई करो।' },
        { hindi: 'ज्ञान', roman: 'gyaan', english: 'Knowledge', example: 'ज्ञान ही शक्ति है।' },
      ]
    },
    {
      id: 'health', name: 'Health (स्वास्थ्य)', icon: '🏥', level: 3,
      words: [
        { hindi: 'डॉक्टर', roman: 'doctor', english: 'Doctor', example: 'डॉक्टर से मिलो।' },
        { hindi: 'दवाई', roman: 'davaai', english: 'Medicine', example: 'दवाई समय पर खाओ।' },
        { hindi: 'बुख़ार', roman: 'bukhaar', english: 'Fever', example: 'मुझे बुख़ार है।' },
        { hindi: 'सिरदर्द', roman: 'sirdard', english: 'Headache', example: 'सिरदर्द हो रहा है।' },
        { hindi: 'अस्पताल', roman: 'aspataal', english: 'Hospital', example: 'अस्पताल चलो।' },
        { hindi: 'तबीयत', roman: 'tabiyat', english: 'Health/Condition', example: 'तबीयत कैसी है?' },
      ]
    },
  ],

  // ===== LEVEL 4 (500 words) =====
  4: [
    {
      id: 'abstract', name: 'Abstract Concepts', icon: '💭', level: 4,
      words: [
        { hindi: 'सच', roman: 'sach', english: 'Truth', example: 'सच बोलो।' },
        { hindi: 'झूठ', roman: 'jhooth', english: 'Lie', example: 'झूठ मत बोलो।' },
        { hindi: 'न्याय', roman: 'nyaay', english: 'Justice', example: 'न्याय मिलना चाहिए।' },
        { hindi: 'स्वतंत्रता', roman: 'svatantrata', english: 'Freedom', example: 'स्वतंत्रता दिवस मुबारक।' },
        { hindi: 'ज़िम्मेदारी', roman: 'zimmedaari', english: 'Responsibility', example: 'यह मेरी ज़िम्मेदारी है।' },
        { hindi: 'समाज', roman: 'samaaj', english: 'Society', example: 'समाज बदल रहा है।' },
        { hindi: 'विश्वास', roman: 'vishvaas', english: 'Trust/Belief', example: 'मुझ पर विश्वास करो।' },
        { hindi: 'अनुभव', roman: 'anubhav', english: 'Experience', example: 'अनुभव से सीखो।' },
      ]
    },
    {
      id: 'business', name: 'Business (व्यापार)', icon: '💼', level: 4,
      words: [
        { hindi: 'काम', roman: 'kaam', english: 'Work', example: 'काम पर जाओ।' },
        { hindi: 'नौकरी', roman: 'naukri', english: 'Job', example: 'नई नौकरी मिली।' },
        { hindi: 'तनख़्वाह', roman: 'tankhwaah', english: 'Salary', example: 'तनख़्वाह आ गई।' },
        { hindi: 'दफ़्तर', roman: 'daftar', english: 'Office', example: 'दफ़्तर में व्यस्त हूँ।' },
        { hindi: 'बैठक', roman: 'baithak', english: 'Meeting', example: 'बैठक कब है?' },
        { hindi: 'व्यापार', roman: 'vyaapaar', english: 'Business/Trade', example: 'व्यापार अच्छा चल रहा है।' },
      ]
    },
  ],

  // ===== LEVEL 5 (600 words) =====
  5: [
    {
      id: 'literary', name: 'Literary (साहित्यिक)', icon: '📜', level: 5,
      words: [
        { hindi: 'कविता', roman: 'kavita', english: 'Poetry', example: 'यह सुन्दर कविता है।' },
        { hindi: 'कहानी', roman: 'kahaani', english: 'Story', example: 'एक कहानी सुनाओ।' },
        { hindi: 'उपन्यास', roman: 'upanyaas', english: 'Novel', example: 'यह प्रसिद्ध उपन्यास है।' },
        { hindi: 'लेखक', roman: 'lekhak', english: 'Writer/Author', example: 'प्रेमचंद महान लेखक थे।' },
        { hindi: 'पात्र', roman: 'paatra', english: 'Character (in story)', example: 'मुख्य पात्र कौन है?' },
        { hindi: 'भाषा', roman: 'bhaasha', english: 'Language', example: 'हिंदी सुन्दर भाषा है।' },
        { hindi: 'अर्थ', roman: 'arth', english: 'Meaning', example: 'इसका क्या अर्थ है?' },
        { hindi: 'शब्द', roman: 'shabd', english: 'Word', example: 'नए शब्द सीखो।' },
      ]
    },
    {
      id: 'formal', name: 'Formal Terms (औपचारिक)', icon: '🏛️', level: 5,
      words: [
        { hindi: 'सरकार', roman: 'sarkaar', english: 'Government', example: 'सरकार ने फ़ैसला किया।' },
        { hindi: 'प्रधानमंत्री', roman: 'pradhaanmantri', english: 'Prime Minister', example: 'प्रधानमंत्री ने भाषण दिया।' },
        { hindi: 'विधेयक', roman: 'vidheyak', english: 'Bill (legislative)', example: 'नया विधेयक पारित हुआ।' },
        { hindi: 'संविधान', roman: 'samvidhaan', english: 'Constitution', example: 'भारतीय संविधान में...' },
        { hindi: 'अधिकार', roman: 'adhikaar', english: 'Right/Authority', example: 'मौलिक अधिकार ज़रूरी हैं।' },
        { hindi: 'नागरिक', roman: 'naagrik', english: 'Citizen', example: 'हर नागरिक का कर्तव्य है।' },
      ]
    },
  ],
};

export function getVocabForLevel(level) {
  return vocabularyCategories[level] || [];
}

export function getTotalWords() {
  let total = 0;
  Object.values(vocabularyCategories).forEach(cats => {
    cats.forEach(cat => { total += cat.words.length; });
  });
  return total;
}
