/*
  النسخة الإنجليزية للموقع. تعمل فقط عندما يختار الزائر EN (أو يفتح الرابط مع ?lang=en).
  أي نص عربي جديد يضاف للصفحات أو data.js يحتاج سطراً هنا، وإلا يبقى عربياً في النسخة الإنجليزية.
*/
const EN = document.documentElement.lang === 'en';
const L = (ar, en) => (EN ? en : ar);
if (EN) {
  const BRAND = 'Kayan Future Design';
  const T = {
    // 3D tour and interior works
    'نصمم علامتك،': 'We design your brand,',
    'ونصمم مكانك': 'and your space',
    'تصميم جرافيكي وتصميم داخلي. انزل، وادخل من الباب.': 'Graphic design and interior design. Scroll down and walk through the door.',
    'تخطَّ الجولة': 'Skip the tour',
    'المخطط': 'The plan',
    'كل مساحة تبدأ بخط': 'Every space starts with a line',
    'مخطط يحدد الحركة والأثاث قبل أي خطوة تنفيذ.': 'A plan that settles movement and furniture before any building starts.',
    'المجسّم': 'The model',
    'ومن الخط ترتفع الجدران': 'Then the walls go up',
    'نبني المخطط نفسه بثلاثة أبعاد، فتشوف حجم المكان الحقيقي.': 'We build that same plan in 3D, so you see the true size of the place.',
    'المجلس': 'The majlis',
    'مجلس عربي': 'Arabic majlis',
    'جلسة على شكل حرف U، خشب جوز، ومشربيات مضاءة من الداخل.': 'U-shaped seating, walnut, and mashrabiya lit from within.',
    'المطبخ': 'The kitchen',
    'مطبخ رمادي وخشب': 'Grey and wood kitchen',
    'طاولة في الوسط، خزائن حتى السقف، وإضاءة مخفية.': 'A central table, ceiling-high cabinets, and hidden lighting.',
    'غرفة النوم': 'The bedroom',
    'غرفة نوم رئيسية': 'Master bedroom',
    'ألوان ترابية، ركن للزينة، وضوء نهار يدخل من الستارة.': 'Earthy tones, a vanity corner, and daylight through the curtain.',
    'غرفة المعيشة': 'The living room',
    'جدار حجر وموقد': 'Stone wall and fireplace',
    'والشاشة؟ عليها النصف الثاني من شغلنا.': 'And the screen? It shows the other half of our work.',
    'ونصمم علامتك كمان': 'We design your brand too',
    'شاهد أعمال التصميم': 'See the design work',
    'شاهد التصميم الداخلي': 'See the interiors',
    'مجلس': 'Majlis',
    'مطبخ': 'Kitchen',
    'غرفة نوم': 'Bedroom',
    'معيشة': 'Living',
    'حرّك الماوس لتشوف المجسّم خلف الصورة': 'Move the mouse to see the model behind the photo',
    'البداية': 'Start',
    'المعيشة': 'Living room',
    'جولة مركّبة من مشاريع مختلفة': 'A tour composed from different projects',
    'جولة ثلاثية الأبعاد': '3D tour',
    'محطات الجولة': 'Tour stops',
    '(02) من أعمالنا': '(02) Our work',
    'من المخطط للصورة': 'From plan to picture',
    'كل مشروع مع مخطط توزيعه. المخططات هنا للتوضيح، والمخطط التنفيذي بالقياسات يُسلَّم لصاحب المشروع.': 'Each project with its layout plan. The plans here are illustrative; the measured working plan goes to the client.',
    '(03) ماذا نصمم': '(03) What we design',
    // header, menu, footer
    'كيان المستقبل': 'Kayan', 'للتصميم': 'Future Design', 'كيان المستقبل للتصميم': BRAND,
    'الأعمال': 'Work', 'الريلز': 'Reels', 'التصميم الداخلي': 'Interior Design', 'الباقات': 'Packages', 'كيف نعمل': 'How We Work', 'تواصل': 'Contact', 'الرئيسية': 'Home',
    'الوضع': 'Theme', 'احجز استشارة ↖': 'Book a consultation ↗', 'للأعلى ↑': 'Back to top ↑',
    // home
    'تصميم جرافيكي وتصميم داخلي': 'Graphic Design & Interior Design', 'عمّان — صويلح': 'Sweileh, Amman', 'نستقبل مشاريع جديدة': 'Open for new projects',
    'الباقات تبدأ من 150 دينار ↙': 'Packages from JOD 150 ↘', '(01) من نحن': '(01) About us',
    'نبني لمشروعك حضوراً يُرى، ويُتذكَّر، ويبيع. نصمم لمشروعك هوية واضحة، وننتج له محتوى منتظماً، وندير حضوره بخطة تسويقية تُقرأ نتائجها بالأرقام كل شهر.': 'We build a presence for your business that gets seen, remembered, and sells. We design a clear identity, produce steady content, and run it all on a marketing plan with results you can read in numbers every month.',
    'شاهد الأعمال': 'See the work', 'قارن الباقات': 'Compare packages', 'راسلنا على واتساب': 'Message us on WhatsApp',
    'العملاء في هذا الموقع': 'Clients on this site', 'علامة تجارية': 'brands', 'المجالات': 'Industries', 'مطاعم، مطابخ وديكور، عطور، أزياء، تعليم، أغذية': 'Restaurants, kitchens and decor, fragrance, fashion, education, food',
    'الخدمة': 'Service', 'هوية بصرية، تصاميم، ريلز، تصوير، إعلانات ممولة، وتصميم داخلي': 'Visual identity, design, reels, photography, paid ads, and interior design',
    'الموقع': 'Location', 'صويلح، مجمع أبو زهرة التجاري، مكتب 304': 'Office 304, Abu Zahra Commercial Complex, Sweileh',
    '(02) الأعمال': '(02) Work', 'عملاؤنا': 'Our clients', 'مختارات من الصفحات التي نديرها ونصمم لها. اضغط على أي اسم لمشاهدة العمل كاملاً.': 'A selection of the pages we run and design for. Tap any name to see the full work.',
    'كل الأعمال (': 'All work (', ') ↖': ') ↗', '(03) الريلز': '(03) Reels', 'ريلز من إنتاجنا': 'Reels we produced', 'مرّر على الفيديو ليبدأ، واضغط لمشاهدته بالصوت.': 'Hover to play, click to watch with sound.', 'كل الريلز ↖': 'All reels ↗',
    '(04) التصميم الداخلي': '(04) Interior Design', 'ونصمم المساحات كمان': 'We design spaces too', 'إلى جانب التصميم الجرافيكي، نصمم داخل البيوت والمحلات: من مخطط التوزيع إلى صورة ثلاثية الأبعاد واقعية قبل التنفيذ.': 'Alongside graphic design, we design homes and shops from the inside: from the floor plan to a realistic 3D image before any work starts.',
    'شقق وفلل': 'Apartments & villas', 'تصميم داخلي متكامل يناسب ذوقك وميزانيتك.': 'Complete interior design that fits your taste and budget.', 'مطابخ': 'Kitchens', 'توزيع عملي وخامات وإضاءة مهما كانت المساحة.': 'Practical layout, materials, and lighting for any size.',
    'مخططات وتوزيع': 'Plans & layouts', 'مخططات أوتوكاد دقيقة قبل أي خطوة تنفيذ.': 'Precise AutoCAD plans before any work begins.', '3D وواجهات': '3D & facades', 'تشوف النتيجة النهائية قبل ما تبدأ.': 'See the final result before you start.', 'تفاصيل التصميم الداخلي ↖': 'More on interior design ↗',
    '(05) الباقات': '(05) Packages', 'ثلاث باقات شهرية': 'Three monthly packages', 'تتدرج مع حجم مشروعك وطموحه. اضغط على الباقة لمشاهدة تفاصيلها ومقارنتها.': 'They grow with your business and your ambition. Tap a package to see its details and compare.',
    'الانطلاق': 'Starter', 'النمو': 'Growth', 'النجومية': 'Star', 'دينار / شهرياً': 'JOD / month', 'التفاصيل ↖': 'Details ↗', 'قارن كل الباقات ↖': 'Compare all packages ↗', 'كيف نعمل ↖': 'How we work ↗',
    '(06) تواصل معنا': '(06) Contact us', 'لنبدأ العمل': 'Let’s start', 'على مشروعك': 'your project', 'راسلنا على واتساب ↖': 'Message us on WhatsApp ↗', 'كل وسائل التواصل والعنوان ↖': 'All contact details and address ↗',
    // contact
    'تواصل معنا': 'Contact us', 'الهاتف': 'Phone', 'البريد': 'Email', 'العنوان': 'Address', 'عمّان، صويلح': 'Sweileh, Amman, Jordan', 'مجمع أبو زهرة التجاري، مكتب 304': 'Abu Zahra Commercial Complex, Office 304',
    // work, reels
    'كل الصفحات التي نديرها ونصمم لها. مرّر على الاسم لمعاينة العمل، واضغط لمشاهدة التفاصيل.': 'Every page we run and design for. Hover a name to preview the work, click to see the details.', 'الصفحة التالية': 'Next page',
    // packages
    'تتدرج مع حجم مشروعك وطموحه: ابدأ بما تحتاجه اليوم، وانتقل إلى الباقة التالية حين يكبر عملك.': 'They grow with your business: start with what you need today and move up when you are ready.',
    'لمشروع جديد أو صفحة تحتاج هوية بصرية متكاملة وحضوراً منتظماً على فيسبوك وإنستغرام.': 'For a new business, or a page that needs a complete visual identity and a steady presence on Facebook and Instagram.',
    'هوية بصرية كاملة (الشعار والتصاميم الداعمة)': 'Complete visual identity (logo and supporting designs)', 'إدارة فيسبوك وإنستغرام': 'Facebook and Instagram management', 'تصاميم منشورات شهرياً': 'post designs per month', 'فيديو ريلز شهرياً': 'reels per month', 'محتوى إبداعي متوافق مع علامتك': 'Creative content that fits your brand', 'استراتيجية وخطة تسويقية': 'Marketing strategy and plan', 'استهداف جغرافي وإدارة الحملات عند التمويل': 'Location targeting and campaign management when you run ads', 'جلسة تصوير شاملة': 'Full photo and video shoot', 'تقرير شهري بالنتائج': 'Monthly results report', 'ابدأ بالانطلاق ↖': 'Start with Starter ↗',
    'لمشروع يموّل إعلاناته ويريد أن يعرف بعد كل حملة ما الذي نجح وما الذي يجب تحسينه.': 'For a business that runs paid ads and wants to know, after every campaign, what worked and what to improve.', 'كل ما في الانطلاق، ومعها:': 'Everything in Starter, plus:', 'فيديو ريلز شهرياً بدلاً من 2': 'reels per month instead of 2', 'تحليل بيانات': 'Data analysis', 'بعد كل حملة ممولة': 'after every paid campaign', 'خطة تسويقية مفصلة': 'A detailed marketing plan', 'على مقاس مشروعك': 'tailored to your business', 'ابدأ بالنمو ↖': 'Start with Growth ↗',
    'الأشمل': 'Most complete', 'لعلامة تجارية تريد حضوراً متكاملاً في كل مكان يبحث فيه جمهورها: على الشاشة، وفي الأذن، وفي نتائج البحث.': 'For a brand that wants to be everywhere its audience looks: on screen, by ear, and in search results.', 'كل ما في الباقتين، ومعها:': 'Everything in both packages, plus:', 'تصميم منشورات شهرياً بدلاً من 10': 'post designs per month instead of 10',
    'بناء العلامة التجارية (Branding)': 'Branding', 'الهوية السمعية (Sonic Branding)': 'Sonic branding', 'قصة للمحتوى (Storytelling)': 'Storytelling', 'محتوى طبيعي غير ممول': 'Organic content', 'فيديوهات واقعية UGC': 'UGC videos', 'الوعي بالعلامة التجارية': 'Brand awareness', 'إعلانات ميتا الممولة': 'Meta paid ads', 'إعلانات جوجل الممولة': 'Google paid ads', 'تحسين محركات البحث SEO': 'Search engine optimization (SEO)', 'ابدأ بالنجومية ↖': 'Start with Star ↗',
    'ميزانية الإعلانات الممولة غير داخلة في سعر أي باقة، ويدفعها العميل مباشرة للمنصات عند رغبته بالتمويل.': 'The paid ads budget is not included in any package. Clients pay it directly to the platforms when they choose to advertise.', 'قارن كل الخدمات في جدول واحد': 'Compare every service in one table',
    'الهوية والمحتوى': 'Identity and content', 'تصاميم منشورات شهرياً (فيسبوك وإنستغرام)': 'Post designs per month (Facebook and Instagram)', 'فيديوهات ريلز شهرياً': 'Reels per month', 'محتوى إبداعي متوافق مع استراتيجية العلامة': 'Creative content aligned with the brand strategy', 'التخطيط والتحليل': 'Planning and analysis', 'استراتيجية تسويقية لديمومة العمل': 'Long-term marketing strategy', 'خطة تسويقية وقراءة مؤشرات النمو والتراجع': 'Marketing plan with growth and decline tracking', 'خطة تسويقية مفصلة حسب طبيعة المشروع': 'Detailed marketing plan for your type of business', 'تحليل بيانات بعد كل حملة ممولة': 'Data analysis after every paid campaign', 'تقرير شهري بالإنجازات والنتائج': 'Monthly report on work done and results',
    'الإعلانات والبحث': 'Ads and search', 'استهداف جغرافي لموقع المنشأة عند التمويل': 'Location targeting around your business when you run ads', 'إدارة الحملات الإعلانية عند التمويل': 'Ad campaign management when you run ads', 'إعلانات ميتا (فيسبوك، إنستغرام، ماسنجر، واتساب)': 'Meta ads (Facebook, Instagram, Messenger, WhatsApp)', 'إعلانات جوجل (البحث، يوتيوب، الخرائط، المواقع)': 'Google ads (Search, YouTube, Maps, websites)', 'بناء العلامة التجارية': 'Brand building', 'محتوى طبيعي غير ممول (Organic)': 'Organic content', 'فيديوهات واقعية (UGC)': 'UGC videos', 'الوعي بالعلامة التجارية (Brand Awareness)': 'Brand awareness', 'عدد الخدمات': 'Number of services',
    // process
    'أربع خطوات، كل شهر': 'Four steps, every month', 'نفهم مشروعك': 'We learn your business', 'جمهورك، منطقتك، منافسوك، وما تريد تحقيقه.': 'Your audience, your area, your competitors, and what you want to achieve.', 'نبني الهوية والخطة': 'We build the identity and the plan', 'هوية بصرية واستراتيجية تسويقية تناسب مشروعك.': 'A visual identity and marketing strategy that suit your business.', 'ننتج وننشر': 'We produce and publish', 'تصاميم وريلز ومحتوى إبداعي بانتظام كل شهر.': 'Designs, reels, and creative content, consistently every month.', 'نقيس ونطوّر': 'We measure and improve', 'نقرأ المؤشرات ونعدّل الخطة بناءً على النتائج.': 'We read the numbers and adjust the plan based on results.',
    'قبل أن نبدأ': 'Before we start', 'الدفع شهري ومقدّم.': 'Monthly payment, in advance.', 'أسعار الباقات بالدينار الأردني، وتُدفع في بداية كل شهر.': 'Package prices are in Jordanian dinars and paid at the start of each month.', 'ميزانية الإعلانات منفصلة.': 'Ad budget is separate.', 'تكلفة الإعلانات الممولة يدفعها العميل مباشرة عند رغبته بالتمويل.': 'Clients pay for paid ads directly when they choose to advertise.', 'عقد واضح.': 'A clear contract.', 'تبدأ الخدمة بعد توقيع العقد، وتُحدَّد مدته وإمكانية تجديده باتفاق الطرفين.': 'Work starts once the contract is signed. Its length and renewal are agreed by both sides.', 'تقرير كل شهر.': 'A report every month.', 'تستلم تقريراً يوضح ما أنجزناه ونتائج صفحاتك.': 'You receive a report showing what we did and how your pages performed.', 'سرية معلوماتك.': 'Your information stays private.', 'نحافظ على كل معلومات مشروعك ولا نستخدمها لأي غرض آخر.': 'We protect all your business information and never use it for any other purpose.',
    // interior
    'نصمم المساحة': 'We design the space', 'قبل أن تُبنى': 'before it’s built', 'شغّل الصوت': 'Sound on', 'غرفة فاضية، قياسات دقيقة، وتصميم نهائي جاهز للتسليم. هيك بتصير الرحلة معنا.': 'An empty room, exact measurements, and a final design ready to hand over. That’s the journey with us.', 'صمّم مساحتك معنا': 'Design your space with us', 'اكتشف خدماتنا': 'Explore our services',
    '(02) ماذا نصمم': '(02) What we design', 'كل مساحة، من الفكرة للتسليم': 'Every space, from idea to handover', 'من المخطط الأول إلى صورة ثلاثية الأبعاد واقعية، تشوف بيتك أو محلك كامل قبل ما تبدأ التنفيذ.': 'From the first plan to a realistic 3D image, you see your whole home or shop before work begins.', 'تصميم داخلي متكامل للصالات وغرف النوم والمعيشة، بأسلوب يناسب ذوقك وميزانيتك.': 'Complete interior design for halls, bedrooms, and living rooms, in a style that fits your taste and budget.', 'توزيع عملي للمطبخ مهما كانت مساحته، مع اختيار الخامات والألوان والإضاءة.': 'A practical layout for a kitchen of any size, with materials, colors, and lighting chosen for you.', 'مخططات أوتوكاد دقيقة لتوزيع المساحات والأثاث قبل أي خطوة تنفيذ.': 'Precise AutoCAD plans for space and furniture before any work begins.', 'تصاميم ثلاثية الأبعاد واقعية للداخل والواجهات الخارجية، تشوف فيها النتيجة النهائية.': 'Realistic 3D designs for interiors and exterior facades that show you the final result.',
    'كيف نشتغل': 'How we work', 'زيارة أو قياسات.': 'A visit or measurements.', 'نبدأ بمقاسات المكان وصوره، وما تحب تشوفه فيه.': 'We start with the space’s dimensions, photos, and what you’d like to see in it.', 'مخطط التوزيع.': 'The layout plan.', 'نرسم توزيع المساحة والأثاث ونعتمده معك.': 'We draw the space and furniture layout and approve it with you.', 'التصميم ثلاثي الأبعاد.': 'The 3D design.', 'نصمم كل مساحة بالخامات والألوان والإضاءة، ونعدّل لحد ما ترضى.': 'We design each space with materials, colors, and lighting, and revise until you’re happy.', 'ملف جاهز للتنفيذ.': 'A file ready for execution.', 'تستلم المخططات والصور النهائية جاهزة للمقاول أو النجار.': 'You receive the final plans and images, ready for the contractor or carpenter.', 'عندك مساحة بدك تصممها؟': 'Have a space to design?',
    // titles, descriptions, labels
    'نبني لمشروعك حضوراً يُرى، ويُتذكَّر، ويبيع.': 'We build a presence for your business that gets seen, remembered, and sells.', 'كيان المستقبل للتصميم — الرئيسية': BRAND + ' — Home', 'شعار كيان المستقبل للتصميم': BRAND + ' logo', 'القائمة الرئيسية': 'Main menu', 'القائمة': 'Menu', 'تبديل الوضع الليلي': 'Toggle dark mode', 'انزل للأسفل': 'Scroll down', 'روابط الموقع': 'Site links', 'واتساب': 'WhatsApp', 'إغلاق': 'Close', 'السابق': 'Previous', 'التالي': 'Next', 'التنقل بين الأعمال': 'Browse the work', 'ريل Mission: Dream Room': 'Mission: Dream Room reel', 'عرض التصميم الداخلي': 'Interior design showcase',
    'كيان المستقبل للتصميم — استوديو تصميم جرافيكي وتصميم داخلي في صويلح، عمّان. هوية بصرية، تصاميم، ريلز، إدارة السوشال ميديا، وتصميم داخلي ثلاثي الأبعاد للشقق والفلل والمطابخ.': BRAND + ': a graphic and interior design studio in Sweileh, Amman. Visual identity, design, reels, social media management, and 3D interior design for apartments, villas, and kitchens.',
    'تواصل مع كيان المستقبل للتصميم: هاتف، واتساب، بريد، والعنوان في صويلح، عمّان.': 'Contact ' + BRAND + ': phone, WhatsApp, email, and our address in Sweileh, Amman.', 'باقات كيان المستقبل للتصميم الشهرية: الانطلاق 150، النمو 250، النجومية 450 دينار.': BRAND + ' monthly packages: Starter JOD 150, Growth JOD 250, Star JOD 450.', 'طريقة عمل كيان المستقبل للتصميم في أربع خطوات شهرية.': 'How ' + BRAND + ' works, in four monthly steps.', 'ريلز من إنتاج كيان المستقبل للتصميم لعملائها.': 'Reels ' + BRAND + ' produced for its clients.', 'أعمال كيان المستقبل للتصميم: عملاؤنا من المطاعم والمطابخ والعطور والأزياء وغيرها.': 'Work by ' + BRAND + ' for restaurants, kitchens, fragrance, fashion, and more.', 'دراسة حالة من أعمال كيان المستقبل للتصميم.': 'A case study by ' + BRAND + '.', 'التصميم الداخلي في كيان المستقبل للتصميم — تصميم شقق وفلل ومطابخ وواجهات، مخططات توزيع، وتصاميم ثلاثية الأبعاد واقعية قبل التنفيذ. صويلح، عمّان.': 'Interior design by ' + BRAND + ': apartments, villas, kitchens, and facades, with layout plans and realistic 3D designs before execution. Sweileh, Amman.', 'عمل': 'Work',
    'مرحباً، أريد الاشتراك في باقة الانطلاق': 'Hello, I would like to subscribe to the Starter package', 'مرحباً، أريد الاشتراك في باقة النمو': 'Hello, I would like to subscribe to the Growth package', 'مرحباً، أريد الاشتراك في باقة النجومية': 'Hello, I would like to subscribe to the Star package'
  };
  const tr = s => { const k = s.replace(/\s+/g, ' ').trim(); return T[k] || (/^.+ \| .+$/.test(k) ? k.split(' | ').map(p => T[p] || p).join(' | ') : null); };
  // ── clients: name, sub name, category, place, services, lede, identity pillars
  const C = {
    cheez: ['Khalia Cheez', 'مطعم خلية Cheez', 'Restaurants', 'Amman: 7th Circle, Tabarbour, Jubeiha', ['Page management', 'Post design', 'Interactive campaigns', 'Reels and AI ads'],
      'We gave Khalia a presence that feels like its product: warm, tempting, and full of surprises. Clean product posts in orange and white, plus cinematic campaigns like “Treasure Card” and “The Two-Flavor Challenge” that turned followers into participants.',
      [['A color you remember', 'A warm orange inspired by melted cheese and honey makes Khalia’s posts recognizable in the feed before you read the name.'], ['The honeycomb', 'The hexagon repeats in the logo, the backgrounds, and the product itself, so the identity holds together in every design.'], ['Campaigns that get people involved', 'A dark and gold line for the big campaigns (Treasure Card, Locks, Thursday) breaks the product-post routine and lifts engagement.']]],
    essence: ['Essence of Beauty', 'Slazenger Active Sport', 'Fragrance & care', 'Official agent in Jordan', ['Product launch campaign', 'Cinematic AI scenes', 'Reels'],
      'A launch campaign for Slazenger Active Sport spray: we made the can the hero of cinematic scenes among ice, mountains, and lightning, with the Slazenger panther as a symbol of power and speed.',
      [['A distributor’s prestige', 'Black and gold for the Essence of Beauty logo give the campaign the feel of a trusted official agent.'], ['Athletic energy', 'Icy blue and neon light reflect freshness and performance, the product’s core promises.'], ['The product is the hero', 'Every scene is built around the can: a stage, a water mist, a panther beside it. The audience remembers the product, not the background.']]],
    klicker: ['Klicker & MyFood', 'Ultra Super Premium Pet Food', 'Pet food', 'Agent in Jordan', ['Content identity for two brands', 'Bilingual design', 'Points of sale', 'Reels'],
      'Two brands with two personalities on one page: Klicker in natural green and orange, MyFood in bold yellow. The content explains ingredients and benefits in simple language and leads the reader to the nearest point of sale.',
      [['Two brands, two colors', 'Forest green for Klicker suggests nature and quality, sunny yellow for MyFood suggests energy, so followers never mix them up.'], ['The animal comes first', 'Cats and dogs looking straight at the camera in every design: the strongest way to stop an animal lover’s scroll.'], ['Facts that sell', 'Clear numbers (85% meat, grain free, omega 3-6) build trust and justify the premium price.']]],
    khaleej: ['Gulf Restaurant', 'مطعم الخليج', 'Restaurants', 'Salt: Al-Saro', ['Post design', 'On-site photography', 'Reels', 'AI ads'],
      'A mandi and zarb restaurant in Salt: a bold black and yellow identity, real photos of dishes from the kitchen, and lines in the way people really talk, like “That settles lunch” and “All that’s missing is you”.',
      [['Black and yellow', 'The logo’s two colors become a fixed frame for every post, so the page reads as one consistent wall.'], ['The dish up front', 'A real, close-up mandi platter fills the design, so no description is needed to make you hungry.'], ['A familiar voice', 'Short headlines in Jordanian dialect are read in a second and turn into a lunch decision.']]],
    ajouri: ['Al Mutamayzoon Decor', 'المتميزون للديكورات', 'Kitchens, decor & aluminum', 'Amman: Al-Mustanada', ['Educational content', 'Seasonal offers', 'Project design', 'Reels'],
      'We gave Al Mutamayzoon the voice of an expert: posts that explain the differences in kitchens and aluminum and correct myths, offers with a clear price, and photos of finished projects that prove the quality.',
      [['Construction orange', 'The logo’s orange works as a frame and an underline for headlines, with a dark gray that feels solid.'], ['Content that teaches', 'Series like “Myth vs Fact” and “Advice before you choose a kitchen” make the page a reference, not just an ad.'], ['One number, one offer', 'Offer designs highlight one big number (JOD 83 per meter) with a short list of benefits, so the offer lands at a glance.']]],
    whitegold: ['White Gold Kitchens', 'مطابخ الذهب الأبيض', 'Kitchens & appliances', 'New Zarqa: opposite Safeway', ['Appliance catalog', 'White Friday offers', 'Project photography and editing', 'Reels'],
      'A full digital catalog in black and gold: every appliance with its price, specs, and an “Order now” button, alongside photos of finished kitchens and offices, lit to bring out the luxury.',
      [['A name that became a color', '“White Gold” turned into a color system: black backgrounds, gold details, and ivory text.'], ['A template that sells', 'A fixed layout for appliances (name, specs, price circle, order button) makes the catalog easy to browse and compare.'], ['The light in the project', 'Project photos are shot and edited to bring out hidden lighting and glass, the signature of White Gold Kitchens.']]],
    nabe: ['Naba Al-Ezz Kitchens', 'نبع العز للمطابخ', 'Kitchens', 'Tabarbour and Abu Alanda', ['Project photography', 'National occasions', 'Walkthrough reels'],
      'A finished project is the best ad: we photographed Naba Al-Ezz kitchens in warm light from angles that show the detail, and unified every image with a gold frame carrying the logo and branch numbers.',
      [['A quiet gold', 'An ornate logo in soft gold gives a sense of craft and luxury.'], ['One consistent frame', 'Every project photo carries the logo, branches, and numbers in the same place, so the page becomes a gallery.'], ['Occasions, kitchen style', 'Independence Day and World Cup posts are set inside Naba Al-Ezz kitchens, so the product is always present.']]],
    uslub: ['Kitchen’s Best Style', 'الأسلوب الأفضل للمطابخ', 'Kitchens', 'Amman: Gardens', ['Visual identity', 'Educational series', 'Package offers', 'Reels'],
      'A black and gold identity for homeowners who care about quality: the series “5 mistakes that make your kitchen look cheaper”, a full kitchen offer at JOD 2,900, and project photos with a luxury touch.',
      [['A logo of wood rings', 'A symbol that joins a tree-trunk section with the shape of an oven, saying “wood and kitchen” without words.'], ['Black + gold', 'Dark backgrounds and gold frames give the designs a refined feel that raises the kitchen’s perceived value.'], ['Content that convinces', 'Numbered series and comparisons (before and after, right and wrong) build trust before the price appears.']]],
    nursery: ['Bloomy Kids', 'حضانة نواة المستقبل', 'Education & childhood', 'Amman', ['CGI reels', 'Photo shoots', 'Paid ads'],
      'We wanted parents to feel safe before they visit the nursery: photo shoots of the place and the children, soft designs in childhood colors, and CGI reels that tell a child’s day “from one hug to another”.',
      [['The colors of childhood', 'Pink, turquoise, and yellow from the nursery’s own sign, so what parents see online matches the place.'], ['The real place', 'Rooms, toys, and the yard exactly as they are, because parents’ trust starts with seeing the details.'], ['A story, not an ad', 'Reels with 3D scenes tell the child’s story, so the message arrives with emotion before information.']]],
    qimma: ['Al Qimma Delivery', 'القمة للتوصيل', 'Delivery', 'From Amman to all of Jordan', ['Complete visual identity', 'Ad reels', 'Design'],
      'A complete identity for a delivery company: a mountain and location-pin logo, blues that reflect trust and speed, applied to vehicles, uniforms, and boxes, with a cinematic reel of an Al Qimma car on its way to Petra.',
      [['The mountain and the pin', 'The logo joins “the summit” with a location pin, stating the company’s name and service in one symbol.'], ['The blue of trust', 'Deep navy with sky blue: the colors of reliability and movement in shipping.'], ['An identity on the road', 'Applying the identity to the car, uniform, and box turns every delivery into a moving ad.']]],
    tia: ['TIA Fashion', 'TIA Fashion', 'Fashion', 'Amman: Jabal Al-Hussein, Maxim Mall', ['Opening reel', 'Store photography', 'AI campaigns'],
      'From the opening to the campaign: we covered TIA’s store opening with its black and silver balloons, photographed the pieces, and designed campaigns with models and studio lighting that present the fashion as it deserves.',
      [['Black and silver', 'The colors of the opening and the logo give the store the feel of a refined boutique.'], ['The piece is the star', 'Simple dark backgrounds and side lighting bring out the fabric and the cut.'], ['From store to screen', 'The real atmosphere of the store, carried into short reels that invite a visit.']]]
  };
  CLIENTS.forEach(c => { const e = C[c.id]; if (e) [c.name, c.en, c.cat, c.place, c.services, c.lede, c.identity] = e; });

  // ── page text
  const icon = document.querySelector('.brand-ic').innerHTML;
  const word = document.querySelector('.t-word');
  if (word) { word.setAttribute('viewBox', '0 0 400 150'); word.innerHTML = '<g fill="currentColor" font-family="Alexandria, sans-serif"><text x="0" y="82" font-size="104" font-weight="600">Kayan</text><text x="4" y="136" font-size="44">Future Design</text></g>'; }
  const hero = document.querySelector('.t-poster svg');
  if (hero) {
    hero.setAttribute('viewBox', '116 84 668 732'); hero.setAttribute('aria-label', BRAND + ' logo');
    hero.innerHTML = `<g transform="translate(260.5 90) scale(1.0588)">${icon}</g><g fill="currentColor" text-anchor="middle" font-family="Alexandria, sans-serif"><text x="450" y="693" font-size="152" font-weight="600" textLength="560" lengthAdjust="spacing">KAYAN</text><text x="450" y="776" font-size="54" font-weight="300" textLength="556" lengthAdjust="spacing">FUTURE DESIGN</text></g>`;
  }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    if (/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) || !/[\u0600-\u06FF↖↙]/.test(n.data)) continue;
    const v = tr(n.data);
    if (v) n.data = n.data.match(/^\s*/)[0] + v + n.data.match(/\s*$/)[0];
    else n.data = n.data.replace('↖', '↗').replace('↙', '↘');
  }
  document.querySelectorAll('[aria-label],[alt],[title]').forEach(el => ['aria-label', 'alt', 'title'].forEach(a => { const v = el.hasAttribute(a) && tr(el.getAttribute(a)); if (v) el.setAttribute(a, v); }));
  document.querySelectorAll('meta[content]').forEach(m => { const v = tr(m.content); if (v) m.content = v; });
  document.querySelectorAll('a[href*="wa.me/"][href*="?text="]').forEach(a => { const [u, t] = a.href.split('?text='); const v = tr(decodeURIComponent(t)); if (v) a.href = u + '?text=' + encodeURIComponent(v); });
  [[".lb-prev", "←"], [".lb-next", "→"]].forEach(([s, a]) => { const b = document.querySelector(s); if (b) b.textContent = a; });
  document.title = tr(document.title) || document.title;
  document.documentElement.classList.remove('lang-wait');
}
