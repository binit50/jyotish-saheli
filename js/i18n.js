/* i18n: every visible string is a [hindi, english] pair. */
(function (JS) {
  'use strict';

  const STR = {
    brand: [`ज्योतिष सहेली`, `Jyotish Saheli`],
    'nav.switch': [`English`, `हिन्दी`],
    'nav.switchLabel': [`Switch to English`, `हिन्दी में बदलें`],
    'nav.home': [`मुख्य पृष्ठ पर जाएँ`, `Go to home page`],

    /* language screen */
    'lang.title': [`भाषा चुनें`, `Choose your language`],
    'lang.hi.sub': [`आगे बढ़ें हिंदी में`, `आगे बढ़ें हिंदी में`],
    'lang.en.sub': [`Continue in English`, `Continue in English`],
    'lang.note': [`आप बाद में ऊपर से भाषा बदल सकते हैं।  You can change the language later.`, `आप बाद में ऊपर से भाषा बदल सकते हैं।  You can change the language later.`],

    /* hero */
    'hero.eyebrow': [`वैदिक ज्योतिष · प्रेम और रिश्ते`, `Vedic astrology · love & relationships`],
    'hero.h1': [`आपके रिश्तों में बार-बार एक जैसी परेशानी क्यों आती है?`, `Why Do You Keep Facing the Same Problems in Relationships?`],
    'hero.sub': [`वैदिक ज्योतिष और आपके जवाबों के आधार पर अपने प्रेम जीवन के पैटर्न को समझिए।`, `Explore your relationship patterns through your answers and traditional Vedic astrology.`],
    'cta.start': [`अपना विश्लेषण शुरू करें`, `Start My Analysis`],
    'hero.note': [`7 सवाल · लगभग 4 मिनट · पहली रीडिंग मुफ़्त`, `7 questions · about 4 minutes · free first reading`],
    'hero.caption': [`उदाहरण कुंडली (चित्रण)। इसमें किसी की ग्रह-स्थिति नहीं है।`, `Sample chart, for illustration. It shows no one's planetary positions.`],
    'art.aria': [`उत्तर भारतीय शैली की कुंडली, चारों ओर 27 नक्षत्रों के निशान और नौ ग्रहों के नाम`, `A North Indian style kundli ringed by 27 nakshatra marks and the nine graha names`],

    /* how it works */
    'how.title': [`आपकी रीडिंग ऐसे बनती है`, `How your reading unfolds`],
    'how.1.t': [`सात सवाल`, `Seven questions`],
    'how.1.b': [`एक स्क्रीन पर एक सवाल, आपके अपने अनुभव से। कोई जवाब सही या ग़लत नहीं है।`, `One question per screen, drawn from your own experience. No answer is right or wrong.`],
    'how.2.t': [`जन्म विवरण`, `Birth details`],
    'how.2.b': [`नाम, जन्म तिथि, समय और स्थान, ताकि आपकी जन्म कुंडली बन सके।`, `Name, date, time and place of birth, so your birth chart can be prepared.`],
    'how.3.t': [`आपकी रीडिंग`, `Your reading`],
    'how.3.b': [`जवाबों से बना रिश्तों का पैटर्न मुफ़्त। पूरी रिपोर्ट ₹199 में।`, `Your relationship pattern is free. The full report is ₹199.`],
    'how.topics': [`सात सवाल इन बातों को छूते हैं`, `The seven questions touch on`],
    'topic.1': [`बार-बार आने वाली परेशानी`, `The problem that repeats`],
    'topic.2': [`लगाव की गति`, `How fast you attach`],
    'topic.3': [`जो अक्सर कम रहता है`, `What is often missing`],
    'topic.4': [`रिश्ता गंभीर होने पर`, `When it gets serious`],
    'topic.5': [`सबसे आम मुश्किल`, `The most common difficulty`],
    'topic.6': [`सबसे बड़ी चिंता`, `Your biggest concern`],
    'topic.7': [`जो आप समझना चाहते हैं`, `What you want to understand`],

    /* free vs full */
    'rep.title': [`मुफ़्त रीडिंग और पूरी रिपोर्ट`, `Free reading and full report`],
    'rep.free': [`मुफ़्त रीडिंग`, `Free reading`],
    'rep.free.1': [`आपके जवाबों से बना रिश्तों का पैटर्न`, `Your relationship pattern, built from your answers`],
    'rep.free.2': [`सरल भाषा में पैटर्न की व्याख्या`, `A plain-language explanation of that pattern`],
    'rep.free.3': [`एक सवाल जिस पर सोचें, और एक छोटा अभ्यास`, `One question to reflect on and one small practice`],
    'rep.free.4': [`कुंडली के शुरुआती संकेत, जब गणना जुड़ जाए`, `Preliminary chart observations, once calculation is connected`],
    'rep.full': [`पूरी रिपोर्ट · ₹199`, `Full report · ₹199`],
    'rep.full.sub': [`आपकी भाषा में सुंदर PDF, नौ भागों में`, `A beautifully formatted PDF in your language, in nine sections`],

    /* trust */
    'trust.title': [`हम कैसे काम करते हैं`, `How we work`],
    'trust.1.t': [`ग्रहों की स्थिति गणना से`, `Positions come from calculation`],
    'trust.1.b': [`ग्रहों की स्थिति खगोलीय गणना इंजन से आती है, AI से नहीं।`, `Planetary positions come from an astronomical calculation engine, never from AI.`],
    'trust.2.t': [`AI सिर्फ़ समझाता है`, `AI only explains`],
    'trust.2.b': [`AI तैयार नतीजों को सरल भाषा में समझाता है। वह ग्रह या योग नहीं गढ़ता।`, `AI explains finished results in plain language. It does not invent positions or combinations.`],
    'trust.3.t': [`कोई डर नहीं, कोई गारंटी नहीं`, `No fear, no guarantees`],
    'trust.3.b': [`हम विवाह, वापसी या किसी और की भावनाओं का वादा नहीं करते, और डराने वाली बातें नहीं कहते।`, `We never promise marriage, reconciliation or what another person feels, and we never use fear.`],
    'trust.4.t': [`परंपरा को परंपरा कहते हैं`, `Tradition is labelled as tradition`],
    'trust.4.b': [`ज्योतिषीय व्याख्या परंपरा पर आधारित है। उसे साबित तथ्य की तरह नहीं पेश किया जाता।`, `Astrological readings are traditional interpretations. They are never presented as established fact.`],
    'trust.5.t': [`आपकी जानकारी`, `Your information`],
    'trust.5.b': [`जन्म विवरण सिर्फ़ आपकी रीडिंग बनाने के लिए इस्तेमाल होता है।`, `Birth details are used only to prepare your reading.`],
    'proto.notice': [`यह प्रोटोटाइप है: गणना, भुगतान और PDF अभी जुड़े नहीं हैं।`, `This is a prototype: calculation, payment and PDF are not connected yet.`],

    'final.title': [`अपने पैटर्न को समझने की शुरुआत कीजिए`, `Begin to understand your pattern`],
    'footer.disc': [`ज्योतिष एक पारंपरिक विद्या है। यह रीडिंग आत्म-चिंतन के लिए है। यह किसी परिणाम की गारंटी नहीं देती और चिकित्सा, कानूनी या मानसिक स्वास्थ्य सलाह का विकल्प नहीं है।`, `Astrology is a traditional discipline. This reading is for self-reflection. It guarantees no outcome and is not medical, legal or mental health advice.`],
    'footer.copy': [`© 2026 ज्योतिष सहेली`, `© 2026 Jyotish Saheli`],

    /* quiz */
    'quiz.q': [`सवाल`, `Question`],
    'quiz.of': [`{n} में से {total}`, `{n} of {total}`],
    'quiz.hint': [`एक विकल्प चुनें`, `Choose one`],
    'btn.back': [`पीछे`, `Back`],
    'btn.continue': [`आगे बढ़ें`, `Continue`],
    'btn.toBirth': [`जन्म विवरण भरें`, `Enter birth details`],
    'btn.home': [`मुख्य पृष्ठ`, `Home`],

    /* birth form */
    'birth.title': [`आपका जन्म विवरण`, `Your birth details`],
    'birth.intro': [`आपकी जन्म कुंडली बनाने के लिए इतनी जानकारी चाहिए। इसे सिर्फ़ आपकी रीडिंग के लिए इस्तेमाल किया जाएगा।`, `This is the minimum needed to prepare your birth chart. It is used only for your reading.`],
    'f.name': [`पूरा नाम`, `Full name`],
    'f.name.ph': [`जैसे: आरती शर्मा`, `For example: Aarti Sharma`],
    'f.dob': [`जन्म तिथि`, `Date of birth`],
    'f.tob': [`जन्म का सही समय`, `Exact birth time`],
    'f.tob.hint': [`माँ, जन्म प्रमाण-पत्र या अस्पताल के रिकॉर्ड से पूछ सकते हैं।`, `A parent, your birth certificate or hospital records may have it.`],
    'f.unknown': [`मुझे जन्म का सही समय नहीं पता`, `I don't know my exact birth time`],
    'f.approx': [`अनुमानित समय (वैकल्पिक)`, `Approximate time (optional)`],
    'approx.none': [`पता नहीं`, `Not sure`],
    'approx.morning': [`सुबह (सूर्योदय से दोपहर तक)`, `Morning (sunrise to noon)`],
    'approx.afternoon': [`दोपहर से शाम तक`, `Afternoon (noon to sunset)`],
    'approx.evening': [`शाम से रात तक`, `Evening (sunset to midnight)`],
    'approx.night': [`रात से सुबह तक`, `Night (midnight to sunrise)`],
    'f.place': [`जन्म स्थान`, `Birthplace`],
    'f.place.ph': [`शहर, राज्य (जैसे: जयपुर, राजस्थान)`, `City, state (for example: Jaipur, Rajasthan)`],
    'f.place.hint': [`स्थान से अक्षांश, देशांतर और समय-क्षेत्र तय होता है।`, `The place sets latitude, longitude and time zone.`],
    'limits.title': [`सही समय के बिना क्या सीमित रहेगा`, `What is limited without the exact time`],
    'limits.body': [`जन्म का सही समय न हो तो लग्न (उदय होती राशि) भरोसे से नहीं निकल सकता। इससे भाव-आधारित बातें, जैसे पंचम और सप्तम भाव, और नवांश (D9) अधूरे या अनिश्चित रहेंगे। चंद्र और शुक्र की राशि अक्सर फिर भी देखी जा सकती है। चंद्रमा एक दिन में लगभग 13° चलता है, इसलिए जिस दिन चंद्रमा राशि बदलता है, उस दिन उसकी राशि पक्की नहीं होगी।`, `Without the exact time, the lagna (rising sign) cannot be found reliably. House-based readings, such as the 5th and 7th houses, and the Navamsa (D9) will be incomplete or uncertain. The Moon and Venus signs can often still be read. The Moon moves about 13° a day, so if it changes sign on your birth date, its sign cannot be fixed.`],
    'why.title': [`यह जानकारी क्यों चाहिए`, `Why we ask for this`],
    'why.1': [`जन्म तिथि, समय और स्थान से ग्रहों की स्थिति और लग्न की गणना होती है।`, `Date, time and place are what planetary positions and the lagna are calculated from.`],
    'why.2': [`नाम सिर्फ़ आपकी रीडिंग में आपको संबोधित करने के लिए है।`, `Your name is used only to address you in your reading.`],
    'why.3': [`इस प्रोटोटाइप में यह जानकारी कहीं भेजी या सहेजी नहीं जाती।`, `In this prototype, this information is not sent or saved anywhere.`],
    'f.consent': [`मैं सहमत हूँ कि मेरा जन्म विवरण सिर्फ़ मेरी रीडिंग बनाने के लिए इस्तेमाल हो।`, `I agree that my birth details are used only to prepare my reading.`],
    'btn.prepare': [`मेरी रीडिंग तैयार करें`, `Prepare My Reading`],
    'err.name': [`कृपया अपना नाम लिखें।`, `Please enter your name.`],
    'err.dob': [`कृपया सही जन्म तिथि चुनें।`, `Please choose a valid date of birth.`],
    'err.dobFuture': [`जन्म तिथि आज से पहले की होनी चाहिए।`, `Date of birth must be before today.`],
    'err.tob': [`कृपया जन्म का समय भरें, या “सही समय नहीं पता” चुनें।`, `Please enter your birth time, or tick “I don't know my exact birth time”.`],
    'err.place': [`कृपया जन्म स्थान लिखें (शहर और राज्य)।`, `Please enter your birthplace (city and state).`],
    'err.consent': [`आगे बढ़ने के लिए सहमति ज़रूरी है।`, `Your agreement is needed to continue.`],
    'err.summary': [`कृपया लाल निशान वाले खाने ठीक करें।`, `Please fix the highlighted fields.`],

    /* analysis */
    'an.title': [`आपकी रीडिंग तैयार हो रही है`, `Preparing your reading`],
    'an.1': [`आपके जवाब समझे जा रहे हैं`, `Understanding your answers`],
    'an.2': [`आपकी जन्म कुंडली तैयार हो रही है`, `Preparing your birth chart`],
    'an.3': [`संबंधित ग्रह-स्थितियों का विश्लेषण`, `Analysing relevant planetary positions`],
    'an.4': [`आपकी रीडिंग तैयार हो रही है`, `Preparing your personalised reading`],
    'an.st.done': [`पूरा`, `Done`],
    'an.st.server': [`सर्वर चाहिए`, `Needs server`],
    'an.st.run': [`जारी`, `In progress`],
    'an.st.wait': [`प्रतीक्षा`, `Waiting`],
    'an.note': [`डेमो: असली संस्करण में कुंडली और ग्रह-स्थितियों के चरण हमारे सर्वर पर चलेंगे। यहाँ कोई ज्योतिषीय गणना नहीं हुई। रीडिंग सिर्फ़ आपके जवाबों से बनी है।`, `Demo: in the live version the chart and planetary steps run on our server. No astrological calculation was done here. Your reading is built from your answers only.`],
    'btn.viewReading': [`मेरी रीडिंग देखें`, `View My Reading`],

    /* result */
    'res.title': [`{name}, आपके रिश्तों का पैटर्न`, `{name}, your relationship pattern`],
    'res.eyebrow': [`आपकी मुफ़्त रीडिंग`, `Your free reading`],
    'res.second': [`आपके जवाबों में एक दूसरी धारा भी दिखती है: {short}।`, `A second thread also runs through your answers: {short}.`],
    'res.answers': [`आपके अपने शब्दों में`, `In your own words`],
    'res.a1': [`जो बार-बार दोहराता है`, `What keeps repeating`],
    'res.a3': [`जो अक्सर कम रहा`, `What is often missing`],
    'res.a4': [`रिश्ता गंभीर होने पर`, `When it gets serious`],
    'res.mix': [`आपके पैटर्न का मिश्रण`, `Your pattern mix`],
    'res.mix.sub': [`सिर्फ़ आपके जवाबों से। यह कुंडली की गणना नहीं है।`, `From your answers only. This is not a chart calculation.`],
    'res.reflect': [`अपने आप से एक सवाल`, `A question to sit with`],
    'res.practice': [`एक छोटा अभ्यास`, `One small practice`],
    'res.trad': [`परंपरा के अनुसार`, `Traditional reading`],
    'chart.title': [`कुंडली के शुरुआती संकेत`, `Preliminary chart observations`],
    'chart.pill.off': [`गणना जुड़ी नहीं है`, `Calculation not connected`],
    'chart.pill.on': [`गणना इंजन से`, `From calculation engine`],
    'chart.lagna': [`लग्न`, `Ascendant (lagna)`],
    'chart.moon': [`चंद्र राशि और नक्षत्र`, `Moon sign and nakshatra`],
    'chart.venus': [`शुक्र की राशि`, `Venus sign`],
    'chart.h7': [`सप्तम भाव`, `7th house`],
    'chart.off': [`असली संस्करण में यहाँ आपकी जन्म-जानकारी से गणना किए गए एक-दो संकेत दिखेंगे। इस प्रोटोटाइप में कोई ग्रह-स्थिति नहीं निकाली गई, इसलिए हम कोई अनुमान नहीं दिखा रहे।`, `In the live version, one or two observations calculated from your birth details appear here. This prototype calculates no planetary positions, so it shows no guesses.`],
    'chart.noTime': [`आपने जन्म का सही समय नहीं दिया, इसलिए लग्न और भाव-आधारित संकेत सीमित रहेंगे। चंद्र और शुक्र के संकेत अक्सर फिर भी मिल सकते हैं।`, `You did not give an exact birth time, so the lagna and house-based observations will be limited. Moon and Venus observations can often still be given.`],
    'focus.title': [`आपने जो समझना चाहा, पूरी रिपोर्ट उसे कैसे देखेगी`, `How the full report will look at what you asked`],
    'focus.chose': [`आपका चुनाव`, `You chose`],
    'full.title': [`पूरी रिपोर्ट`, `Your full report`],
    'full.sub': [`आपकी भाषा में सुंदर PDF, नौ भागों में।`, `A beautifully formatted PDF in your language, in nine sections.`],
    'cta.full': [`पूरी रिपोर्ट प्राप्त करें – ₹199`, `Get Full Report – ₹199`],
    'cta.demoNote': [`डेमो बटन: अभी कोई भुगतान नहीं लिया जाएगा।`, `Demo button: no payment is taken.`],
    'btn.edit': [`जवाब बदलें`, `Edit my answers`],
    'btn.restart': [`फिर से शुरू करें`, `Start over`],
    'res.disc': [`यह रीडिंग परंपरा और आपके अपने जवाबों पर आधारित है, और आत्म-चिंतन के लिए है। यह किसी रिश्ते के परिणाम, विवाह या किसी और की भावनाओं की भविष्यवाणी नहीं करती।`, `This reading is based on tradition and your own answers, and is meant for self-reflection. It does not predict a relationship's outcome, marriage, or what another person feels.`],
    'locked': [`पूरी रिपोर्ट में`, `In the full report`],

    /* modal */
    'modal.title': [`यह डेमो बटन है`, `This is a demo button`],
    'modal.body': [`इस प्रोटोटाइप में भुगतान, रिपोर्ट बनाना और ईमेल अभी जुड़े नहीं हैं। कोई राशि नहीं ली गई है और कोई रिपोर्ट नहीं बनी है।`, `In this prototype, payment, report generation and email are not connected yet. No money was taken and no report was created.`],
    'modal.flow': [`असली संस्करण में क्रम`, `The planned flow in the live version`],
    'modal.f1': [`सर्वर Razorpay ऑर्डर बनाता है, राशि सर्वर तय करता है`, `The server creates a Razorpay order and fixes the amount`],
    'modal.f2': [`आप Razorpay पर भुगतान करते हैं`, `You pay on Razorpay`],
    'modal.f3': [`सर्वर भुगतान के हस्ताक्षर की जाँच करता है`, `The server verifies the payment signature`],
    'modal.f4': [`गणना इंजन आपकी कुंडली निकालता है`, `The calculation engine computes your chart`],
    'modal.f5': [`AI इन नतीजों को आपकी भाषा में समझाता है`, `AI explains those results in your language`],
    'modal.f6': [`PDF बनती है और आपके ईमेल पर भेजी जाती है`, `The PDF is built and emailed to you`],
    'modal.close': [`ठीक है`, `Got it`]
  };

  let lang = 'en';

  JS.i18n = {
    get lang() { return lang; },
    setLang(l) {
      lang = l === 'hi' ? 'hi' : 'en';
      document.documentElement.lang = lang;
    },
    /* Look up a key. Callers must escape any user text passed in vars. */
    t(key, vars) {
      const pair = STR[key];
      if (!pair) { console.warn('Missing string:', key); return key; }
      let s = pair[lang === 'hi' ? 0 : 1];
      if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
      return s;
    },
    pick(pair) { return pair[lang === 'hi' ? 0 : 1]; },
    /* Devanagari digits, used only inside the decorative chart. */
    digits(n) {
      return lang === 'hi' ? String(n).replace(/\d/g, d => '०१२३४५६७८९'[d]) : String(n);
    }
  };
})(window.JS = window.JS || {});
