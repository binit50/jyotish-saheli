/* Questionnaire, pattern copy and report outline. Pairs are [hindi, english].
   Option weights (w) feed four relationship themes. Question 7 sets the report focus. */
(function (JS) {
  'use strict';

  const THEMES = ['attach', 'guard', 'voice', 'steady'];

  const QUESTIONS = [
    {
      id: 'q1',
      q: [`रिश्तों में आपको सबसे ज़्यादा किस तरह की परेशानी बार-बार झेलनी पड़ी है?`, `Which problem have you faced again and again in your relationships?`],
      options: [
        { id: 'a', w: { attach: 3 }, l: [`रिश्ते में मेरी तरफ़ से कोशिश ज़्यादा होती है, सामने से कम`, `I put in more effort than the other person does`] },
        { id: 'b', w: { guard: 3 }, l: [`शुरुआत अच्छी होती है, फिर सामने वाला धीरे-धीरे दूर हो जाता है`, `It starts well, then the other person slowly pulls away`] },
        { id: 'c', w: { voice: 3 }, l: [`हम एक-दूसरे की बातें और चुप्पी ग़लत समझ लेते हैं`, `We misread each other's words and silences`] },
        { id: 'd', w: { steady: 3 }, l: [`रिश्ता किसी साफ़ फ़ैसले तक पहुँचता ही नहीं`, `The relationship never reaches a clear decision`] },
        { id: 'e', w: { steady: 2, guard: 1 }, l: [`परिवार, समय या हालात बार-बार बीच में आ जाते हैं`, `Family, timing or circumstances keep getting in the way`] }
      ]
    },
    {
      id: 'q2',
      q: [`किसी के लिए आप भावनात्मक रूप से कितनी जल्दी जुड़ जाते हैं?`, `How quickly do you become emotionally attached to someone?`],
      options: [
        { id: 'a', w: { attach: 3 }, l: [`कुछ ही दिनों में गहरा लगाव महसूस होने लगता है`, `Within days, I feel a deep connection`] },
        { id: 'b', w: { steady: 2 }, l: [`कुछ हफ़्तों की लगातार बातचीत के बाद`, `After a few weeks of steady contact`] },
        { id: 'c', w: { guard: 3 }, l: [`धीरे-धीरे। भरोसा बनने में महीने लग जाते हैं`, `Slowly. Trust takes me months`] },
        { id: 'd', w: { attach: 1, guard: 2 }, l: [`कभी बहुत जल्दी, और फिर मन में दूरी बनाने की इच्छा आ जाती है`, `Sometimes very fast, and then I feel a pull to create distance`] }
      ]
    },
    {
      id: 'q3',
      q: [`आपके पिछले रिश्तों में अक्सर क्या कम रहा है?`, `What has often been missing in your past relationships?`],
      options: [
        { id: 'a', w: { guard: 3 }, l: [`भावनात्मक सुरक्षा का एहसास`, `A sense of emotional safety`] },
        { id: 'b', w: { voice: 3 }, l: [`खुलकर और ईमानदारी से बातचीत`, `Open and honest conversation`] },
        { id: 'c', w: { steady: 3 }, l: [`लगातार साथ और भरोसा`, `Consistency and reliability`] },
        { id: 'd', w: { attach: 3 }, l: [`कद्र और अपनापन`, `Feeling valued and chosen`] },
        { id: 'e', w: { steady: 2, voice: 1 }, l: [`जीवन की एक जैसी दिशा`, `A shared direction in life`] }
      ]
    },
    {
      id: 'q4',
      q: [`जब आप किसी के बारे में गंभीर होने लगते हैं, तो आमतौर पर क्या होता है?`, `What usually happens when you start getting serious about someone?`],
      options: [
        { id: 'a', w: { attach: 3 }, l: [`बेचैनी बढ़ती है और बार-बार भरोसा चाहिए होता है`, `I get anxious and need frequent reassurance`] },
        { id: 'b', w: { guard: 3 }, l: [`दबाव लगता है और थोड़ी जगह चाहिए होती है`, `I feel pressure and need some space`] },
        { id: 'c', w: { voice: 3 }, l: [`मन में बहुत कुछ चलता रहता है, पर कहना मुश्किल लगता है`, `I overthink, but find it hard to say what I feel`] },
        { id: 'd', w: { steady: 3 }, l: [`आगे की योजना बनने लगती है और सामने से भी वही उम्मीद रहती है`, `I start planning ahead and hope the other person does too`] },
        { id: 'e', w: { guard: 2, steady: 1 }, l: [`यह सवाल उठता है कि यह इंसान सच में मेरे लिए सही है या नहीं`, `I begin to question whether this person is truly right for me`] }
      ]
    },
    {
      id: 'q5',
      q: [`आपके रिश्तों में सबसे ज़्यादा किस तरह की कठिनाई आती है?`, `What kind of difficulty appears most often in your relationships?`],
      options: [
        { id: 'a', w: { voice: 3 }, l: [`छोटी बातों पर बहस या खटास`, `Arguments over small things`] },
        { id: 'b', w: { guard: 2, voice: 1 }, l: [`लंबी चुप्पी या उलझे हुए संकेत`, `Long silences or mixed signals`] },
        { id: 'c', w: { steady: 3 }, l: [`रिश्ते और शादी को लेकर अलग-अलग उम्मीदें`, `Different expectations about commitment and marriage`] },
        { id: 'd', w: { attach: 3 }, l: [`देना ज़्यादा, मिलना कम`, `Giving more than I receive`] },
        { id: 'e', w: { attach: 1, guard: 2 }, l: [`पुराने रिश्ते का असर नए रिश्ते पर पड़ना`, `An old relationship still affecting a new one`] }
      ]
    },
    {
      id: 'q6',
      q: [`प्रेम और रिश्तों को लेकर आपकी सबसे बड़ी चिंता क्या है?`, `What is your biggest concern about love and relationships?`],
      options: [
        { id: 'a', w: { guard: 3 }, l: [`फिर से दिल टूट जाना`, `Being hurt again`] },
        { id: 'b', w: { voice: 2, attach: 1 }, l: [`कोई ऐसा न मिलना जो मुझे सच में समझे`, `Never finding someone who truly understands me`] },
        { id: 'c', w: { steady: 3 }, l: [`उम्र और समय निकलता जा रहा है`, `Time is passing and I feel the pressure`] },
        { id: 'd', w: { attach: 2, guard: 1 }, l: [`रिश्ते में ख़ुद को खो देना`, `Losing myself inside a relationship`] },
        { id: 'e', w: { steady: 2, guard: 1 }, l: [`ग़लत इंसान चुन लेना`, `Choosing the wrong person`] }
      ]
    },
    {
      id: 'q7',
      focus: true,
      q: [`अपने प्रेम जीवन के बारे में आप सबसे ज़्यादा क्या समझना चाहते हैं?`, `What do you most want to understand about your love life?`],
      options: [
        { id: 'pattern', l: [`एक जैसी परिस्थितियाँ बार-बार क्यों लौटती हैं`, `Why similar situations keep returning`] },
        { id: 'self', l: [`मेरा भावनात्मक स्वभाव कैसा है`, `What my emotional nature is like`] },
        { id: 'love', l: [`रिश्ते में मेरा प्रेम कैसा दिखता है और मुझे क्या चाहिए`, `How I love, and what I need in a relationship`] },
        { id: 'time', l: [`रिश्ते में प्रतिबद्धता का समय और मेरी तैयारी`, `Timing and readiness for commitment`] },
        { id: 'comm', l: [`रिश्ते में अपनी बात बेहतर ढंग से कैसे कहें`, `How to say what I mean more clearly`] }
      ]
    }
  ];

  const THEME_LABEL = {
    attach: [`लगाव और देना`, `Attachment and giving`],
    guard: [`सुरक्षा और दूरी`, `Safety and distance`],
    voice: [`कहना और समझना`, `Expression and understanding`],
    steady: [`स्थिरता और दिशा`, `Steadiness and direction`]
  };

  const PATTERNS = {
    attach: {
      name: [`खुले दिल से निभाने वाला मन`, `The Open-Hearted Giver`],
      short: [`जल्दी जुड़ने और ज़्यादा निभाने की प्रवृत्ति`, `a tendency to bond early and give more`],
      summary: [
        `आपके जवाब बताते हैं कि आप रिश्तों में जल्दी और गहराई से जुड़ते हैं और निभाने में पहल करते हैं। जब सामने से उतना जवाब नहीं मिलता, तो अनदेखा होने का एहसास चुपचाप जमा होता जाता है। पैटर्न अक्सर यह बनता है: ज़्यादा देना, कद्र की कमी महसूस करना, फिर और ज़्यादा कोशिश करना।`,
        `Your answers suggest you bond early and deeply, and you tend to be the one who shows up first. When the other person does not respond in kind, a feeling of being overlooked builds quietly. The loop often looks like this: give more, feel unvalued, then try even harder.`
      ],
      reflect: [`अगर आप कुछ हफ़्ते अपनी कोशिश आधी कर दें, तो रिश्ते में क्या दिखेगा? उससे आपको क्या पता चलेगा?`, `If you gave half the effort for a few weeks, what would you notice about the relationship? What would that tell you?`],
      practice: [`किसी रिश्ते में पूरी तरह उतरने से पहले देखें कि सामने वाला बिना कहे भी कितनी बार पहल करता है।`, `Before investing fully, notice how often the other person takes initiative without being asked.`],
      trad: [`परंपरा में शुक्र और चंद्र को लगाव और भावनात्मक ज़रूरतों से जोड़कर देखा जाता है।`, `Traditionally, Venus and the Moon are read for attachment and emotional needs.`]
    },
    guard: {
      name: [`सँभलकर चलने वाला मन`, `The Careful Heart`],
      short: [`सुरक्षा के लिए दूरी बनाने की प्रवृत्ति`, `a tendency to create distance for safety`],
      summary: [
        `आपके जवाब बताते हैं कि आप भरोसा धीरे बनाते हैं, और जब रिश्ता गहरा होने लगता है तो भीतर से जगह की ज़रूरत उठती है। यह अक्सर किसी पुरानी चोट या सुरक्षा की चाह से जुड़ा होता है। पैटर्न यह बन सकता है: नज़दीकी बढ़ना, असुरक्षित लगना, थोड़ा पीछे हटना, और सामने वाले का भी दूर होने लगना।`,
        `Your answers suggest you build trust slowly, and when closeness deepens, a need for space rises from within. This often connects to an earlier hurt or a strong wish for safety. The loop can look like this: closeness grows, you feel exposed, you step back a little, and the other person drifts too.`
      ],
      reflect: [`जब आपको दूरी चाहिए होती है, तब आप असल में किस चीज़ से ख़ुद को बचा रहे होते हैं?`, `When you need distance, what exactly are you trying to protect yourself from?`],
      practice: [`चुपचाप पीछे हटने की जगह एक वाक्य कहकर देखें: “मुझे थोड़ा समय चाहिए, फिर हम बात करेंगे।”`, `Instead of withdrawing silently, try one sentence: “I need a little time, and then I want to talk.”`],
      trad: [`परंपरा में चंद्रमा को मन की सुरक्षा से और शनि को दूरी व सावधानी से जोड़ा जाता है।`, `Traditionally, the Moon is read for emotional security, and Saturn for distance and caution.`]
    },
    voice: {
      name: [`अनकही ज़रूरतों वाला मन`, `The Unspoken Need`],
      short: [`भावनाओं को शब्द देने में कठिनाई`, `difficulty putting feelings into words`],
      summary: [
        `आपके जवाब बताते हैं कि आपके भीतर बहुत कुछ चलता है, पर उसे शब्द देना मुश्किल लगता है। सामने वाला संकेतों से अंदाज़ा लगाता है और कई बार ग़लत समझ लेता है। पैटर्न यह बन सकता है: कम कहना, ग़लतफ़हमी, खटास, और फिर और चुप हो जाना।`,
        `Your answers suggest a lot goes on inside you, yet finding words for it feels hard. The other person guesses from hints and sometimes guesses wrong. The loop can look like this: say little, get misunderstood, feel tension, then say even less.`
      ],
      reflect: [`वह एक बात क्या है जो आप अक्सर सोचते हैं पर कहते नहीं? उसे कहना कितना जोखिम भरा लगता है?`, `What is the one thing you often think but rarely say? What feels risky about saying it?`],
      practice: [`अगली बार अपनी बात एक वाक्य में कहें, जो “मुझे ऐसा लगा क्योंकि…” से शुरू हो।`, `Next time, say it in one sentence that starts with “I felt this because…”`],
      trad: [`परंपरा में बुध को वाणी और संवाद से, और चंद्रमा को भावनाओं से जोड़कर देखा जाता है।`, `Traditionally, Mercury is read for speech and communication, and the Moon for feeling.`]
    },
    steady: {
      name: [`साफ़ दिशा की तलाश`, `The Seeker of Clarity`],
      short: [`साफ़ दिशा और स्थिरता की चाह`, `a wish for clarity and steadiness`],
      summary: [
        `आपके जवाब बताते हैं कि आप रिश्ते में स्थिरता और साफ़ दिशा चाहते हैं। जब सामने वाले की उम्मीदें, समय या हालात अलग होते हैं, तो रिश्ता अधर में रह जाता है। पैटर्न यह बन सकता है: जल्दी उम्मीद बाँधना, बात साफ़ न होना, इंतज़ार, और फिर थकान।`,
        `Your answers suggest you want steadiness and a clear direction in a relationship. When the other person's expectations, timing or circumstances differ, things stay in limbo. The loop can look like this: hope early, leave things unclear, wait, then feel worn out.`
      ],
      reflect: [`रिश्ते की शुरुआत में ही कौन-सी एक बात साफ़ कर ली जाए तो बाद की उलझन कम होगी?`, `What one thing could you clarify early on that would save you confusion later?`],
      practice: [`तीन-चार मुलाक़ातों के बाद शांति से पूछें: “आप इस रिश्ते से क्या चाहते हैं?”`, `After a few meetings, ask calmly: “What are you looking for in this?”`],
      trad: [`परंपरा में सप्तम भाव को साझेदारी से और दशा-काल को रिश्तों के समय से जोड़ा जाता है।`, `Traditionally, the 7th house is read for partnership, and dasha periods for timing.`]
    }
  };

  /* What the full report will examine, by the visitor's Q7 choice. Traditional associations only. */
  const FOCUS = {
    pattern: {
      title: [`एक जैसी परिस्थितियाँ क्यों लौटती हैं`, `Why similar situations return`],
      body: [`पूरी रिपोर्ट में सप्तम भाव, उसके स्वामी, शुक्र और राहु-केतु की धुरी को देखा जाएगा। परंपरा में इन्हें रिश्तों के दोहराए जाने वाले विषयों से जोड़ा जाता है।`, `The full report looks at the 7th house and its lord, Venus, and the Rahu–Ketu axis. Tradition reads these for recurring relationship themes.`],
      needsTime: true
    },
    self: {
      title: [`आपका भावनात्मक स्वभाव`, `Your emotional nature`],
      body: [`पूरी रिपोर्ट में चंद्र राशि, चंद्र का नक्षत्र और चंद्रमा का भाव देखा जाएगा। परंपरा में चंद्रमा को मन और भावनाओं का कारक माना जाता है।`, `The full report looks at your Moon sign, its nakshatra and the house it sits in. Tradition treats the Moon as the significator of mind and feeling.`],
      needsTime: false
    },
    love: {
      title: [`आप कैसे प्रेम करते हैं और आपको क्या चाहिए`, `How you love and what you need`],
      body: [`पूरी रिपोर्ट में शुक्र की राशि, भाव और नक्षत्र के साथ पंचम भाव देखा जाएगा। परंपरा में शुक्र को प्रेम का और पंचम भाव को रोमांस का भाव माना जाता है।`, `The full report looks at Venus by sign, house and nakshatra, along with the 5th house. Tradition links Venus with love and the 5th house with romance.`],
      needsTime: true
    },
    time: {
      title: [`प्रतिबद्धता का समय और तैयारी`, `Timing and readiness for commitment`],
      body: [`पूरी रिपोर्ट में सप्तम भाव के स्वामी और विंशोत्तरी दशा-काल देखे जाएँगे। यह परंपरागत दृष्टि है। इससे किसी घटना की गारंटी नहीं मिलती।`, `The full report looks at the 7th lord and the Vimshottari dasha periods. This is a traditional lens. It does not guarantee any event.`],
      needsTime: true
    },
    comm: {
      title: [`अपनी बात बेहतर ढंग से कहना`, `Saying what you mean more clearly`],
      body: [`पूरी रिपोर्ट में बुध, उसका चंद्र से संबंध और वाणी का द्वितीय भाव देखा जाएगा। परंपरा में बुध को संवाद का कारक माना जाता है।`, `The full report looks at Mercury, its link with the Moon, and the 2nd house of speech. Tradition treats Mercury as the significator of communication.`],
      needsTime: true
    }
  };

  const REPORT_SECTIONS = [
    { t: [`आपका रिश्तों का पैटर्न`, `Your Relationship Pattern`], d: [`आपके जवाबों का विस्तृत सार`, `A detailed synthesis of your answers`] },
    { t: [`बार-बार आने वाली चुनौतियाँ`, `Repeated Relationship Challenges`], d: [`हर चुनौती के पीछे का चक्र`, `The cycle behind each challenge`] },
    { t: [`वैदिक जन्म कुंडली विश्लेषण`, `Vedic Birth Chart Analysis`], d: [`लग्न, राशियाँ और भावों की स्थिति`, `Lagna, signs and house placements`] },
    { t: [`शुक्र और चंद्र विश्लेषण`, `Venus and Moon Analysis`], d: [`प्रेम और भावनाओं के कारक`, `The significators of love and feeling`] },
    { t: [`पंचम और सप्तम भाव`, `Fifth House and Seventh House`], d: [`रोमांस और साझेदारी के भाव`, `The houses of romance and partnership`] },
    { t: [`नवांश D9 संकेत`, `Navamsa D9 Insights`], d: [`जहाँ जन्म का सही समय उपलब्ध हो`, `Where an exact birth time is available`] },
    { t: [`ग्रहों के प्रमुख योग`, `Relevant Planetary Combinations`], d: [`गणना से मिले योग, परंपरा के संदर्भ के साथ`, `Combinations found by calculation, with traditional context`] },
    { t: [`भावनात्मक प्रवृत्तियाँ और चिंतन`, `Emotional Tendencies and Reflections`], d: [`स्वयं को समझने के लिए सवाल`, `Questions for understanding yourself`] },
    { t: [`व्यावहारिक मार्गदर्शन`, `Practical Relationship Guidance`], d: [`रोज़मर्रा में अपनाने योग्य छोटे कदम`, `Small steps to use in daily life`] }
  ];

  /* Pure helpers (no DOM), so they can be tested in Node. */
  function scoreAnswers(answers) {
    const s = { attach: 0, guard: 0, voice: 0, steady: 0 };
    QUESTIONS.forEach(q => {
      if (q.focus) return;
      const opt = q.options.find(o => o.id === answers[q.id]);
      if (opt) Object.keys(opt.w).forEach(k => { s[k] += opt.w[k]; });
    });
    return s;
  }

  function summarize(answers) {
    const scores = scoreAnswers(answers);
    const ranked = THEMES.slice().sort((a, b) => scores[b] - scores[a]);
    const top = ranked[0];
    const second = scores[ranked[1]] >= scores[top] * 0.5 && scores[ranked[1]] > 0 ? ranked[1] : null;
    const max = Math.max.apply(null, THEMES.map(k => scores[k])) || 1;
    return { scores, top, second, mix: THEMES.map(k => ({ k, ratio: scores[k] / max })) };
  }

  function validateBirth(b, todayISO) {
    const e = {};
    if (!b.name.trim()) e.name = 'err.name';
    if (!b.dob || b.dob < '1900-01-01') e.dob = 'err.dob';
    else if (b.dob >= todayISO) e.dob = 'err.dobFuture';
    if (!b.unknownTime && !b.tob) e.tob = 'err.tob';
    if (b.place.trim().length < 3) e.place = 'err.place';
    if (!b.consent) e.consent = 'err.consent';
    return e;
  }

  JS.content = { THEMES, QUESTIONS, THEME_LABEL, PATTERNS, FOCUS, REPORT_SECTIONS, scoreAnswers, summarize, validateBirth };
})(window.JS = window.JS || {});
