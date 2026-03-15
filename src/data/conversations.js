// Conversation Data — Dialogues across 5 levels

export const conversations = {
  1: [
    {
      id: 'intro', title: 'Introducing Yourself', titleHindi: 'अपना परिचय', icon: '👋', level: 1,
      situation: 'You meet someone for the first time.',
      dialogue: [
        { speaker: 'A', hindi: 'नमस्ते! मेरा नाम प्रिया है।', roman: 'Namaste! Mera naam Priya hai.', english: 'Hello! My name is Priya.' },
        { speaker: 'B', hindi: 'नमस्ते प्रिया! मेरा नाम राज है।', roman: 'Namaste Priya! Mera naam Raj hai.', english: 'Hello Priya! My name is Raj.' },
        { speaker: 'A', hindi: 'आप कहाँ से हैं?', roman: 'Aap kahaan se hain?', english: 'Where are you from?' },
        { speaker: 'B', hindi: 'मैं चेन्नई से हूँ। और आप?', roman: 'Main Chennai se hoon. Aur aap?', english: 'I am from Chennai. And you?' },
        { speaker: 'A', hindi: 'मैं दिल्ली से हूँ। आप क्या करते हैं?', roman: 'Main Delhi se hoon. Aap kya karte hain?', english: 'I am from Delhi. What do you do?' },
        { speaker: 'B', hindi: 'मैं इंजीनियर हूँ। आपसे मिलकर खुशी हुई!', roman: 'Main engineer hoon. Aapse milkar khushi hui!', english: 'I am an engineer. Nice to meet you!' },
        { speaker: 'A', hindi: 'मुझे भी! फिर मिलेंगे।', roman: 'Mujhe bhi! Phir milenge.', english: 'Me too! See you again.' },
      ],
      phrases: ['आपसे मिलकर खुशी हुई = Nice to meet you', 'आप कहाँ से हैं? = Where are you from?', 'फिर मिलेंगे = See you again']
    },
    {
      id: 'howru', title: 'How Are You?', titleHindi: 'कैसे हो?', icon: '😊', level: 1,
      situation: 'Asking about someone\'s well-being.',
      dialogue: [
        { speaker: 'A', hindi: 'नमस्ते! आप कैसे हैं?', roman: 'Namaste! Aap kaise hain?', english: 'Hello! How are you?' },
        { speaker: 'B', hindi: 'मैं ठीक हूँ, धन्यवाद। आप कैसी हैं?', roman: 'Main theek hoon, dhanyavaad. Aap kaisi hain?', english: 'I am fine, thank you. How are you?' },
        { speaker: 'A', hindi: 'मैं भी अच्छी हूँ। सब ठीक?', roman: 'Main bhi achchi hoon. Sab theek?', english: 'I am also good. Everything okay?' },
        { speaker: 'B', hindi: 'हाँ, सब ठीक है। आजकल क्या चल रहा है?', roman: 'Haan, sab theek hai. Aajkal kya chal raha hai?', english: 'Yes, all fine. What\'s going on these days?' },
      ],
      phrases: ['कैसे हैं? = How are you? (M)', 'कैसी हैं? = How are you? (F)', 'सब ठीक = All good']
    },
  ],
  2: [
    {
      id: 'market', title: 'At the Market', titleHindi: 'बाज़ार में', icon: '🛒', level: 2,
      situation: 'Shopping for vegetables at a local market.',
      dialogue: [
        { speaker: 'Customer', hindi: 'भैया, टमाटर कैसे दिए?', roman: 'Bhaiya, tamaatar kaise diye?', english: 'Brother, how much are the tomatoes?' },
        { speaker: 'Seller', hindi: 'चालीस रुपये किलो।', roman: 'Chaalees rupaye kilo.', english: 'Forty rupees per kilo.' },
        { speaker: 'Customer', hindi: 'बहुत महँगा है! तीस में दो।', roman: 'Bahut mehnga hai! Tees mein do.', english: 'Too expensive! Give for thirty.' },
        { speaker: 'Seller', hindi: 'नहीं भाई, पैंतीस से कम नहीं होगा।', roman: 'Nahin bhai, paintees se kam nahin hoga.', english: 'No brother, not less than thirty-five.' },
        { speaker: 'Customer', hindi: 'ठीक है, एक किलो दे दो। और आलू भी दो।', roman: 'Theek hai, ek kilo de do. Aur aaloo bhi do.', english: 'Okay, give one kilo. And give potatoes too.' },
        { speaker: 'Seller', hindi: 'और कुछ चाहिए?', roman: 'Aur kuchh chaahiye?', english: 'Anything else needed?' },
        { speaker: 'Customer', hindi: 'बस, कितने हुए?', roman: 'Bas, kitne hue?', english: 'That\'s all, how much total?' },
      ],
      phrases: ['कैसे दिए? = How much? (for things)', 'बहुत महँगा = Too expensive', 'और कुछ चाहिए? = Anything else?', 'कितने हुए? = How much total?']
    },
    {
      id: 'restaurant', title: 'At the Restaurant', titleHindi: 'रेस्तराँ में', icon: '🍽️', level: 2,
      situation: 'Ordering food at a restaurant.',
      dialogue: [
        { speaker: 'Waiter', hindi: 'नमस्ते साहब! क्या लेंगे?', roman: 'Namaste sahab! Kya lenge?', english: 'Hello sir! What will you have?' },
        { speaker: 'You', hindi: 'मेन्यू दिखाइए।', roman: 'Menu dikhaiye.', english: 'Show me the menu.' },
        { speaker: 'Waiter', hindi: 'यह लीजिए। आज की स्पेशल बिरयानी है।', roman: 'Yeh lijiye. Aaj ki special biryani hai.', english: 'Here you go. Today\'s special is biryani.' },
        { speaker: 'You', hindi: 'अच्छा, एक बिरयानी और दो रोटी दे दो।', roman: 'Achcha, ek biryani aur do roti de do.', english: 'Okay, give one biryani and two rotis.' },
        { speaker: 'You', hindi: 'पीने के लिए ठंडा पानी और एक लस्सी।', roman: 'Peene ke liye thanda paani aur ek lassi.', english: 'For drinking, cold water and one lassi.' },
        { speaker: 'Waiter', hindi: 'जी, अभी लाता हूँ।', roman: 'Ji, abhi laata hoon.', english: 'Yes, bringing right away.' },
      ],
      phrases: ['क्या लेंगे? = What will you have?', 'मेन्यू दिखाइए = Show the menu', 'बिल लाइए = Bring the bill']
    },
    {
      id: 'directions', title: 'Asking Directions', titleHindi: 'रास्ता पूछना', icon: '🗺️', level: 2,
      situation: 'You\'re lost and ask a stranger for directions.',
      dialogue: [
        { speaker: 'You', hindi: 'माफ़ कीजिए, रेलवे स्टेशन कहाँ है?', roman: 'Maaf keejiye, railway station kahaan hai?', english: 'Excuse me, where is the railway station?' },
        { speaker: 'Stranger', hindi: 'यहाँ से सीधा जाइए, फिर बाएँ मुड़िए।', roman: 'Yahaan se seedha jaiye, phir baayen mudiye.', english: 'Go straight from here, then turn left.' },
        { speaker: 'You', hindi: 'कितना दूर है?', roman: 'Kitna door hai?', english: 'How far is it?' },
        { speaker: 'Stranger', hindi: 'पाँच मिनट की दूरी पर है।', roman: 'Paanch minute ki doori par hai.', english: 'It\'s five minutes away.' },
        { speaker: 'You', hindi: 'बहुत शुक्रिया!', roman: 'Bahut shukriya!', english: 'Thank you very much!' },
      ],
      phrases: ['सीधा जाइए = Go straight', 'बाएँ मुड़िए = Turn left', 'दाएँ मुड़िए = Turn right', 'कितना दूर? = How far?']
    },
  ],
  3: [
    {
      id: 'hobbies', title: 'Discussing Hobbies', titleHindi: 'शौक के बारे में', icon: '🎨', level: 3,
      situation: 'Talking about hobbies with a friend.',
      dialogue: [
        { speaker: 'A', hindi: 'तुम्हारे शौक क्या हैं?', roman: 'Tumhaare shauk kya hain?', english: 'What are your hobbies?' },
        { speaker: 'B', hindi: 'मुझे किताबें पढ़ना और संगीत सुनना पसंद है। तुम्हें?', roman: 'Mujhe kitaabein padhna aur sangeet sunna pasand hai. Tumhein?', english: 'I like reading books and listening to music. You?' },
        { speaker: 'A', hindi: 'मुझे यात्रा करना और फ़ोटो खींचना पसंद है। कभी दक्षिण भारत गए हो?', roman: 'Mujhe yaatra karna aur photo kheenchna pasand hai. Kabhi dakshin bharat gaye ho?', english: 'I like traveling and photography. Have you ever been to South India?' },
        { speaker: 'B', hindi: 'हाँ, पिछले साल केरल गया था। बहुत सुन्दर जगह है!', roman: 'Haan, pichhle saal Kerala gaya tha. Bahut sundar jagah hai!', english: 'Yes, went to Kerala last year. Very beautiful place!' },
      ],
      phrases: ['शौक = hobby', 'मुझे...पसंद है = I like...', 'कभी...गए हो? = Have you ever been to...?']
    },
  ],
  4: [
    {
      id: 'debate', title: 'Having a Discussion', titleHindi: 'चर्चा करना', icon: '💬', level: 4,
      situation: 'Debating about technology and education.',
      dialogue: [
        { speaker: 'A', hindi: 'मेरे विचार में, तकनीक ने शिक्षा को बहुत बदल दिया है।', roman: 'Mere vichaar mein, takneek ne shiksha ko bahut badal diya hai.', english: 'In my opinion, technology has greatly changed education.' },
        { speaker: 'B', hindi: 'मैं सहमत हूँ, लेकिन कुछ समस्याएँ भी हैं।', roman: 'Main sahmat hoon, lekin kuchh samasyaayein bhi hain.', english: 'I agree, but there are some problems too.' },
        { speaker: 'A', hindi: 'जैसे कि?', roman: 'Jaise ki?', english: 'Such as?' },
        { speaker: 'B', hindi: 'गाँवों में इंटरनेट नहीं है, इसलिए सब लोगों को फ़ायदा नहीं हो रहा।', roman: 'Gaanvon mein internet nahin hai, isliye sab logon ko faayda nahin ho raha.', english: 'There is no internet in villages, so not everyone is benefiting.' },
      ],
      phrases: ['मेरे विचार में = In my opinion', 'मैं सहमत हूँ = I agree', 'मैं असहमत हूँ = I disagree', 'जैसे कि = Such as']
    },
  ],
  5: [
    {
      id: 'philosophy', title: 'Philosophical Chat', titleHindi: 'दार्शनिक बातचीत', icon: '🧠', level: 5,
      situation: 'A deep conversation about life.',
      dialogue: [
        { speaker: 'A', hindi: 'क्या आपको लगता है कि जीवन का कोई निश्चित उद्देश्य है?', roman: 'Kya aapko lagta hai ki jeevan ka koi nishchit uddeshy hai?', english: 'Do you think life has a definite purpose?' },
        { speaker: 'B', hindi: 'यह तो हर व्यक्ति पर निर्भर करता है। मेरा मानना है कि हम अपना उद्देश्य ख़ुद बनाते हैं।', roman: 'Yeh to har vyakti par nirbhar karta hai. Mera maanna hai ki ham apna uddeshy khud banaate hain.', english: 'That depends on each person. I believe we create our own purpose.' },
        { speaker: 'A', hindi: 'बहुत सुन्दर विचार है। कबीर ने भी कहा था — "बुरा जो देखन मैं चला, बुरा न मिलिया कोय।"', roman: 'Bahut sundar vichaar hai. Kabir ne bhi kaha tha — "Bura jo dekhan main chala, bura na miliya koy."', english: 'That\'s a beautiful thought. Kabir also said — "When I went looking for evil, I found none."' },
      ],
      phrases: ['मेरा मानना है = I believe', 'निर्भर करता है = It depends', 'विचार = thought/idea']
    },
  ],
};

export function getConversationsForLevel(level) { return conversations[level] || []; }
