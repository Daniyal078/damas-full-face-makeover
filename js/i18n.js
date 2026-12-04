/* ===== EDIT HERE ===== */
/* No price is shown on this page. Only the Tabby / Tamara instalment message appears. */
window.OFFER = { price: null };

/* All page copy (English + Arabic). */
window.T = {
  en: {
    langLabel: 'العربية', waAria: 'Chat on WhatsApp', callAria: 'Call Damas Medical Center', trustAria: 'Why Damas',
    bookShort: 'Book now', bookCta: 'Book my consultation', waCta: 'Chat on WhatsApp', waShort: 'WhatsApp', stickyBook: 'Book my makeover',
    offerName: 'Full Face Makeover', aed: 'AED', pricePh: '[PRICE]',
    instalGeneric: 'Pay in instalments with Tabby, Tamara or ToothPay', instalTpl: 'Or split into 4 payments of AED {x}',
    priceNoteTpl: 'Full Face Makeover · AED {p} · or 4 × AED {x}', priceNoteGeneric: 'Full Face Makeover · instalments with Tabby, Tamara or ToothPay',
    waMsg: "Hi, I'm interested in the Full Face Makeover package",
    hoursShort: 'Sat–Thu 9 AM–10 PM · Fri 12 PM–10 PM',
    hero: {
      h1a: 'Look as rested as you feel.', h1b: 'One plan for your whole face.',
      sub: 'Softer lines, restored volume and a renewed glow, planned together by a dermatology specialist in one consultation.'
    },
    map: {
      aria: 'Face map of the areas the Full Face Makeover can treat', legendAria: 'Show areas by treatment',
      hint: 'Your doctor confirms your exact plan at consultation.', prompt: 'Tap a treatment to see where it works',
      forehead: 'Forehead lines', frown: 'Frown lines', crows: 'Crow’s feet', undereye: 'Under-eyes',
      cheeks: 'Cheek volume', smile: 'Smile lines', lips: 'Lips', jaw: 'Jawline', glow: 'Glow & texture'
    },
    layers: {
      relax:   { name: 'Relax',   short: 'Anti-wrinkle', treat: 'Anti-wrinkle injections', text: 'Relaxes the muscles behind expression lines to smooth the forehead, frown lines and crow’s feet.', time: 'Lasts about 3–6 months' },
      restore: { name: 'Restore', short: 'Filler', treat: 'Dermal fillers', text: 'Hyaluronic acid restores lost volume and definition in the cheeks, lips, smile lines and jawline.', time: 'Lasts about 6–18 months' },
      renew:   { name: 'Renew',   short: 'Rejuvenation', treat: 'Skin rejuvenation injections', text: 'Skin boosters hydrate deeply and support collagen for brighter, firmer, more even skin and fresher under-eyes.', time: 'About 3–6 months, often as a series' }
    },
    trust: { a: '20 years of experience', b: 'Dermatology specialist', c: 'Three treatments, one plan', d: 'Natural-looking approach', e: 'Instalments with Tabby, Tamara & ToothPay', f: 'Al Majaz, Sharjah Corniche' },
    pain: {
      eyebrow: 'Sound familiar?', title: 'When your face looks more tired than you feel',
      p1t: 'Lines that stay after you stop frowning', p1d: 'Forehead and frown lines make you look stressed, even when you’re relaxed.',
      p2t: 'A tired look around the eyes', p2d: 'Crow’s feet and under-eye hollows that concealer can’t hide.',
      p3t: 'Lost volume and definition', p3d: 'Flatter cheeks, deeper smile lines and a softer jawline than you remember.',
      p4t: 'Dull, dehydrated skin', p4d: 'Skin that has lost its glow, with uneven tone and fine lines.',
      close: 'Not one treatment. One plan for your whole face.'
    },
    method: {
      eyebrow: 'The method', title: 'Three treatments that work better together',
      intro: 'Treating one area alone can leave the rest of your face looking unbalanced. The Full Face Makeover plans all three layers at once, so your result looks even and natural.',
      note: 'How long results last varies by product and from person to person.'
    },
    gallery: {
      eyebrow: 'Real results', title: 'Before and after', prev: 'Previous case', next: 'Next case',
      before: 'Before', after: 'After', slot: 'Photo slot', case: 'Case', tag: 'Full Face Makeover', tags: { lips: 'Lip filler', forehead: 'Anti-wrinkle · forehead', jaw: 'Jawline & chin filler' },
      disclaimer: 'Results vary from person to person. Before & after images are shown with the patients’ written consent.'
    },
    offer: {
      positioning: 'A complete, balanced refresh for your face, planned and treated by one specialist.',
      forTitle: 'Who it’s for',
      forText: 'Adults who notice expression lines, lost volume or dull skin and want a natural refresh without surgery. Your doctor confirms suitability at consultation.',
      inclTitle: 'What’s included',
      incl: ['Consultation with a dermatology specialist', 'Your personal face map and treatment plan', 'Anti-wrinkle injections for the forehead, frown lines and crow’s feet', 'Hyaluronic acid dermal filler: [X] ml', 'One skin rejuvenation injection session', 'Follow-up review visit'],
      priceKicker: 'Your personal plan, with flexible payment', fine: 'Your treatment plan and price are confirmed at consultation, before you commit.'
    },
    steps: {
      eyebrow: 'How it works', title: 'Your makeover in four steps',
      note: 'Timings are approximate and confirmed at your consultation.',
      items: [
        { n: '1', title: 'Consultation & face map', text: 'Your doctor reviews your concerns, checks suitability and maps the areas to treat.', time: '≈ 30–45 min' },
        { n: '2', title: 'Treatment session', text: 'Anti-wrinkle, filler and rejuvenation are done in the order your doctor plans, often on the same day.', time: '≈ 60–90 min' },
        { n: '3', title: 'Review visit', text: 'Anti-wrinkle results settle over about two weeks. Your doctor checks balance and comfort.', time: '≈ 2 weeks later' },
        { n: '4', title: 'Keep your glow', text: 'Leave with an aftercare plan and advice on when to top up.', time: 'As advised' }
      ]
    },
    docs: { eyebrow: 'Your specialists', title: 'Meet the doctors behind your plan', name: 'Dr. Sherihan Ammar', photoAlt: 'Photo of Dr. Sherihan Ammar', name2: 'Dr. Esraa Hassan Kasem', role2: 'Dermatology Specialist', bio2: 'Aesthetic injectables and skin rejuvenation at Damas Medical Center, Sharjah.', photoAlt2: 'Photo of Dr. Esraa Hassan Kasem', role: 'Dermatology Specialist', bio: 'Aesthetic injectables and skin rejuvenation at Damas Medical Center, Sharjah.' },
    safe: {
      eyebrow: 'Good to know', title: 'Safe, considered treatment',
      beforeTitle: 'Tell your doctor before treatment if you',
      before: ['Are pregnant or breastfeeding', 'Have an active skin infection or acne in the area', 'Have an autoimmune or muscle condition', 'Have reacted to filler ingredients before', 'Take blood thinners or supplements'],
      afterTitle: 'After your session',
      after: ['Stay upright and skip exercise for 3–4 hours', 'Avoid touching the treated areas for 24 hours', 'Avoid strong sun and heat for 24 hours', 'Wait 24 hours before wearing makeup', 'Use SPF 30 or higher every day']
    },
    faq: {
      eyebrow: 'Questions', title: 'Everything you’re wondering about',
      items: [
        { q: 'What happens at the consultation?', a: 'You’ll meet a dermatology specialist, discuss your goals, have your face assessed and get a clear plan and price before anything is done.' },
        { q: 'Can all three treatments be done in one visit?', a: 'Often, yes. Fillers and rejuvenation injections can usually be done on the same day as anti-wrinkle injections. Your doctor confirms the best schedule for you.' },
        { q: 'Will I look overdone?', a: 'The plan is built to keep your expressions and features natural. Your review visit is a chance to check the balance and fine-tune.' },
        { q: 'How long do results last?', a: 'Anti-wrinkle injections usually last 3–6 months, hyaluronic acid fillers 6–18 months, and skin boosters 3–6 months, often as a series. It varies from person to person.' },
        { q: 'Is there downtime?', a: 'Most people go back to their routine the same day. Mild swelling, redness or bruising can appear for a few days.' },
        { q: 'Does it hurt?', a: 'Injections use fine needles and most people feel only brief discomfort. Your doctor will talk you through comfort options.' },
        { q: 'Can I pay in instalments?', a: 'Yes. Pay in instalments with Tabby, Tamara or ToothPay. Eligibility and terms are set by each provider.' }
      ]
    },
    final: {
      title: 'Ready to see a fresher you?', sub: 'Book your consultation in under a minute. Our team will confirm your appointment by call or WhatsApp.',
      points: ['Dermatology specialist', 'Clear price, no hidden costs', 'Al Majaz 1, Corniche Plaza 1, Sharjah']
    },
    form: {
      title: 'Book your Full Face Makeover', sub: 'Takes less than a minute.',
      name: 'Full name', namePh: 'e.g. Sara Ahmed', phone: 'Mobile number', option: 'Department', dept: 'Dermatology',
      phoneNote: 'Please use the number you’ll answer on. Our team will call or WhatsApp you to confirm.',
      errName: 'Please enter your full name.', errPhone: 'Enter a valid UAE mobile number, e.g. 50 123 4567.', errSend: 'The booking didn’t go through. Try again, or chat with us on WhatsApp.'
    },
    thanks: { title: 'Thank you, {name}!', body: 'Our team will call or WhatsApp you shortly to confirm your appointment.', option: 'Department:', number: 'We’ll contact:', hours: 'Working hours:', wa: 'Chat on WhatsApp now', edit: 'Edit my details' },
    foot: {
      address: 'Al Majaz 1, Corniche Plaza 1, Sharjah, UAE', map: 'Open in Maps', hoursTitle: 'Opening hours',
      h1: 'Saturday – Thursday: 9 AM – 10 PM', h2: 'Friday: 12 PM – 10 PM', contact: 'Contact', license: 'License No.',
      disclaimer: 'Results vary from person to person. Before & after images are used with patient consent. Treatment suitability is determined by a specialist at consultation.'
    }
  },
  ar: {
    langLabel: 'English', waAria: 'تواصل عبر واتساب', callAria: 'اتصل بمركز داماس الطبي', trustAria: 'لماذا داماس',
    bookShort: 'احجز الآن', bookCta: 'احجز استشارتي', waCta: 'تواصل عبر واتساب', waShort: 'واتساب', stickyBook: 'احجز تجديد الوجه',
    offerName: 'باقة تجديد الوجه الكامل', aed: 'درهم', pricePh: '[السعر]',
    instalGeneric: 'قسّط المبلغ عبر تابي أو تمارا أو توث باي', instalTpl: 'أو قسّطها على 4 دفعات بقيمة {x} درهم',
    priceNoteTpl: 'تجديد الوجه الكامل · {p} درهم · أو 4 دفعات × {x} درهم', priceNoteGeneric: 'تجديد الوجه الكامل · تقسيط عبر تابي أو تمارا أو توث باي',
    waMsg: 'مرحباً، أرغب في الاستفسار عن باقة تجديد الوجه الكامل',
    hoursShort: 'السبت–الخميس 9 ص–10 م · الجمعة 12 ظ–10 م',
    hero: {
      h1a: 'لتبدو بالحيوية التي تشعر بها.', h1b: 'خطة واحدة لوجهك بالكامل.',
      sub: 'خطوط أنعم، وامتلاء متوازن، وإشراقة متجددة، تخطط لها أخصائية الأمراض الجلدية في استشارة واحدة.'
    },
    map: {
      aria: 'خريطة الوجه للمناطق التي تعالجها باقة تجديد الوجه الكامل', legendAria: 'اعرض المناطق حسب العلاج',
      hint: 'تحدّد الطبيبة خطتك بدقة خلال الاستشارة.', prompt: 'اضغط على العلاج لترى أين يعمل',
      forehead: 'خطوط الجبهة', frown: 'خطوط العبوس', crows: 'خطوط حول العين', undereye: 'تجاويف تحت العين',
      cheeks: 'امتلاء الخدين', smile: 'خطوط الابتسامة', lips: 'الشفاه', jaw: 'خط الفك', glow: 'النضارة والملمس'
    },
    layers: {
      relax:   { name: 'تنعيم', short: 'مضاد للتجاعيد', treat: 'حقن مضادة للتجاعيد', text: 'ترخي العضلات المسببة لخطوط التعبير لتنعيم الجبهة وخطوط العبوس والخطوط حول العينين.', time: 'تدوم نحو 3–6 أشهر' },
      restore: { name: 'امتلاء', short: 'فيلر', treat: 'الفيلر', text: 'يعيد حمض الهيالورونيك الامتلاء والتحديد إلى الخدين والشفاه وخطوط الابتسامة وخط الفك.', time: 'يدوم نحو 6–18 شهراً' },
      renew:   { name: 'نضارة', short: 'حقن النضارة', treat: 'حقن تجديد البشرة', text: 'معززات البشرة ترطّب بعمق وتدعم الكولاجين لبشرة أكثر إشراقاً وتماسكاً وتجانساً، ومظهر أنضر تحت العين.', time: 'نحو 3–6 أشهر، وغالباً على عدة جلسات' }
    },
    trust: { a: '20 عاماً من الخبرة', b: 'أخصائية أمراض جلدية', c: 'ثلاثة علاجات بخطة واحدة', d: 'نهج يحافظ على ملامحك الطبيعية', e: 'تقسيط عبر تابي وتمارا وتوث باي', f: 'المجاز، كورنيش الشارقة' },
    pain: {
      eyebrow: 'هل تشعر بذلك؟', title: 'عندما يبدو وجهك أكثر تعباً مما تشعر به',
      p1t: 'خطوط تبقى حتى بعد زوال التعبير', p1d: 'خطوط الجبهة والعبوس تمنحك مظهراً متوتراً حتى في لحظات الراحة.',
      p2t: 'مظهر متعب حول العينين', p2d: 'خطوط جانبية وتجاويف تحت العين لا يخفيها الكونسيلر.',
      p3t: 'فقدان الامتلاء والتحديد', p3d: 'خدود أقل امتلاءً، وخطوط ابتسامة أعمق، وخط فك أقل وضوحاً مما اعتدت عليه.',
      p4t: 'بشرة باهتة وجافة', p4d: 'بشرة فقدت إشراقتها، مع تفاوت في اللون وخطوط دقيقة.',
      close: 'ليس علاجاً واحداً، بل خطة متكاملة لوجهك بالكامل.'
    },
    method: {
      eyebrow: 'المنهج', title: 'ثلاثة علاجات تعمل معاً بشكل أفضل',
      intro: 'علاج منطقة واحدة فقط قد يُظهر بقية الوجه غير متوازن. لذلك تخطّط باقة تجديد الوجه الكامل للطبقات الثلاث معاً، لتحصل على نتيجة متناسقة وطبيعية.',
      note: 'تختلف مدة النتائج حسب المنتج المستخدم ومن شخص لآخر.'
    },
    gallery: {
      eyebrow: 'نتائج حقيقية', title: 'قبل وبعد', prev: 'الحالة السابقة', next: 'الحالة التالية',
      before: 'قبل', after: 'بعد', slot: 'مكان الصورة', case: 'حالة', tag: 'تجديد الوجه الكامل', tags: { lips: 'فيلر الشفاه', forehead: 'مضاد للتجاعيد · الجبهة', jaw: 'فيلر خط الفك والذقن' },
      disclaimer: 'النتائج تختلف من شخص لآخر. صور قبل وبعد منشورة بموافقة خطية من المرضى.'
    },
    offer: {
      positioning: 'تجديد متكامل ومتوازن لوجهك، تخطط له وتنفّذه أخصائية واحدة.',
      forTitle: 'لمن هذه الباقة؟',
      forText: 'للبالغين الذين يلاحظون خطوط التعبير أو فقدان الامتلاء أو بهتان البشرة، ويرغبون في مظهر منتعش وطبيعي دون جراحة. تحدّد الطبيبة مدى ملاءمة العلاج خلال الاستشارة.',
      inclTitle: 'ماذا تشمل الباقة؟',
      incl: ['استشارة مع أخصائية الأمراض الجلدية', 'خريطة وجه وخطة علاج خاصة بك', 'حقن مضادة للتجاعيد للجبهة وخطوط العبوس وحول العينين', 'فيلر حمض الهيالورونيك: [X] مل', 'جلسة حقن واحدة لتجديد البشرة', 'زيارة متابعة ومراجعة'],
      priceKicker: 'خطة خاصة بك، مع خيارات دفع مرنة', fine: 'تُؤكَّد خطة العلاج والسعر خلال الاستشارة، قبل أي التزام.'
    },
    steps: {
      eyebrow: 'طريقة العمل', title: 'تجديد وجهك في أربع خطوات',
      note: 'المدد تقريبية وتُؤكَّد خلال الاستشارة.',
      items: [
        { n: '1', title: 'الاستشارة وخريطة الوجه', text: 'تراجع الطبيبة مخاوفك، وتتأكد من ملاءمة العلاج، وتحدد المناطق المراد علاجها.', time: '≈ 30–45 دقيقة' },
        { n: '2', title: 'جلسة العلاج', text: 'تُجرى الحقن المضادة للتجاعيد والفيلر وحقن النضارة بالترتيب الذي تخطط له الطبيبة، وغالباً في اليوم نفسه.', time: '≈ 60–90 دقيقة' },
        { n: '3', title: 'زيارة المراجعة', text: 'تستقر نتائج الحقن المضادة للتجاعيد خلال أسبوعين تقريباً، وتتحقق الطبيبة من التوازن والراحة.', time: '≈ بعد أسبوعين' },
        { n: '4', title: 'حافظ على نضارتك', text: 'تغادر بخطة عناية لاحقة ونصائح حول موعد الجلسات التالية.', time: 'حسب توصية الطبيبة' }
      ]
    },
    docs: { eyebrow: 'طبيباتك', title: 'تعرّف على الطبيبات اللواتي يخططن لعلاجك', name: 'د. شيريهان عمار', photoAlt: 'صورة د. شيريهان عمار', name2: 'د. إسراء حسن قاسم', role2: 'أخصائية أمراض جلدية', bio2: 'الحقن التجميلية وتجديد البشرة في مركز داماس الطبي، الشارقة.', photoAlt2: 'صورة د. إسراء حسن قاسم', role: 'أخصائية أمراض جلدية', bio: 'الحقن التجميلية وتجديد البشرة في مركز داماس الطبي، الشارقة.' },
    safe: {
      eyebrow: 'معلومات مهمة', title: 'علاج آمن ومدروس',
      beforeTitle: 'أخبر الطبيبة قبل العلاج إذا كنت',
      before: ['في فترة الحمل أو الرضاعة', 'تعاني من عدوى جلدية أو حب شباب نشط في المنطقة', 'تعاني من مرض مناعي ذاتي أو مرض عضلي', 'سبق أن تعرّضت لتحسس من مكونات الفيلر', 'تتناول مميعات الدم أو مكملات غذائية'],
      afterTitle: 'بعد الجلسة',
      after: ['حافظ على وضعية مستقيمة وتجنّب الرياضة لمدة 3–4 ساعات', 'تجنّب لمس المناطق المعالجة لمدة 24 ساعة', 'تجنّب الشمس القوية والحرارة لمدة 24 ساعة', 'انتظر 24 ساعة قبل وضع المكياج', 'استخدم واقي شمس SPF 30 أو أعلى يومياً']
    },
    faq: {
      eyebrow: 'أسئلة', title: 'كل ما تودّ معرفته',
      items: [
        { q: 'ماذا يحدث خلال الاستشارة؟', a: 'تلتقي بأخصائية الأمراض الجلدية، وتناقش أهدافك، ويُقيَّم وجهك، وتحصل على خطة واضحة وسعر محدد قبل البدء بأي إجراء.' },
        { q: 'هل يمكن إجراء العلاجات الثلاثة في زيارة واحدة؟', a: 'في أغلب الحالات نعم. يمكن عادةً إجراء الفيلر وحقن النضارة في اليوم نفسه مع الحقن المضادة للتجاعيد، وتحدد الطبيبة الجدول الأنسب لك.' },
        { q: 'هل سيبدو وجهي مبالغاً فيه؟', a: 'تُصمَّم الخطة للحفاظ على تعابيرك وملامحك الطبيعية، وتتيح زيارة المراجعة التحقق من التوازن وإجراء أي تعديل بسيط.' },
        { q: 'كم تدوم النتائج؟', a: 'تدوم الحقن المضادة للتجاعيد عادةً 3–6 أشهر، وفيلر حمض الهيالورونيك 6–18 شهراً، ومعززات البشرة 3–6 أشهر وغالباً على عدة جلسات. وتختلف المدة من شخص لآخر.' },
        { q: 'هل هناك فترة تعافٍ؟', a: 'يعود معظم الأشخاص إلى روتينهم في اليوم نفسه، وقد يظهر تورم أو احمرار أو كدمات خفيفة لبضعة أيام.' },
        { q: 'هل العلاج مؤلم؟', a: 'تُستخدم إبر دقيقة، ويشعر معظم الأشخاص بانزعاج بسيط وقصير، وستشرح لك الطبيبة خيارات تخفيف الانزعاج.' },
        { q: 'هل يمكنني الدفع بالتقسيط؟', a: 'نعم، قسّط المبلغ عبر تابي أو تمارا أو توث باي. تخضع الأهلية والشروط لكل مزوّد.' }
      ]
    },
    final: {
      title: 'مستعد لإطلالة أكثر انتعاشاً؟', sub: 'احجز استشارتك في أقل من دقيقة. سيتواصل فريقنا معك هاتفياً أو عبر واتساب لتأكيد موعدك.',
      points: ['أخصائية أمراض جلدية', 'سعر واضح دون تكاليف خفية', 'المجاز 1، كورنيش بلازا 1، الشارقة']
    },
    form: {
      title: 'احجز باقة تجديد الوجه الكامل', sub: 'لا يستغرق أكثر من دقيقة.',
      name: 'الاسم الكامل', namePh: 'مثال: سارة أحمد', phone: 'رقم الجوال', option: 'القسم', dept: 'الأمراض الجلدية',
      phoneNote: 'يُرجى استخدام الرقم الذي ستجيب عليه، سيتصل بك فريقنا أو يراسلك عبر واتساب للتأكيد.',
      errName: 'يُرجى إدخال اسمك الكامل.', errPhone: 'أدخل رقم جوال إماراتي صحيح، مثل 50 123 4567.', errSend: 'لم يكتمل الحجز. حاول مرة أخرى أو تواصل معنا عبر واتساب.'
    },
    thanks: { title: 'شكراً لك، {name}!', body: 'سيتواصل معك فريقنا قريباً هاتفياً أو عبر واتساب لتأكيد موعدك.', option: 'القسم:', number: 'سنتواصل على:', hours: 'ساعات العمل:', wa: 'تواصل عبر واتساب الآن', edit: 'تعديل بياناتي' },
    foot: {
      address: 'المجاز 1، كورنيش بلازا 1، الشارقة، الإمارات العربية المتحدة', map: 'افتح في الخرائط', hoursTitle: 'ساعات العمل',
      h1: 'السبت – الخميس: 9 صباحاً – 10 مساءً', h2: 'الجمعة: 12 ظهراً – 10 مساءً', contact: 'تواصل معنا', license: 'رقم الترخيص',
      disclaimer: 'النتائج تختلف من شخص لآخر. صور قبل وبعد مستخدمة بموافقة المرضى. يحدّد الأخصائي مدى ملاءمة العلاج خلال الاستشارة.'
    }
  }
};
