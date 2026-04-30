window.QuranAppData = {
  hadithDB: [
    { text: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.", source: "صحيح البخاري", narrator: "عثمان بن عفان" },
    { text: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.", source: "صحيح البخاري", narrator: "عمر بن الخطاب" },
    { text: "مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ.", source: "صحيح البخاري", narrator: "معاوية بن أبي سفيان" },
    { text: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ.", source: "صحيح البخاري", narrator: "عبد الله بن عمرو" },
    { text: "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.", source: "صحيح البخاري", narrator: "أبو هريرة" }
  ],

  servicesList: [
    { id: 'ahkam', title: 'آيات الأحكام', icon: 'fa-gavel', desc: 'التشريعات' }, { id: 'sharia', title: 'آيات التشريع', icon: 'fa-scale-balanced', desc: 'الحدود' },
    { id: 'faraid', title: 'المواريث', icon: 'fa-calculator', desc: 'الفرائض' }, { id: 'stories', title: 'قصص الأنبياء', icon: 'fa-book-open', desc: 'السير' },
    { id: 'dua', title: 'أدعية قرآنية', icon: 'fa-hands-praying', desc: 'الدعاء' }, { id: 'sabr', title: 'آيات الصبر', icon: 'fa-hand-fist', desc: 'الصبر' },
    { id: 'rizq', title: 'آيات الرزق', icon: 'fa-sack-dollar', desc: 'الرزق' }, { id: 'jannah', title: 'وصف الجنة', icon: 'fa-tree', desc: 'الجنة' },
    { id: 'nar', title: 'وصف النار', icon: 'fa-fire', desc: 'النار' }, { id: 'family', title: 'الأسرة', icon: 'fa-people-roof', desc: 'الزواج' },
    { id: 'manners', title: 'مكارم الأخلاق', icon: 'fa-face-smile', desc: 'الأخلاق' }, { id: 'science', title: 'إعجاز علمي', icon: 'fa-microscope', desc: 'العلم' },
    { id: 'women', title: 'شؤون المرأة', icon: 'fa-venus', desc: 'حقوق' }, { id: 'advice', title: 'مواعظ', icon: 'fa-heart', desc: 'الحكم' },
    { id: 'tawhid', title: 'التوحيد', icon: 'fa-star-and-crescent', desc: 'الوحدانية' }, { id: 'mercy', title: 'الرحمة', icon: 'fa-hand-holding-heart', desc: 'المغفرة' },
    { id: 'creation', title: 'خلق الكون', icon: 'fa-globe', desc: 'الخلق' }, { id: 'ibadah', title: 'العبادات', icon: 'fa-person-praying', desc: 'الصلاة' },
    { id: 'social', title: 'العلاقات', icon: 'fa-handshake', desc: 'المعاملات' }, { id: 'economy', title: 'الاقتصاد', icon: 'fa-coins', desc: 'المال' },
    { id: 'justice', title: 'العدل والقسط', icon: 'fa-scale-unbalanced', desc: 'العدل' }, { id: 'charity', title: 'الإحسان', icon: 'fa-gift', desc: 'الصدقة' },
    { id: 'knowledge', title: 'العلم والتفكر', icon: 'fa-brain', desc: 'التفكر' }, { id: 'life', title: 'الحياة والموت', icon: 'fa-hourglass-half', desc: 'الآخرة' },
    { id: 'judgement', title: 'يوم القيامة', icon: 'fa-bell', desc: 'يوم الدين' }
  ],

  quranResources: {
    ahkam: [{ s: 2, a: 183, title: "فرض الصيام" }, { s: 2, a: 196, title: "الحج والعمرة" }, { s: 5, a: 6, title: "الوضوء والتيمم" }, { s: 2, a: 282, title: "آية الدَّيْن (أطول آية)" }, { s: 4, a: 43, title: "شروط الصلاة" }, { s: 62, a: 9, title: "صلاة الجمعة" }, { s: 2, a: 228, title: "أحكام الرضاع" }, { s: 2, a: 233, title: "أحكام الطلاق والعدة" }, { s: 24, a: 58, title: "أحكام الاستئذان للأطفال" }, { s: 65, a: 1, title: "أحكام طلاق السنة" }],
    sharia: [{ s: 2, a: 178, title: "القصاص في القتلى" }, { s: 2, a: 275, title: "تحريم الربا وحل البيع" }, { s: 5, a: 38, title: "حد السرقة" }, { s: 24, a: 2, title: "حد الزنا" }, { s: 24, a: 4, title: "حد القذف" }, { s: 5, a: 33, title: "جزاء المفسدين في الأرض" }, { s: 4, a: 58, title: "أداء الأمانات والحكم بالعدل" }, { s: 4, a: 93, title: "تحريم قتل المؤمن" }],
    faraid: [{ s: 4, a: 11, title: "ميراث الأولاد والآباء" }, { s: 4, a: 12, title: "ميراث الأزواج والإخوة لأم" }, { s: 4, a: 176, title: "آية الكلالة (الإخوة والأخوات)" }, { s: 2, a: 180, title: "الوصية للوالدين والأقربين" }, { s: 2, a: 240, title: "الوصية للزوجة المتوفى عنها زوجها" }],
    stories: [{ s: 12, a: 4, title: "قصة يوسف ورؤياه" }, { s: 18, a: 9, title: "أصحاب الكهف" }, { s: 2, a: 30, title: "خلق آدم واستخلافه" }, { s: 71, a: 1, title: "دعوة نوح عليه السلام" }, { s: 20, a: 9, title: "موسى بالوادي المقدس" }, { s: 19, a: 16, title: "مريم وميلاد عيسى" }, { s: 27, a: 20, title: "سليمان والهدهد وملكة سبأ" }, { s: 28, a: 76, title: "قارون وخسف الأرض به" }, { s: 18, a: 60, title: "موسى والخضر" }, { s: 18, a: 83, title: "ذو القرنين" }],
    dua: [{ s: 1, a: 6, title: "طلب الهداية (الفاتحة)" }, { s: 2, a: 201, title: "طلب خير الدنيا والآخرة" }, { s: 3, a: 8, title: "الاستعانة بالصبر والصلاة" }, { s: 14, a: 40, title: "دعاء إبراهيم لإقامة الصلاة" }, { s: 21, a: 87, title: "دعاء ذي النون (يونس) في بطن الحوت" }, { s: 25, a: 74, title: "دعاء عباد الرحمن لصلاح الأسرة" }, { s: 27, a: 19, title: "شكر النعمة (سليمان)" }, { s: 28, a: 24, title: "دعاء موسى لما نزل به من خير" }, { s: 40, a: 7, title: "دعاء حملة العرش للمؤمنين" }],
    sabr: [{ s: 2, a: 153, title: "الاستعانة بالصبر والصلاة" }, { s: 3, a: 200, title: "المصابرة والمرابطة" }, { s: 12, a: 18, title: "صبر يعقوب الجميل" }, { s: 39, a: 10, title: "أجر الصابرين بغير حساب" }, { s: 31, a: 17, title: "الوصية بالصبر على المصائب (لقمان)" }, { s: 70, a: 5, title: "فاصبر صبراً جميلاً" }],
    rizq: [{ s: 11, a: 6, title: "كفالة الله لرزق الدواب" }, { s: 34, a: 39, title: "بسط الرزق لمن يشاء وقبضه" }, { s: 51, a: 22, title: "الرزق في السماء" }, { s: 65, a: 3, title: "الرزق من حيث لا يحتسب (التقوى)" }, { s: 20, a: 132, title: "وأمر أهلك بالصلاة.. نحن نرزقك" }, { s: 62, a: 11, title: "والله خير الرازقين" }],
    jannah: [{ s: 47, a: 15, title: "وصف أنهار الجنة" }, { s: 55, a: 46, title: "جنتان لمن خاف مقام ربه" }, { s: 56, a: 15, title: "مجالس وسرر أهل الجنة" }, { s: 78, a: 31, title: "مفاز المتقين" }, { s: 3, a: 133, title: "سارعوا إلى مغفرة وجنة" }, { s: 76, a: 12, title: "نعيم أهل الجنة (الإنسان)" }, { s: 88, a: 10, title: "في جنة عالية" }],
    nar: [{ s: 4, a: 56, title: "تجدد العذاب (تبديل الجلود)" }, { s: 67, a: 7, title: "شهيق النار وتغيظها" }, { s: 74, a: 26, title: "وصف سقر وما أدراك ما سقر" }, { s: 104, a: 4, title: "الحطمة الموقدة" }, { s: 78, a: 21, title: "إن جهنم كانت مرصاداً" }, { s: 69, a: 30, title: "سلسلة ذرعها سبعون ذراعاً" }],
    family: [{ s: 4, a: 19, title: "المعاشرة بالمعروف" }, { s: 30, a: 21, title: "آية المودة والرحمة بين الزوجين" }, { s: 17, a: 23, title: "بر الوالدين وخفض الجناح" }, { s: 66, a: 6, title: "حماية الأسرة وقايتها من النار" }, { s: 46, a: 15, title: "حمل الأم وفصالها وتعبها" }],
    manners: [{ s: 49, a: 11, title: "تحريم السخرية والتنابز بالألقاب" }, { s: 49, a: 12, title: "تحريم الظن والتجسس والغيبة" }, { s: 24, a: 27, title: "آداب الاستئذان لدخول البيوت" }, { s: 31, a: 19, title: "الاعتدال في المشي وغض الصوت" }, { s: 41, a: 34, title: "ادفع بالتي هي أحسن" }, { s: 25, a: 63, title: "صفات عباد الرحمن (يمشون هونا)" }],
    science: [{ s: 21, a: 30, title: "أصل الحياة من الماء ورتق السماوات" }, { s: 23, a: 14, title: "أطوار خلق الجنين في بطن أمه" }, { s: 39, a: 5, title: "كروية الأرض (التكوير الليل على النهار)" }, { s: 51, a: 47, title: "توسع الكون وبناء السماء" }, { s: 24, a: 40, title: "خلق السحاب والمطر والبرد" }, { s: 16, a: 66, title: "عالم النحل وصنع العسل" }],
    women: [{ s: 4, a: 4, title: "المهر حق خالص للمرأة" }, { s: 4, a: 32, title: "الذمة المالية المستقلة للرجال والنساء" }, { s: 3, a: 195, title: "المساواة في أجر العمل الصالح" }, { s: 24, a: 31, title: "أحكام الزينة وغض البصر" }, { s: 33, a: 59, title: "آية الحجاب وإدناء الجلابيب" }, { s: 60, a: 12, title: "مبايعة النساء المستقلة للنبي" }],
    advice: [{ s: 2, a: 281, title: "الاستعداد ليوم الحساب (آخر آية نزلت)" }, { s: 57, a: 20, title: "حقيقة الحياة الدنيا وزينتها" }, { s: 63, a: 10, title: "الحث على الإنفاق قبل الموت" }, { s: 103, a: 1, title: "سورة العصر (الخسران والنجاة)" }, { s: 6, a: 32, title: "وما الحياة الدنيا إلا لعب ولهو" }],
    tawhid: [{ s: 112, a: 1, title: "قل هو الله أحد (سورة الإخلاص)" }, { s: 2, a: 163, title: "وإلهكم إله واحد" }, { s: 20, a: 8, title: "الله لا إله إلا هو له الأسماء الحسنى" }, { s: 59, a: 22, title: "هو الله الذي لا إله إلا هو عالم الغيب" }, { s: 2, a: 255, title: "آية الكرسي (سيدة آي القرآن)" }],
    mercy: [{ s: 39, a: 53, title: "لا تقنطوا من رحمة الله (أرجى آية)" }, { s: 6, a: 12, title: "كتب على نفسه الرحمة" }, { s: 5, a: 74, title: "الدعوة للتوبة والاستغفار" }, { s: 40, a: 3, title: "غافر الذنب وقابل التوب" }, { s: 7, a: 156, title: "ورحمتي وسعت كل شيء" }],
    creation: [{ s: 7, a: 54, title: "خلق السماوات والأرض في ستة أيام" }, { s: 41, a: 9, title: "تفصيل أيام خلق الأرض وتقدير أقواتها" }, { s: 67, a: 3, title: "خلق سبع سماوات طباقاً بلا فطور" }, { s: 50, a: 38, title: "وما مسنا من لغوب (تنزيه الله عن التعب)" }],
    ibadah: [{ s: 51, a: 56, title: "وما خلقت الجن والإنس إلا ليعبدون" }, { s: 2, a: 43, title: "الأمر بإقامة الصلاة وإيتاء الزكاة" }, { s: 29, a: 45, title: "الصلاة تنهى عن الفحشاء والمنكر" }, { s: 22, a: 77, title: "اركعوا واسجدوا واعبدوا ربكم" }],
    social: [{ s: 49, a: 10, title: "إنما المؤمنون إخوة فأصلحوا" }, { s: 5, a: 2, title: "التعاون على البر والتقوى لا الإثم" }, { s: 24, a: 22, title: "العفو والصفح (ألا تحبون أن يغفر الله لكم)" }, { s: 3, a: 159, title: "فاعف عنهم واستغفر لهم وشاورهم" }],
    economy: [{ s: 83, a: 1, title: "ويل للمطففين في الكيل والميزان" }, { s: 2, a: 275, title: "أحل الله البيع وحرم الربا (الاقتصاد)" }, { s: 9, a: 34, title: "الوعيد لمن يكنزون الذهب والفضة" }, { s: 59, a: 7, title: "كي لا يكون دولة بين الأغنياء منكم" }],
    justice: [{ s: 4, a: 58, title: "أداء الأمانات والحكم بالعدل القاطع" }, { s: 5, a: 8, title: "اعدلوا هو أقرب للتقوى (حتى مع الأعداء)" }, { s: 6, a: 152, title: "وإذا قلتم فاعدلوا ولو كان ذا قربى" }, { s: 4, a: 135, title: "كونوا قوامين بالقسط شهداء لله" }],
    charity: [{ s: 2, a: 261, title: "مضاعفة أجر الإنفاق (كمثل حبة)" }, { s: 3, a: 92, title: "لن تنالوا البر حتى تنفقوا مما تحبون" }, { s: 57, a: 18, title: "المصدقين والمصدقات يضاعف لهم" }, { s: 2, a: 271, title: "الذين ينفقون أموالهم بالليل والنهار" }],
    knowledge: [{ s: 20, a: 114, title: "وقل رب زدني علما (دعاء العلم)" }, { s: 39, a: 9, title: "هل يستوي الذين يعلمون والذين لا يعلمون" }, { s: 58, a: 11, title: "يرفع الله الذين آمنوا والذين أوتوا العلم" }, { s: 35, a: 28, title: "إنما يخشى الله من عباده العلماء" }],
    life: [{ s: 3, a: 185, title: "كل نفس ذائقة الموت وإنما توفون أجوركم" }, { s: 67, a: 2, title: "الذي خلق الموت والحياة ليبلوكم" }, { s: 29, a: 57, title: "كل نفس ذائقة الموت ثم إلينا ترجعون" }, { s: 50, a: 19, title: "وجاءت سكرة الموت بالحق" }],
    judgement: [{ s: 99, a: 1, title: "إذا زلزلت الأرض زلزالها" }, { s: 101, a: 1, title: "القارعة ما القارعة" }, { s: 82, a: 1, title: "إذا السماء انفطرت وإذا الكواكب انتثرت" }, { s: 69, a: 13, title: "فإذا نفخ في الصور نفخة واحدة" }, { s: 80, a: 33, title: "يوم يفر المرء من أخيه وأمه وأبيه" }]
  },

  eventsData: [
    { key: 'hijri_new_year', title: 'رأس السنة الهجرية', hijriMonth: 1, hijriDay: 1, desc: 'ذكرى الهجرة النبوية', details: 'بداية التاريخ الإسلامي', verses: [{ s: 9, a: 40, desc: "إلا تنصروه فقد نصره الله" }] },
    { key: 'ashura', title: 'يوم عاشوراء', hijriMonth: 1, hijriDay: 10, desc: 'نجاة موسى عليه السلام', details: 'يوم صيام فضيل', verses: [{ s: 20, a: 77, desc: "ولقد أوحينا إلى موسى" }] },
    { key: 'mawlid', title: 'المولد النبوي', hijriMonth: 3, hijriDay: 12, desc: 'مولد النبي محمد ﷺ', details: 'ذكرى مولد سيد الخلق', verses: [{ s: 33, a: 40, desc: "ولكن رسول الله وخاتم النبيين" }] },
    { key: 'israa', title: 'الإسراء والمعراج', hijriMonth: 7, hijriDay: 27, desc: 'رحلة الإسراء والمعراج', details: 'معجزة الإسراء بالنبي ﷺ', verses: [{ s: 17, a: 1, desc: "سبحان الذي أسرى بعبده" }] },
    { key: 'mid_shaban', title: 'النصف من شعبان', hijriMonth: 8, hijriDay: 15, desc: 'ليلة النصف من شعبان', details: 'ليلة مباركة وتحويل القبلة', verses: [{ s: 2, a: 144, desc: "قد نرى تقلب وجهك في السماء" }] },
    { key: 'ramadan', title: 'بداية شهر رمضان', hijriMonth: 9, hijriDay: 1, desc: 'شهر الصيام والقيام', details: 'أنزل فيه القرآن', verses: [{ s: 2, a: 185, desc: "شهر رمضان الذي أنزل فيه القرآن" }] },
    { key: 'badr', title: 'غزوة بدر', hijriMonth: 9, hijriDay: 17, desc: 'يوم الفرقان', details: 'أول معركة كبرى في الإسلام', verses: [{ s: 3, a: 123, desc: "ولقد نصركم الله ببدر" }] },
    { key: 'qadr', title: 'ليلة القدر', hijriMonth: 9, hijriDay: 27, desc: 'خير من ألف شهر', details: 'نزول القرآن الكريم', verses: [{ s: 97, a: 1, desc: "إنا أنزلناه في ليلة القدر" }] },
    { key: 'eid_fitr', title: 'عيد الفطر المبارك', hijriMonth: 10, hijriDay: 1, desc: 'يوم فرح بإتمام الصيام', details: 'يتميز بصلاة العيد وزكاة الفطر', verses: [{ s: 87, a: 14, desc: "قد أفلح من تزكى" }] },
    { key: 'arafah', title: 'يوم عرفة', hijriMonth: 12, hijriDay: 9, desc: 'الوقوف بعرفة', details: 'أعظم أركان الحج', verses: [{ s: 5, a: 3, desc: "اليوم أكملت لكم دينكم" }] },
    { key: 'eid_adha', title: 'عيد الأضحى', hijriMonth: 12, hijriDay: 10, desc: 'يوم النحر', details: 'يوم الحج الأكبر', verses: [{ s: 108, a: 2, desc: "فصل لربك وانحر" }] }
  ],

  recitersList: {
    ajamy: { name: 'أحمد العجمي', bio: 'قارئ سعودي مشهور، يتميز بصوت رخيم وأداء مؤثر، ولد في مدينة الخبر عام 1968م.', baseUrl: 'https://everyayah.com/data/Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net/', photoFile: 'assets/reciters/ajamy.png' },
    alafasy: { name: 'مشاري العفاسي', bio: 'قارئ كويتي ومنشد بارز، ولد عام 1976م، يتمتع بصوت عذب وأسلوب مميز، حاصل على إجازات في القراءات العشر.', baseUrl: 'https://everyayah.com/data/Alafasy_128kbps/', photoFile: 'assets/reciters/alafasy.jpg' },
    husary: { name: 'الحصري', bio: 'شيخ القراء المصريين، ولد عام 1917م، وهو أول من سجل المصحف المرتل، ويُعرف بضبطه الشديد لأحكام التجويد.', baseUrl: 'https://everyayah.com/data/Husary_128kbps/', photoFile: 'assets/reciters/husary.jpg' },
    abdulbasit: { name: 'عبدالباسط', bio: 'يُلقب بـ "صوت مكة"، ولد في مصر عام 1927م، وهو أحد أشهر قراء القرآن في التاريخ، تميز بحنجرته الذهبية وأدائه الفريد.', baseUrl: 'https://everyayah.com/data/Abdul_Basit_Murattal_192kbps/', photoFile: 'assets/reciters/abdulbasit.jpg' },
    minshawy: { name: 'المنشاوي', bio: 'قارئ مصري، ولد عام 1920م، عُرف بخشوع صوته الفريد الذي يلمس القلوب، وكان يُلقب بـ "الصوت الباكي".', baseUrl: 'https://everyayah.com/data/Minshawy_Murattal_128kbps/', photoFile: 'assets/reciters/minshawy.jpg' },
    maaiqly: { name: 'ماهر المعيقلي', bio: 'إمام وخطيب المسجد الحرام بمكة المكرمة، يتميز بصوت عذب وجميل، ويحظى بشهرة واسعة عالمياً.', baseUrl: 'https://everyayah.com/data/MaherAlMuaiqly128kbps/', photoFile: 'assets/reciters/maaiqly.png' },
    hudhaify: { name: 'علي الحذيفي', bio: 'إمام وخطيب المسجد النبوي الشريف، يُعد من القراء الذين يتمتعون بوقار في الأداء ورصانة في التلاوة.', baseUrl: 'https://everyayah.com/data/Hudhaify_128kbps/', photoFile: 'assets/reciters/hudhaify.jpg' },
    jibreel: { name: 'محمد جبريل', bio: 'قارئ مصري مشهور، اشتهر بتلاواته في صلاة التراويح بمسجد عمرو بن العاص، ويتميز بصوت شجي ودعاء خاشع.', baseUrl: 'https://everyayah.com/data/Muhammad_Jibreel_128kbps/', photoFile: 'assets/reciters/jibreel.png' },
    juhany: { name: 'عبدالله الجهني', bio: 'إمام وخطيب المسجد الحرام بمكة المكرمة، يتميز بصوته القوي وأدائه الذي يجمع بين الترتيل المتقن والخشوع.', baseUrl: 'https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/', photoFile: 'assets/reciters/juhany.png' },
    budair: { name: 'صلاح البدير', bio: 'إمام وخطيب المسجد النبوي الشريف، عُرف بأسلوبه الهادئ والمؤثر في التلاوة، وله حضور بارز في الحرم النبوي.', baseUrl: 'https://everyayah.com/data/Salah_Al_Budair_128kbps/', photoFile: 'assets/reciters/budair.jpg' },
    ghamdi: { name: 'سعد الغامدي', bio: 'قارئ ومنشد سعودي، يتميز بصوت ندي وأداء عذب، وتعد تلاواته من أكثر المصاحف المرتلة استماعاً.', baseUrl: 'https://everyayah.com/data/Ghamadi_40kbps/', photoFile: 'assets/reciters/ghamdi.jpg' },
    shuraim: { name: 'سعود الشريم', bio: 'إمام وخطيب سابق للمسجد الحرام، يُعد من كبار القراء، وتميز بأدائه الرصين وصوته المميز خاصة في صلاة التراويح.', baseUrl: 'https://everyayah.com/data/Saood_ash-Shuraym_128kbps/', photoFile: 'assets/reciters/shuraim.png' },
    sudais: { name: 'عبدالرحمن السديس', bio: 'الرئيس العام لشؤون المسجد الحرام والمسجد النبوي، وإمام وخطيب المسجد الحرام، يتميز بصوت جهوري وقوة في الأداء.', baseUrl: 'https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/', photoFile: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Abdul-Rahman_Al-Sudais_%28Cropped%2C_2011%29.jpg' },
    online_exclusive: { name: 'قارئ (أونلاين فقط)', bio: 'هذا القارئ متاح للاستماع المباشر فقط ولا يدعم التحميل حالياً.', baseUrl: '', onlineOnly: true, photoFile: '' }
  },

  cities: [
    { name: 'مكة المكرمة', id: 'Makkah', country: 'SA', lat: 21.4225, lng: 39.8262, timezone: 3 },
    { name: 'المدينة المنورة', id: 'Madinah', country: 'SA', lat: 24.4672, lng: 39.6024, timezone: 3 },
    { name: 'الرياض', id: 'Riyadh', country: 'SA', lat: 24.7136, lng: 46.6753, timezone: 3 },
    { name: 'جدة', id: 'Jeddah', country: 'SA', lat: 21.5433, lng: 39.1728, timezone: 3 },
    { name: 'الدمام', id: 'Dammam', country: 'SA', lat: 26.4207, lng: 50.0888, timezone: 3 },
    { name: 'القاهرة', id: 'Cairo', country: 'EG', lat: 30.0444, lng: 31.2357, timezone: 2 },
    { name: 'الإسكندرية', id: 'Alexandria', country: 'EG', lat: 31.2001, lng: 29.9187, timezone: 2 },
    { name: 'عمان', id: 'Amman', country: 'JO', lat: 31.9454, lng: 35.9284, timezone: 3 },
    { name: 'القدس', id: 'Jerusalem', country: 'PS', lat: 31.7683, lng: 35.2137, timezone: 3 },
    { name: 'دبي', id: 'Dubai', country: 'AE', lat: 25.2048, lng: 55.2708, timezone: 4 },
    { name: 'إسطنبول', id: 'Istanbul', country: 'TR', lat: 41.0082, lng: 28.9784, timezone: 3 },
    { name: 'لندن', id: 'London', country: 'GB', lat: 51.5074, lng: -0.1278, timezone: 0 },
    { name: 'باريس', id: 'Paris', country: 'FR', lat: 48.8566, lng: 2.3522, timezone: 1 },
    { name: 'نيويورك', id: 'NewYork', country: 'US', lat: 40.7128, lng: -74.0060, timezone: -5 },
    { name: 'موسكو', id: 'Moscow', country: 'RU', lat: 55.7558, lng: 37.6173, timezone: 3 },
    { name: 'طوكيو', id: 'Tokyo', country: 'JP', lat: 35.6895, lng: 139.6917, timezone: 9 },
    { name: 'برلين', id: 'Berlin', country: 'DE', lat: 52.5200, lng: 13.4050, timezone: 1 },
    { name: 'روما', id: 'Rome', country: 'IT', lat: 41.9028, lng: 12.4964, timezone: 1 }
  ],

  juzDataList: [
    { id: 1, s: 1, a: 1 }, { id: 2, s: 2, a: 142 }, { id: 3, s: 2, a: 253 }, { id: 4, s: 3, a: 93 },
    { id: 5, s: 4, a: 24 }, { id: 6, s: 4, a: 148 }, { id: 7, s: 5, a: 82 }, { id: 8, s: 6, a: 111 },
    { id: 9, s: 7, a: 88 }, { id: 10, s: 8, a: 41 }, { id: 11, s: 9, a: 93 }, { id: 12, s: 11, a: 6 },
    { id: 13, s: 12, a: 53 }, { id: 14, s: 15, a: 1 }, { id: 15, s: 17, a: 1 }, { id: 16, s: 18, a: 75 },
    { id: 17, s: 21, a: 1 }, { id: 18, s: 23, a: 1 }, { id: 19, s: 25, a: 21 }, { id: 20, s: 27, a: 56 },
    { id: 21, s: 29, a: 46 }, { id: 22, s: 33, a: 31 }, { id: 23, s: 36, a: 28 }, { id: 24, s: 39, a: 32 },
    { id: 25, s: 41, a: 47 }, { id: 26, s: 46, a: 1 }, { id: 27, s: 51, a: 31 }, { id: 28, s: 58, a: 1 },
    { id: 29, s: 67, a: 1 }, { id: 30, s: 78, a: 1 }
  ],

  hizbDataList: [
    { id: 1, s: 1, a: 1 }, { id: 2, s: 2, a: 75 }, { id: 3, s: 2, a: 142 }, { id: 4, s: 2, a: 203 },
    { id: 5, s: 2, a: 253 }, { id: 6, s: 3, a: 15 }, { id: 7, s: 3, a: 93 }, { id: 8, s: 3, a: 171 },
    { id: 9, s: 4, a: 24 }, { id: 10, s: 4, a: 88 }, { id: 11, s: 4, a: 148 }, { id: 12, s: 5, a: 27 },
    { id: 13, s: 5, a: 82 }, { id: 14, s: 6, a: 36 }, { id: 15, s: 6, a: 111 }, { id: 16, s: 7, a: 47 },
    { id: 17, s: 7, a: 88 }, { id: 18, s: 7, a: 171 }, { id: 19, s: 8, a: 41 }, { id: 20, s: 9, a: 34 },
    { id: 21, s: 9, a: 93 }, { id: 22, s: 10, a: 26 }, { id: 23, s: 11, a: 6 }, { id: 24, s: 11, a: 84 },
    { id: 25, s: 12, a: 53 }, { id: 26, s: 13, a: 19 }, { id: 27, s: 15, a: 1 }, { id: 28, s: 16, a: 51 },
    { id: 29, s: 17, a: 1 }, { id: 30, s: 17, a: 99 }, { id: 31, s: 18, a: 75 }, { id: 32, s: 19, a: 59 },
    { id: 33, s: 21, a: 1 }, { id: 34, s: 22, a: 1 }, { id: 35, s: 23, a: 1 }, { id: 36, s: 24, a: 21 },
    { id: 37, s: 25, a: 21 }, { id: 38, s: 26, a: 111 }, { id: 39, s: 27, a: 56 }, { id: 40, s: 28, a: 51 },
    { id: 41, s: 29, a: 46 }, { id: 42, s: 31, a: 22 }, { id: 43, s: 33, a: 31 }, { id: 44, s: 34, a: 24 },
    { id: 45, s: 36, a: 28 }, { id: 46, s: 37, a: 145 }, { id: 47, s: 39, a: 32 }, { id: 48, s: 40, a: 41 },
    { id: 49, s: 41, a: 47 }, { id: 50, s: 43, a: 24 }, { id: 51, s: 46, a: 1 }, { id: 52, s: 48, a: 18 },
    { id: 53, s: 51, a: 31 }, { id: 54, s: 54, a: 1 }, { id: 55, s: 58, a: 1 }, { id: 56, s: 62, a: 1 },
    { id: 57, s: 67, a: 1 }, { id: 58, s: 72, a: 1 }, { id: 59, s: 78, a: 1 }, { id: 60, s: 87, a: 1 }
  ],

  bracketsList: [
    { name: 'قرآني', right: '﴿', left: '﴾' }, { name: 'زهرة', right: '۞', left: '۞' }, { name: 'مربع', right: '[', left: ']' },
    { name: 'قوسين', right: '(', left: ')' }, { name: 'مزخرف', right: '{', left: '}' }, { name: 'مزدوج', right: '《', left: '》' },
    { name: 'معين', right: '◈', left: '◈' }, { name: 'نجمة', right: '★', left: '★' }, { name: 'مميز', right: '⦑', left: '⦒' }
  ],

  fontsList: [
    { name: 'Amiri', font: '"Amiri", serif' },
    { name: 'Droid Naskh', font: '"Droid Arabic Naskh", serif' },
    { name: 'Droid Kufi', font: '"Droid Arabic Kufi", serif' },
    { name: 'Scheherazade', font: '"Scheherazade", serif' },
    { name: 'Lateef', font: '"Lateef", serif' },
    { name: 'Cairo', font: '"Cairo", sans-serif' },
    { name: 'Tajawal', font: '"Tajawal", sans-serif' },
    { name: 'Thuluth', font: '"Thuluth", serif' }
  ],

  themesList: ['islamic', 'green-gold', 'blue-gold', 'dark-gold', 'silver', 'night-owl', 'rose-gold', 'ocean', 'desert', 'royal-purple', 'emerald', 'sunset', 'midnight', 'forest', 'coral', 'lavender', 'antique-paper', 'deep-ocean', 'maroon-gold', 'charcoal-silver', 'sand-dune', 'plum-silk', 'turquoise-gem', 'autumn-leaf', 'steel-blue', 'ebony-ivory', 'ruby-gold', 'midnight-sapphire', 'ivory-silk', 'charcoal-gold']
};
