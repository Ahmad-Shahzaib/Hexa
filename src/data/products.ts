export type ProductModel = {
  id: string;
  modelCode: string;
  name: string;
  nameAr: string;
  image?: string;
  capacity?: string;
  idealForAr: string;
  idealForEn: string;
  specs?: { label: string; value: string; labelAr: string; valueAr: string }[];
};

export type ProductVideo = {
  id?: string;
  title: string;
  titleAr: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  description?: string;
  descriptionAr?: string;
};

export type DownloadableResource = {
  id?: string;
  title: string;
  titleAr: string;
  fileUrl: string;
  fileType: 'PDF' | 'CAD' | 'ZIP' | 'DOC' | 'XLS';
  fileSize: string;
  category: 'datasheet' | 'certificate' | 'manual' | 'cad';
  badge?: string;
  badgeAr?: string;
};

export type Product = {
  slug: string;
  name: string;
  nameAr: string;
  mainCategory: 'water-systems' | 'indoor-ventilation' | 'specialized-finishing-materials';
  category?: string;
  mainCategoryNameAr: string;
  mainCategoryNameEn: string;
  subcategory: string;
  subcategoryNameAr: string;
  subcategoryNameEn: string;
  tag: string;
  image: string;
  gallery?: string[];
  intro: string;
  introAr: string;
  description?: string;
  descriptionAr?: string;
  features: string[];
  featuresAr: string[];
  verified: boolean;
  specs?: { label: string; value: string; labelAr: string; valueAr: string }[];
  models?: ProductModel[];
  brochureUrl?: string;
  sourceUrl?: string;
  videoUrl?: string;
  videoTitle?: string;
  videoTitleAr?: string;
  videos?: ProductVideo[];
  downloadableResources?: DownloadableResource[];
};

export type SubCategory = {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  icon: string;
};

export type MainCategory = {
  id: 'water-systems' | 'indoor-ventilation' | 'specialized-finishing-materials';
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  icon: string;
  subcategories: SubCategory[];
};

// Exactly 3 Main Categories as required
export const mainCategories: MainCategory[] = [
  {
    id: 'water-systems',
    nameAr: 'أنظمة المياه',
    nameEn: 'Water Systems',
    taglineAr: 'معالجة - نقل - تسخين - تصريف',
    taglineEn: 'Treatment, Pumping, Heating & Drainage',
    icon: 'water_drop',
    subcategories: [
      {
        id: 'drainage-systems',
        nameAr: 'أنظمة الصرف والشاور',
        nameEn: 'Drainage & Shower Systems',
        descriptionAr: 'صفايات أرضية وشاور ثنائية الوجه من الستانلس ستيل 304 مع صمامات عدم الرجوع',
        descriptionEn: 'Dual-face 304 stainless steel floor and linear shower drains with check valves',
        icon: 'filter_alt',
      },
      {
        id: 'filtration-systems',
        nameAr: 'أنظمة تنقية المياه',
        nameEn: 'Water Filtration Systems',
        descriptionAr: 'فلاتر تنقية مركزية ثلاثية المراحل وشمعات الغيار المعتمدة',
        descriptionEn: '3-stage whole-house central water filtration and replacement cartridges',
        icon: 'water_bottle',
      },
      {
        id: 'water-pumps',
        nameAr: 'مضخات المياه والتعزيز',
        nameEn: 'Water Pumps & Boosters',
        descriptionAr: 'مضخات تعزيز الضغط الذكية المتغيرة التردد VFD والمضخات الغاطسة',
        descriptionEn: 'Smart permanent-magnet variable frequency booster and drainage pumps',
        icon: 'speed',
      },
      {
        id: 'water-heating-systems',
        nameAr: 'أنظمة تسخين المياه الفورية',
        nameEn: 'Instant Water Heating Systems',
        descriptionAr: 'سخانات مياه فورية ذكية بتحكم Wi-Fi وشاشات لمس رقمية',
        descriptionEn: 'Smart Wi-Fi enabled digital instant tankless water heaters',
        icon: 'thermostat',
      },
    ],
  },
  {
    id: 'indoor-ventilation',
    nameAr: 'أنظمة التهوية الداخلية',
    nameEn: 'Indoor Ventilation Systems',
    taglineAr: 'تجديد هواء مستمر - هدوء تام - كفاءة طاقة',
    taglineEn: 'Continuous Fresh Air, Whisper Quiet & Energy Efficient',
    icon: 'air',
    subcategories: [
      {
        id: 'ceiling-exhaust-fans',
        nameAr: 'مراوح تهوية السقف المخفية',
        nameEn: 'Ceiling Exhaust Fans',
        descriptionAr: 'مراوح طرد مركزي مخفية هادئة جداً بصندوق مجلفن مقاوم للصدأ بمختلف قوى السحب',
        descriptionEn: 'Concealed whisper-quiet centrifugal ceiling exhaust fans in galvanized steel',
        icon: 'mode_fan',
      },
      {
        id: 'mechanical-ventilation',
        nameAr: 'مراوح تهوية ميكانيكية',
        nameEn: 'Mechanical Ventilation',
        descriptionAr: 'مراوح دوران حر للمداخن تعمل بحركة الرياح 24/7 دون استهلاك كهربائي',
        descriptionEn: 'Wind-driven 24/7 zero-electricity mechanical chimney roof ventilators',
        icon: 'toys',
      },
      {
        id: 'kitchen-ventilation',
        nameAr: 'أنظمة تهوية المطابخ',
        nameEn: 'Kitchen Ventilation',
        descriptionAr: 'مداخن وشفاطات مطابخ ذكية بحساسات إيماءات وفلاتر بافل ومحركات تيربو',
        descriptionEn: 'High-performance kitchen range hoods with gesture control and turbo airflow',
        icon: 'skillet',
      },
      {
        id: 'roof-ventilation',
        nameAr: 'مراوح السطح المتخصصة',
        nameEn: 'Specialized Roof Ventilation',
        descriptionAr: 'مراوح أسطح طاردة مركزية ورأسية فائقة التحمل للمطابخ والمطاعم والمصانع',
        descriptionEn: 'Heavy-duty centrifugal and vertical discharge rooftop exhaust ventilators',
        icon: 'cyclone',
      },
      {
        id: 'ventilation-accessories',
        nameAr: 'ملحقات قنوات التهوية',
        nameEn: 'Ventilation Accessories',
        descriptionAr: 'لي مرن 3 طبقات، غوالق قبة ستانلس ستيل، محركات تخفيض وأغطية ديكور',
        descriptionEn: '3-layer flexible ducts, stainless dome vent caps, reducers & fan covers',
        icon: 'tune',
      },
    ],
  },
  {
    id: 'specialized-finishing-materials',
    nameAr: 'مواد التشطيبات المتخصصة',
    nameEn: 'Specialized Finishing Materials',
    taglineAr: 'حلول إنشائية معمارية - متانة واستدامة',
    taglineEn: 'Architectural Building Chemistry, Durability & Precision',
    icon: 'format_paint',
    subcategories: [
      {
        id: 'tile-adhesives',
        nameAr: 'غراء البلاط والبورسلين',
        nameEn: 'Tile Adhesives',
        descriptionAr: 'غراء بلاط بتقنية أسترالية عالي الالتصاق ومعالج بالبوليمرات',
        descriptionEn: 'Australian-technology high-adhesion polymer-modified tile adhesives',
        icon: 'square',
      },
      {
        id: 'construction-bonding-agents',
        nameAr: 'كيميكال ومواد الربط الإنشائي',
        nameEn: 'Construction Bonding Agents',
        descriptionAr: 'سائل مستخلص عالي التركيز من البوليفينيل لأعمال اللياسة والطرطشة والخرسانة',
        descriptionEn: 'Concentrated polyvinyl bonding chemicals for plastering and concrete work',
        icon: 'science',
      },
      {
        id: 'tile-profiles',
        nameAr: 'زوايا وبروفايلات البلاط',
        nameEn: 'Tile Profiles & Trims',
        descriptionAr: 'بروفايلات ألمنيوم وستانلس ستيل لحماية حواف البلاط والدرج وفواصل التمدد',
        descriptionEn: 'Architectural aluminium profiles, edge trims, and movement expansion joints',
        icon: 'border_all',
      },
    ],
  },
];

export const products: Product[] = [
  // ==========================================
  // 1. WATER SYSTEMS (أنظمة المياه)
  // ==========================================

  // 1.1 Drainage Systems
  {
    slug: 'hexdrainer-dual-face',
    name: 'HEXDrainer Dual-Face Floor & Shower Drain with Anti-Odor Check Valve',
    nameAr: 'صفايات صرف وشاور HEXDrainer ثنائية الوجه مع صمام عدم الرجوع',
    mainCategory: 'water-systems',
    mainCategoryNameAr: 'أنظمة المياه',
    mainCategoryNameEn: 'Water Systems',
    subcategory: 'drainage-systems',
    subcategoryNameAr: 'أنظمة الصرف والشاور',
    subcategoryNameEn: 'Drainage & Shower Systems',
    tag: 'SS 304 GRADE',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=868,fit=crop/mP4pxMzgRKUGN0LO/8-mxBZENV9BqfBLo4r.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=868,fit=crop/mP4pxMzgRKUGN0LO/8-mxBZENV9BqfBLo4r.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/mP4pxMzgRKUGN0LO/a10scuo--uu-5-mjE4LVNERbI5wQ1a.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=275,fit=crop/mP4pxMzgRKUGN0LO/12-AMqb2wxxNEHqE6lD.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=251,fit=crop/mP4pxMzgRKUGN0LO/40a40-2-mk3z21B67jFEqgvw.jpg',
    ],
    intro: 'Dual-face reversible architectural floor and shower drain made of AISI 304 stainless steel with a smart magnetic one-way check valve.',
    introAr: 'صفاية ثنائية الوجه تتيح مرونة الاختيار بين وجه الستانلس ستيل المصقول أو تعبئة البلاط، مزودة بصمام إغلاق ذكي مانع لارتداد الروائح والحشرات والطفح.',
    description: 'HEXDrainer combines aesthetic appeal, durability, and health protection. The dual-face tray allows seamless matching with tiles or modern metallic styling. Equipped with a spring-assisted non-return valve that stays closed by default and opens freely during water flow, preventing backflow flooding, sewer odors, and insects.',
    descriptionAr: 'تجمع صفاية HEXDrainer بين المظهر الجمالي والديمومة والحماية الصحية التامة. صممت ثنائية الوجه لتمنحك حرية تغطيتها بنفس نوع بلاط الأرضية أو اعتماد وجه الستانلس ستيل الفاخر. مزودة بصمام مانع للرجوع يغلق تلقائياً لعدم السماح بركود الروائح أو عبور الحشرات والزواحف ومياه الطفح إلى داخل الغرفة.',
    features: [
      'Dual-face design: reversible between tile insert and brushed stainless finish',
      'One-way mechanical gravity check valve blocks odors and sewer insects',
      'High-velocity drainage capacity up to 60 L/min without water stagnation',
      'Available with beveled rounded edges or precision laser-cut square edges',
      'Crafted from surgical AISI 304 stainless steel resistant to harsh saline water',
    ],
    featuresAr: [
      'تصميم ثنائي الوجه: مرونة تامة بين تعبئة البلاط المتطابق أو وجه الستانلس ستيل الفاخر',
      'صمام إغلاق ذكي مانع للرجوع يمنع ارتداد الروائح الكريهة والحشرات والطفح نهائياً',
      'سعة تصريف عالية تصل إلى 60 لتر/دقيقة تمنع تجمع وركود المياه في دورات المياه والشاور',
      'تتوفر بنوعين من الحواف: حواف مبرومة انسيابية ناعمة أو حواف قص ليزر فائقة الدقة',
      'مصنعة من ستانلس ستيل 304 عالي المقاومة للأملاح والمنظفات الكيميائية مع ضمان 5 سنوات',
    ],
    verified: true,
    specs: [
      { label: 'Material Grade', value: 'AISI 304 Surgical Stainless Steel', labelAr: 'مادة التصنيع', valueAr: 'ستانلس ستيل 304 المقاوم للصدأ والتآكل' },
      { label: 'Available Sizes', value: '10×10 cm, 15×15 cm, 20×20 cm, Linear', labelAr: 'المقاسات المتوفرة', valueAr: '10×10 سم ، 15×15 سم ، 20×20 سم ، وشاور طولي' },
      { label: 'Edge Types', value: 'Beveled Rolled / CNC Laser Cut', labelAr: 'نوع الحواف', valueAr: 'حواف مبرومة ناعمة أو حواف قص ليزر هندسية' },
      { label: 'Finishes / Colors', value: 'Chrome Brushed, Matte Black, Luxury Gold', labelAr: 'الألوان المتاحة', valueAr: 'كروم مصقول، أسود مطفي فاخر، ذهبي ملكي' },
      { label: 'Backflow Valve', value: 'Magnetic Spring Seal (Gravity One-Way)', labelAr: 'صمام الحماية', valueAr: 'صمام ميكانيكي ذكي مغناطيسي مانع للرجوع والروائح' },
    ],
    models: [
      {
        id: 'drain-1010',
        modelCode: 'HEX-DR-1010',
        name: 'HEXDrainer 10×10 cm Standard',
        nameAr: 'صفاية صرف HEXDrainer مقاس 10×10 سم',
        capacity: '40 L/min',
        idealForAr: 'مثالية لدورات المياه المنزلية القياسية ومغاسل الضيوف',
        idealForEn: 'Ideal for standard residential bathrooms and powder rooms',
        specs: [
          { label: 'Dimensions', value: '100 × 100 mm', labelAr: 'الأبعاد', valueAr: '100 × 100 ملم' },
          { label: 'Outlet Diameter', value: '2 Inch (50 mm)', labelAr: 'قطر المخرج', valueAr: '2 إنش (50 ملم)' },
        ],
      },
      {
        id: 'drain-1515',
        modelCode: 'HEX-DR-1515',
        name: 'HEXDrainer 15×15 cm High-Capacity',
        nameAr: 'صفاية صرف HEXDrainer مقاس 15×15 سم',
        capacity: '60 L/min',
        idealForAr: 'مثالية لدورات المياه الرئيسية والفلل والمطابخ المنزلية',
        idealForEn: 'Ideal for master suites, villa bathrooms, and domestic kitchens',
        specs: [
          { label: 'Dimensions', value: '150 × 150 mm', labelAr: 'الأبعاد', valueAr: '150 × 150 ملم' },
          { label: 'Outlet Diameter', value: '3 Inch / 4 Inch', labelAr: 'قطر المخرج', valueAr: '3 إنش / 4 إنش' },
        ],
      },
      {
        id: 'drain-2020',
        modelCode: 'HEX-DR-2020',
        name: 'HEXDrainer 20×20 cm Commercial Extra-Wide',
        nameAr: 'صفاية صرف HEXDrainer مقاس 20×20 سم',
        capacity: '90 L/min',
        idealForAr: 'مثالية للمطابخ التجارية والمطاعم والمغاسل الكبرى',
        idealForEn: 'Ideal for commercial kitchens, restaurant prep, and large wash areas',
        specs: [
          { label: 'Dimensions', value: '200 × 200 mm', labelAr: 'الأبعاد', valueAr: '200 × 200 ملم' },
          { label: 'Outlet Diameter', value: '4 Inch (110 mm)', labelAr: 'قطر المخرج', valueAr: '4 إنش (110 ملم)' },
        ],
      },
      {
        id: 'drain-shower',
        modelCode: 'HEX-DR-SHOWER',
        name: 'HEXDrainer Linear Walk-in Shower Channel',
        nameAr: 'صفاية شاور طولية HEXDrainer من الستانلس ستيل',
        capacity: '70 L/min',
        idealForAr: 'مثالية لكبائن الشاور الفاخرة والفنادق وتصاميم البلاط المفتوح',
        idealForEn: 'Ideal for walk-in luxury showers, wet rooms, and hotel hospitality suites',
        specs: [
          { label: 'Length Options', value: '60 cm / 80 cm / 100 cm', labelAr: 'خيارات الطول', valueAr: '60 سم / 80 سم / 100 سم' },
          { label: 'Tray Depth', value: '20 mm (Direct Tile Insert)', labelAr: 'عمق التجويف', valueAr: '20 ملم لتعبئة البلاط بسهولة' },
        ],
      },
    ],
  },

  // 1.2 Water Filtration Systems
  {
    slug: 'hextank-water-filtration',
    name: 'HEX TANK 3-Stage Central Whole-House Water Purification System',
    nameAr: 'فلتر تنقية المياه ثلاثي المراحل HEX TANK لمعالجة المياه المنزلية',
    mainCategory: 'water-systems',
    mainCategoryNameAr: 'أنظمة المياه',
    mainCategoryNameEn: 'Water Systems',
    subcategory: 'filtration-systems',
    subcategoryNameAr: 'أنظمة تنقية المياه',
    subcategoryNameEn: 'Water Filtration Systems',
    tag: '3-STAGE PURIFICATION',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    videoTitle: 'HEX TANK 3-Stage Filtration Performance & Pressure Test',
    videoTitleAr: 'اختبار كفاءة تنقية فلتر HEX TANK الثلاثي ومقاومة ضغط المياه',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1024,fit=crop/mP4pxMzgRKUGN0LO/001-VqfCyLOE56gegRbJ.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1024,fit=crop/mP4pxMzgRKUGN0LO/001-VqfCyLOE56gegRbJ.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1659,fit=crop/mP4pxMzgRKUGN0LO/coconut-oil-benefits-for-skin-17-uXkQ5IU0b4xHs50H.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1406,fit=crop/mP4pxMzgRKUGN0LO/coconut-oil-benefits-for-skin-16-hVsKxyRmru33zbd5.jpg',
    ],
    intro: 'Triple-stage municipal water filtration protecting household piping, heaters, and sanitary fixtures from sand, silt, rust, and scale.',
    introAr: 'فلتر تنقية ثلاثي المراحل لمعالجة وتنقية مياه شبكة الإمداد المنزلية، يحمي الخزانات العلوية والأرضية والمواسير والأدوات الصحية من الشوائب والترسبات الكلسية.',
    description: 'Engineered specifically for Saudi tap water conditions to purify domestic water before storage and distribution. Phase 1 captures large sediments and sand; Phase 2 purifies chlorine and organic odors with activated carbon; Phase 3 conditions the water to prevent hard scale deposits. Protects mixers, heaters, and home health.',
    descriptionAr: 'صنع خصيصاً لمعالجة مياه الشبكة العامة في المملكة قبل دخولها إلى خزانات المنازل. يقوم بترشيح وتنقية المياه من الأتربة والشوائب والترسبات الرملية والكلسية، مما يطيل عمر الأدوات الصحية مثل المحابس والخلاطات والسخانات ويحمي المستخدم وعائلته بمياه نقية وصحية.',
    features: [
      '3-stage consecutive micron filtration for sediment, particulate rust, and chlorine',
      'High-pressure burst-tested filter housings with dual pressure release valves',
      'Protects expensive mixers, overhead rain showers, and heating coils from scale',
      'Simple DIY cartridge replacement with standard 10-inch and jumbo sizing',
      'Prevents sludge buildup in ground and rooftop domestic water tanks',
    ],
    featuresAr: [
      'معالجة وتنقية شاملة على 3 مراحل للتخلص من الرمال والأتربة والصدأ والكلور',
      'علب فلاتر مدعمة تتحمل ضغوط المياه العالية مع صمامات تنفيس ضغط مزدوجة',
      'حماية مستدامة للأدوات الصحية وخلاطات الدش والسخانات من الترسبات الكلسية والتلف',
      'سهولة تامة في فك واستبدال خراطيش الفلتر الدورية دون الحاجة إلى فني متخصص',
      'منع تراكم الطمي والشوائب داخل الخزانات الأرضية والعلوية للمبنى',
    ],
    verified: true,
    downloadableResources: [
      {
        id: 'datasheet',
        title: 'HEX TANK 3-Stage Filtration Specifications & Micron Ratings (Datasheet)',
        titleAr: 'كتالوج مواصفات فلتر التانكي ثلاثي المراحل ومعدلات الميكرون (Datasheet)',
        fileUrl: '/downloads/hex-technical-datasheet.pdf',
        fileType: 'PDF',
        fileSize: '2.5 MB',
        category: 'datasheet',
        badge: 'SBC 601 Compliant',
        badgeAr: 'مطابق لكود السباكة SBC 601',
      },
      {
        id: 'certificate',
        title: 'SASO Water Treatment & Food-Grade Material Certificate',
        titleAr: 'شهادة مطابقة هيئة المواصفات ومأمونية المواد الغذائية SASO',
        fileUrl: '/downloads/hex-saso-sbc-certificate.pdf',
        fileType: 'PDF',
        fileSize: '1.2 MB',
        category: 'certificate',
        badge: 'SASO Certified',
        badgeAr: 'معتمد من هيئة المواصفات',
      },
    ],
    specs: [
      { label: 'Filtration Stages', value: '3 Stages (PP Sediment + GAC + CTO Carbon Block)', labelAr: 'مراحل الفلترة', valueAr: '3 مراحل (بولي بروبيلين + كربون نشط + كربون بلوك)' },
      { label: 'Housing Size', value: 'Standard 10-Inch or Jumbo 20-Inch', labelAr: 'مقاس العلب', valueAr: 'قياسي 10 إنش أو جامبو 20 إنش' },
      { label: 'Inlet / Outlet', value: '1 Inch Brass Threads (DN25)', labelAr: 'فتحات الدخول والخروج', valueAr: '1 إنش نحاسي متين' },
      { label: 'Working Pressure', value: '1.5 to 8.0 Bar', labelAr: 'ضغط التشغيل المعتمد', valueAr: 'من 1.5 إلى 8.0 بار' },
    ],
    models: [
      {
        id: 'tank-3stage',
        modelCode: 'HEX-TANK-3S',
        name: 'HEX TANK 3-Stage Whole House System',
        nameAr: 'فلتر HEX TANK الثلاثي المتكامل للمنازل والفلل',
        capacity: '40 L/min Flow',
        idealForAr: 'الخيار القياسي للفلل والمنازل المستقلة لضمان تنقية مياه المبنى بالكامل',
        idealForEn: 'Standard solution for residential villas to purify all household inlets',
      },
      {
        id: 'tank-2stage',
        modelCode: 'HEX-TANK-2S',
        name: 'HEX TANK 2-Stage Compact System',
        nameAr: 'فلتر HEX TANK الثنائي المدمج للشقق والمطابخ',
        capacity: '30 L/min Flow',
        idealForAr: 'ملائم للشقق والمطابخ والوحدات السكنية ذات المساحات المحدودة',
        idealForEn: 'Compact design tailored for apartments and localized kitchen branches',
      },
    ],
  },
  {
    slug: 'hextank-cartridges',
    name: 'HEX TANK Replacement Filter Cartridges & Media Kits',
    nameAr: 'شمعات وخرطوشة غيار فلاتر HEX TANK المعتمدة',
    mainCategory: 'water-systems',
    mainCategoryNameAr: 'أنظمة المياه',
    mainCategoryNameEn: 'Water Systems',
    subcategory: 'filtration-systems',
    subcategoryNameAr: 'أنظمة تنقية المياه',
    subcategoryNameEn: 'Water Filtration Systems',
    tag: 'ORIGINAL CARTRIDGES',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=2200,fit=crop/mP4pxMzgRKUGN0LO/coconut-oil-benefits-for-skin-14-q1GuDLlfjioFfet8.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=2200,fit=crop/mP4pxMzgRKUGN0LO/coconut-oil-benefits-for-skin-14-q1GuDLlfjioFfet8.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=375,fit=crop/mP4pxMzgRKUGN0LO/coconut-oil-benefits-for-skin-26-2weMt4yM5wlUYOCc.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1000,fit=crop/mP4pxMzgRKUGN0LO/coconut-oil-benefits-for-skin-34-u37cq0JrOhMyYfLa.jpg',
    ],
    intro: 'Original replacement filter cartridges for HEX TANK single, double, and triple-stage filtration systems.',
    introAr: 'شمعات غيار الفلاتر الأصلية طراز HEX TANK الثلاثي أو المفرد والثنائي بمقاس 10 بوصة و20 بوصة لضمان كفاءة الترشيح المستمر.',
    features: [
      'Stage 1: 5-micron melt-blown polypropylene for sand, rust, and suspended debris',
      'Stage 2: Granular activated coconut shell carbon for chlorine, taste, and odor reduction',
      'Stage 3: Extruded solid carbon block (CTO) for microscopic particulate conditioning',
      'Standard 10-inch universal dimensions compatible with all HEX TANK units',
    ],
    featuresAr: [
      'المرحلة الأولى: شمعة قطنية بولي بروبيلين 5 ميكرون لاحتجاز الرمال والأتربة والصدأ',
      'المرحلة الثانية: شمعة كربون نشط حبيبي مستخلص من قشور جوز الهند لإزالة الكلور والروائح',
      'المرحلة الثالثة: شمعة كربون بلوك مصمت للترشيح الدقيق وتحسين طعم ونقاء المياه',
      'مقاس قياسي 10 بوصة يتوافق مع كافة موديلات الفلاتر الثلاثية والثنائية',
    ],
    verified: true,
    downloadableResources: [
      {
        id: 'datasheet',
        title: 'HEX TANK Cartridges Replacement Guide & Micron Specifications',
        titleAr: 'دليل شمعات فلتر التانكي ومواصفات الميكرون ونسب التصفية',
        fileUrl: '/downloads/hex-technical-datasheet.pdf',
        fileType: 'PDF',
        fileSize: '1.8 MB',
        category: 'datasheet',
        badge: 'Food-Grade Certified',
        badgeAr: 'معتمد للمياه الصالحة للشرب',
      },
      {
        id: 'certificate',
        title: 'SASO Replacement Cartridge Quality Certificate',
        titleAr: 'شهادة جودة شمعات الفلتر المعتمدة من هيئة المواصفات SASO',
        fileUrl: '/downloads/hex-saso-sbc-certificate.pdf',
        fileType: 'PDF',
        fileSize: '1.1 MB',
        category: 'certificate',
        badge: 'SASO Approved',
        badgeAr: 'مطابق للمواصفات القياسية',
      },
    ],
    specs: [
      { label: 'Cartridge Height', value: '10 Inch / 20 Inch', labelAr: 'طول الشمعة', valueAr: '10 بوصة قياسية / 20 بوصة جامبو' },
      { label: 'Micron Rating', value: '5 Micron', labelAr: 'دقة الترشيح', valueAr: '5 ميكرون دقيق' },
      { label: 'Replacement Interval', value: 'Every 3 to 6 Months (depending on usage)', labelAr: 'دورة الاستبدال المقترحة', valueAr: 'كل 3 إلى 6 أشهر حسب كثافة الاستهلاك' },
    ],
    models: [
      {
        id: 'cart-kit-3',
        modelCode: 'CART-KIT-3S',
        name: 'HEX TANK 3-Stage Full Refresh Kit',
        nameAr: 'طقم شمعات الغيار الكامل الثلاثي 10 بوصة',
        capacity: '3 Cartridges Set',
        idealForAr: 'التبديل الدوري الكامل لجميع مراحل فلتر HEX TANK الثلاثي',
        idealForEn: 'Full scheduled replacement of all 3 stages for HEX TANK units',
      },
      {
        id: 'cart-pp-5m',
        modelCode: 'CART-PP-5M',
        name: 'Stage 1 Sediment Cotton Cartridge',
        nameAr: 'شمعة قطنية بولي بروبيلين المرحلة الأولى (5 ميكرون)',
        capacity: '5 Micron PP',
        idealForAr: 'استبدال المرحلة الأولى للتخلص من الرواسب الرملية والصدأ',
        idealForEn: 'Stage 1 coarse particle replacement for sand and rust filtration',
      },
    ],
  },

  // 1.3 Water Pumps
  {
    slug: 'hex-water-pumps',
    name: 'HEX Intelligent Booster & Lifting Water Pumps (HEX PUMPS)',
    nameAr: 'مضخات المياه ومضخات التعزيز الذكية HEX PUMPS',
    mainCategory: 'water-systems',
    mainCategoryNameAr: 'أنظمة المياه',
    mainCategoryNameEn: 'Water Systems',
    subcategory: 'water-pumps',
    subcategoryNameAr: 'مضخات المياه والتعزيز',
    subcategoryNameEn: 'Water Pumps & Boosters',
    tag: 'INVERTER VFD',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=970,fit=crop/mP4pxMzgRKUGN0LO/ooo-osso3-uou-oouossuhex-sub-0.5p-lN0ezlfc2lVaOWJ0.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=970,fit=crop/mP4pxMzgRKUGN0LO/ooo-osso3-uou-oouossuhex-sub-0.5p-lN0ezlfc2lVaOWJ0.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=911,fit=crop/mP4pxMzgRKUGN0LO/uuo-u-uuuo3-hex-controler-2-2-EwNgkRYaggXw15Z3.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=651,fit=crop/mP4pxMzgRKUGN0LO/oaouu-opooo-hex-flow-switch-1-fpAJEsF82LQza0sW.jpg',
    ],
    intro: 'Permanent-magnet variable frequency booster pumps engineered for continuous operation, stable pressure, and energy conservation across Saudi Arabia.',
    introAr: 'منظومة مضخات التعزيز الذكية HEX BOOSTER المصممة بعناية فائقة لتلائم أجواء المملكة، وتمنحك تدفق مياه منتظم وضغطاً ثابتاً مع حماية التشغيل الجاف.',
    description: 'Pumps are the critical heartbeat of any modern plumbing network. HEX PUMPS provide Whisper-Quiet operation, permanent magnet VFD energy efficiency, and high corrosion resistance. Perfect for boosting domestic water from roof tanks or feeding the house directly from ground tanks without pressure fluctuations.',
    descriptionAr: 'تعد المضخات المكون الأساسي في شبكات المياه الحديثة. تم تصميم منظومة مضخات التعزيز HEX BOOSTER بعناية فائقة للتوافق مع مناخ المملكة وطبيعة الاستخدامات، وتعتبر الخيار الأمثل لتعزيز دفع المياه في شبكات الإمداد سواء من الخزان العلوي أو لتغذية المنزل من الخزان الأرضي مباشرة دون تذبذب في الضغط مع خفض استهلاك الكهرباء بنسبة 50%.',
    features: [
      'Permanent-magnet variable frequency motor (VFD) saves up to 50% electricity',
      'Constant hydraulic pressure delivery even when multiple taps/showers run simultaneously',
      'Integrated intelligent dry-run protection shuts off pump safely if water supply stops',
      'Whisper-quiet brushless operation (< 45 dB) eliminating indoor water hammer vibration',
      'Anti-seize stainless steel shaft and brass impeller for long continuous life',
    ],
    featuresAr: [
      'محرك ذكي بتردد متغير (VFD) ومغناطيس دائم يوفر حتى 50% من استهلاك الطاقة الكهربائية',
      'ضغط هيدروليكي ثابت ومستقر حتى عند تشغيل عدة حمامات وشطافات في نفس الوقت',
      'نظام حماية ذكي من التشغيل الجاف يفصل المضخة تلقائياً عند انقطاع مصدر المياه',
      'صوت فائق الهدوء أقل من 45 dB يمنع الإزعاج والاهتزازات داخل جدران المبنى',
      'عمود دوران من الستانلس ستيل وريش نحاسية مضادة للالتصاق والصدأ مصممة للخدمة الشاقة',
    ],
    verified: true,
    specs: [
      { label: 'Voltage & Frequency', value: '220V / 60Hz Single Phase', labelAr: 'الجهد والتردد', valueAr: '220 فولت / 60 هرتز مطابق للمواصفات السعودية' },
      { label: 'Motor Technology', value: 'Permanent Magnet Synchronous VFD', labelAr: 'تقنية المحرك', valueAr: 'محرك متزامن بمغناطيس دائم مع تحكم بالتردد VFD' },
      { label: 'Max Head', value: 'Up to 38 Meters', labelAr: 'أقصى ارتفاع ضخ', valueAr: 'حتى 38 متراً' },
      { label: 'Noise Rating', value: '< 45 dB Whisper Level', labelAr: 'مستوى الضجيج', valueAr: 'أقل من 45 ديسيبل فائق الهدوء' },
    ],
    models: [
      {
        id: 'pump-pr05ss',
        modelCode: 'HEX PR 0.5 SS',
        name: 'HEX PR 0.5 SS Intelligent Booster Pump',
        nameAr: 'مضخة التعزيز الذكية HEX PR 0.5 SS ستانلس ستيل (0.5 حصان)',
        capacity: '0.5 HP / 35 L/min',
        idealForAr: 'مثالية للفلل والوحدات السكنية المكونة من دورين إلى 4 أدوار لتعزيز الضغط',
        idealForEn: 'Tailored for 2-4 story villas requiring silent continuous pressure boosting',
        specs: [
          { label: 'Power', value: '0.37 kW (0.5 HP)', labelAr: 'القدرة', valueAr: '0.37 كيلو واط (نصف حصان)' },
          { label: 'Body', value: 'Stainless Steel 304', labelAr: 'جسم المضخة', valueAr: 'ستانلس ستيل 304 الغذائي المقاوم للصدأ' },
        ],
      },
      {
        id: 'pump-pr035s',
        modelCode: 'HEX PR 0.35 S',
        name: 'HEX PR 0.35 S Automatic Booster Pump',
        nameAr: 'مضخة التعزيز الأوتوماتيكية HEX PR 0.35 S (0.35 حصان)',
        capacity: '0.35 HP / 28 L/min',
        idealForAr: 'مثالية للشقق المستقلة والأدوار المفردة والمطابخ والغسالات',
        idealForEn: 'Optimal for single-floor apartments, localized water lines, and laundry setups',
        specs: [
          { label: 'Power', value: '0.26 kW (0.35 HP)', labelAr: 'القدرة', valueAr: '0.26 كيلو واط (0.35 حصان)' },
        ],
      },
      {
        id: 'pump-sub05p',
        modelCode: 'HEX SUB 0.5P',
        name: 'HEX SUB 0.5P Submersible Drainage Pump',
        nameAr: 'مضخة الغاطس HEX SUB 0.5P لتصريف المياه والبيارات',
        capacity: '120 L/min',
        idealForAr: 'تفريغ وتصريف مياه البيارات والخزانات والمسابح والأقبية السفلية',
        idealForEn: 'Submersible water discharge for basements, sump pits, and swimming pools',
      },
      {
        id: 'pump-controller',
        modelCode: 'HEX FLOW SWITCH',
        name: 'HEX Digital Pressure Controller & Flow Switch',
        nameAr: 'جهاز التحكم الرقمي ومفتاح التدفق الأوتوماتيكي HEX',
        capacity: 'Digital Auto Switch',
        idealForAr: 'تحويل أي مضخة تقليدية إلى مضخة ذكية تعمل وتتوقف تلقائياً عند فتح الصنبور',
        idealForEn: 'Converts conventional pumps into automated on-demand pressure systems',
      },
    ],
  },

  // 1.4 Water Heating Systems
  {
    slug: 'hex-instant-water-heaters',
    name: 'HEX HEATERS Smart Wi-Fi Instant Tankless Water Heaters',
    nameAr: 'سخانات المياه الفورية الذكية HEX HEATERS مع تحكم Wi-Fi',
    mainCategory: 'water-systems',
    mainCategoryNameAr: 'أنظمة المياه',
    mainCategoryNameEn: 'Water Systems',
    subcategory: 'water-heating-systems',
    subcategoryNameAr: 'أنظمة تسخين المياه الفورية',
    subcategoryNameEn: 'Instant Water Heating Systems',
    tag: 'SMART WI-FI',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1000,fit=crop/mP4pxMzgRKUGN0LO/wingman-8kw-uuuu-uossu-8-uuuu-uosso-5-5ZPpfCcxymfxIXlh.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1000,fit=crop/mP4pxMzgRKUGN0LO/wingman-8kw-uuuu-uossu-8-uuuu-uosso-5-5ZPpfCcxymfxIXlh.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=749,fit=crop/mP4pxMzgRKUGN0LO/gladiator-12kw-o-uosso-uoauo---12-uuuu-uosso-6-Wpcqzk7tL7m3LZT6.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1086,fit=crop/mP4pxMzgRKUGN0LO/untitled-MGRgpFCYbLQna6MM.jpg',
    ],
    intro: 'Continuous on-demand hot water with smart mobile app control (SmartLife via Wi-Fi), precision temperature tuning, and multi-tier electrical safety.',
    introAr: 'سخانات فورية متطورة توفر مياهاً ساخنة على مدار اليوم دون انقطاع، مع إمكانية التحكم الذكي عبر تطبيق الجوال Smartlife واقتران Wi-Fi وحماية كهربائية مدمجة.',
    description: 'No more waiting for storage tanks to warm up or running out of hot water midway through a shower. HEX HEATERS heat water instantaneously as it flows through the heating core. Featuring dual heating elements, touch LED interface, and integrated Earth Leakage Circuit Breakers (ELCB) conforming to SASO safety standards.',
    descriptionAr: 'تعتبر سخانات HEX الفورية حلاً هندسياً متقدماً يستغني عن الخزانات التقليدية الضخمة ومخاطرها. تمنحك تدفقاً مستمراً من الماء الساخن دون انتظار وبكفاءة طاقة توفر حتى 60% من فاتورة الكهرباء، مع إمكانية ضبط درجة الحرارة بدقة متناهية عبر شاشة اللمس أو عبر تطبيق الجوال SmartLife من خلال شبكة الواي فاي.',
    features: [
      'Unlimited instant hot water in under 3 seconds with zero preheating standby loss',
      'Smart Wi-Fi pairing for remote control via the SmartLife mobile application',
      'Energy-efficient demand-only power consumption saving up to 60% electricity',
      'High-grade cast aluminum heating element isolates water completely from electrical current',
      'Built-in sensitive 15mA ELCB ground fault breaker and dual automatic overheat cutoffs',
    ],
    featuresAr: [
      'مياه ساخنة فورية غير محدودة خلال 3 ثوانٍ فقط عند فتح الصنبور دون انتظار',
      'تحكم ذكي عن بُعد عبر تطبيق الهاتف المحمول SmartLife من خلال الاقتران بشبكة Wi-Fi',
      'توفير حتى 60% من استهلاك الكهرباء مقارنة بالسخانات المركزية التقليدية الكبيرة',
      'عنصر تسخين متطور من الألمنيوم المسبوك يعزل المياه تماماً عن الدوائر الكهربائية',
      'قاطع حماية أرضي حساس مدمج (ELCB 15mA) ونظام فصل تلقائي عند تجاوز الحرارة 55°م',
    ],
    verified: true,
    specs: [
      { label: 'Rated Voltage', value: '220-240V / 60Hz Single Phase', labelAr: 'الجهد الكهربائي', valueAr: '220-240 فولت / 60 هرتز معتمد' },
      { label: 'Temperature Range', value: '30°C to 55°C (1°C increments)', labelAr: 'نطاق درجات الحرارة', valueAr: 'من 30°م إلى 55°م (بدرجة حرارة رقمية دقيقة)' },
      { label: 'Safety Protection', value: 'Built-in 15mA ELCB + Overheat Thermal Cutoff', labelAr: 'أنظمة الأمان', valueAr: 'قاطع أرضي ELCB حساس مدمج + حماية الغليان الجاف' },
      { label: 'Smart Connectivity', value: 'Wi-Fi 2.4GHz / SmartLife App', labelAr: 'الاتصال الذكي', valueAr: 'واي فاي 2.4GHz متوافق مع تطبيق SmartLife' },
    ],
    models: [
      {
        id: 'wingman-8kw',
        modelCode: 'WINGMAN 8KW',
        name: 'WINGMAN 8KW Smart Instant Heater',
        nameAr: 'سخان فوري WINGMAN 8KW وينق مان 8 كيلو واط',
        capacity: '8.0 kW / Single Bathroom Multi-Point',
        idealForAr: 'مناسب للمناطق ذات الأجواء معتدلة البرودة شتاءً (كالرياض وجدة والشرقية) ولدورات المياه الفردية',
        idealForEn: 'Optimal for moderate-winter regions and single master bathrooms with multi-point outlets',
        specs: [
          { label: 'Power Rating', value: '8.0 kW (36.4A)', labelAr: 'القدرة القصوى', valueAr: '8.0 كيلو واط (36.4 أمبير)' },
          { label: 'Cable Requirement', value: '3 × 6 mm² Copper', labelAr: 'مقاس الكيبل المطلوب', valueAr: '3 × 6 ملم² سلك نحاسي مخصص' },
        ],
      },
      {
        id: 'gladiator-12kw',
        modelCode: 'GLADIATOR 12KW',
        name: 'GLADIATOR 12KW High-Performance Instant Heater',
        nameAr: 'سخان فوري GLADIATOR 12KW جلاديتور 12 كيلو واط',
        capacity: '12.0 kW / Multi-Bathroom High Demand',
        idealForAr: 'مناسب للمناطق شديدة البرودة شتاءً (كأبها وشمال المملكة) أو لتغذية حمامين وجاكوزي في وقت واحد',
        idealForEn: 'Engineered for freezing winter zones or powering dual bathrooms and Jacuzzi lines simultaneously',
        specs: [
          { label: 'Power Rating', value: '12.0 kW Turbo', labelAr: 'القدرة القصوى', valueAr: '12.0 كيلو واط تيربو فائق القوة' },
          { label: 'Cable Requirement', value: '3 × 10 mm² Copper', labelAr: 'مقاس الكيبل المطلوب', valueAr: '3 × 10 ملم² سلك نحاسي مخصص' },
        ],
      },
    ],
  },

  // ==========================================
  // 2. INDOOR VENTILATION SYSTEMS (أنظمة التهوية الداخلية)
  // ==========================================

  // 2.1 Ceiling Exhaust Fans
  {
    slug: 'hexfan-ceiling-fans',
    name: 'HEX FAN High-Efficiency Concealed Ceiling Exhaust Fans (AHS Series)',
    nameAr: 'مراوح تهوية سقف مخفية عالية الكفاءة HEX FAN (سلسلة AHS)',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'ceiling-exhaust-fans',
    subcategoryNameAr: 'مراوح تهوية السقف المخفية',
    subcategoryNameEn: 'Ceiling Exhaust Fans',
    tag: 'WHISPER QUIET',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=683,fit=crop/mP4pxMzgRKUGN0LO/oaouuuu-o-o-uu-o1uuossu---2024-05-05t103557.739-m7VKEKrnawIXXpyE.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=683,fit=crop/mP4pxMzgRKUGN0LO/oaouuuu-o-o-uu-o1uuossu---2024-05-05t103557.739-m7VKEKrnawIXXpyE.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1220,fit=crop/mP4pxMzgRKUGN0LO/120-dsc07078-ouoouo--m2WQ9oo7KBh9E5g2.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=725,fit=crop/mP4pxMzgRKUGN0LO/dsc07082-m5Kbkx35jpFjRg5o.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=750,fit=crop/mP4pxMzgRKUGN0LO/360-A3QJGBVgkph3B8ZY.jpg',
    ],
    intro: 'Concealed centrifugal ceiling exhaust fans with galvanized steel anti-rust casing, multi-speed motor, and whisper-quiet performance matching Saudi Building Code SBC 501.',
    introAr: 'مروحة سقف مخفية عالية الكفاءة وهادئة جداً بمحرك كهربائي متعدد السرعات ومروحة طرد مركزي ذات ريش معدنية مغلفة بصندوق حديد مجلفن مقاوم للصدأ.',
    description: 'With over 50 years of engineering heritage, HEX FAN delivers unmatched ventilation comfort across residential and commercial buildings. Galvanized steel casing eliminates noise and vibration, while precision-balanced forward-curved impellers generate sustained static pressure to overcome duct friction.',
    descriptionAr: 'تعد مراوح التهوية الداخلية من HEX خياراً مثالياً لتصميم أنظمة التهوية الداخلية للمنازل والمباني التجارية لمختلف الأغراض، وتأتي متوافقة مع متطلبات كود البناء السعودي SBC 501. تتميز بهيكل خارجي من الحديد المجلفن المقاوم للصدأ والتآكل، ومحرك كهربائي معزول حرارياً يمنحك هدوءاً فائقاً مع كفاءة سحب ممتدة لسنوات عديدة.',
    features: [
      'Galvanized anti-corrosion sheet steel housing eliminates mechanical vibration',
      'Centrifugal forward-curved metal impeller ensures quiet, sustained airflow',
      'Certified thermal cutoff overload fuse prevents electrical fire hazards',
      'Dual-speed selection available on larger models (AHS 242 & AHS 360)',
      '5-Year unconditional immediate replacement warranty direct from showroom',
    ],
    featuresAr: [
      'صندوق معدني متين من الحديد المجلفن المضاد للصدأ والتآكل مع عزل صوتي كامل',
      'مروحة طرد مركزي ذات ريش معدنية دقيقة ومستقيمة تؤمن خلخلة الهواء دون ضجيج',
      'حماية حرارية مدمجة ضد الالتماس الكهربائي وارتفاع درجات الحرارة الزائدة',
      'إمكانية الاختيار بين سرعتين للسحب في الموديلات الكبيرة لتناسب مختلف الاحتياجات',
      'ضمان 5 سنوات استبدال فوري شامل من تاريخ فاتورة الشراء لكافة العيوب المصنعية',
    ],
    verified: true,
    specs: [
      { label: 'Housing Material', value: 'Heavy Galvanized Steel + ABS Decorative Grille', labelAr: 'مادة الصندوق الخارجي', valueAr: 'حديد مجلفن ضد الصدأ + غطاء ديكور ABS' },
      { label: 'Voltage & Frequency', value: '220-240V / 60Hz (SASO Compliant)', labelAr: 'الجهد والتردد', valueAr: '220-240 فولت / 60 هرتز مطابق للمواصفات' },
      { label: 'Motor Type', value: 'Thermally Protected Precision Ball Bearing', labelAr: 'نوع المحرك', valueAr: 'محرك كهربائي متعدد السرعات مع رولمان بلي ياباني' },
      { label: 'Sound Level', value: '18 dB to 32 dB (Ultra Quiet)', labelAr: 'مستوى الضوضاء', valueAr: 'من 18 إلى 32 ديسيبل (مستوى الهمس فائق الهدوء)' },
    ],
    models: [
      {
        id: 'ahs90',
        modelCode: 'AHS90',
        name: 'HEX FAN AHS 90 (ABS Ultra Quiet)',
        nameAr: 'مروحة HEX موديل AHS90 (فائقة الهدوء)',
        capacity: '92 CFM (156 m³/h)',
        idealForAr: 'صغيرة للاستخدامات المحدودة، صالحة لدورة مياه بمقاس 1.5 × 2 متر',
        idealForEn: 'Compact low-noise unit tailored for small powder rooms (1.5 × 2 meters)',
        specs: [
          { label: 'Airflow Capacity', value: '92 CFM', labelAr: 'قوة السحب', valueAr: '92 CFM (قدم مكعب/دقيقة)' },
          { label: 'Duct Outlet', value: '4 Inch (100 mm)', labelAr: 'قطر مجرى الهواء', valueAr: '4 إنش (100 ملم)' },
          { label: 'Ceiling Cutout', value: '24 × 24 cm', labelAr: 'مقاس القص في الجبس', valueAr: '24 × 24 سم' },
          { label: 'Impeller Material', value: 'Engineering ABS Polymer', labelAr: 'مادة الريش', valueAr: 'مروحة طرد مركزي مصنوعة بالكامل من ABS' },
          { label: 'Power Factor', value: '0.95', labelAr: 'معامل القدرة', valueAr: '0.95' },
        ],
      },
      {
        id: 'ahs120',
        modelCode: 'AHS120',
        name: 'HEX FAN AHS 120 (Best Seller)',
        nameAr: 'مروحة HEX موديل AHS120 (الأكثر مبيعاً)',
        capacity: '120 CFM (204 m³/h)',
        idealForAr: 'الأكثر مبيعاً، خيار أمثل لدورات المياه المتوسطة والواسعة بمقاس 2 × 2.5 متر',
        idealForEn: 'Our #1 best-seller for standard bathrooms and master ensuites (2 × 2.5 meters)',
        specs: [
          { label: 'Airflow Capacity', value: '120 CFM', labelAr: 'قوة السحب', valueAr: '120 CFM' },
          { label: 'Duct Outlet', value: '4 Inch (100 mm)', labelAr: 'قطر مجرى الهواء', valueAr: '4 إنش (100 ملم)' },
          { label: 'Ceiling Cutout', value: '24 × 24 cm', labelAr: 'مقاس القص في الجبس', valueAr: '24 × 24 سم' },
          { label: 'Impeller Material', value: 'Galvanized Metal Blades', labelAr: 'مادة الريش', valueAr: 'مروحة طرد مركزي معدنية مجلفنة بالكامل' },
          { label: 'Power Factor', value: '0.99', labelAr: 'معامل القدرة', valueAr: '0.99' },
        ],
      },
      {
        id: 'ahs160',
        modelCode: 'AHS160',
        name: 'HEX FAN AHS 160 (High Volume)',
        nameAr: 'مروحة HEX موديل AHS160 (متوسطة شائعة)',
        capacity: '163 CFM (277 m³/h)',
        idealForAr: 'ملائمة لدورات المياه الكبيرة والمطابخ الصغيرة وغرف التخزين بمقاس 3 × 3.5 متر',
        idealForEn: 'High capacity for master bathrooms, small kitchens, and prep rooms (3 × 3.5 meters)',
        specs: [
          { label: 'Airflow Capacity', value: '163 CFM', labelAr: 'قوة السحب', valueAr: '163 CFM' },
          { label: 'Duct Outlet', value: '6 Inch (150 mm)', labelAr: 'قطر مجرى الهواء', valueAr: '6 إنش (150 ملم)' },
          { label: 'Ceiling Cutout', value: '27 × 27 cm', labelAr: 'مقاس القص في الجبس', valueAr: '27 × 27 سم' },
          { label: 'Power Factor', value: '0.90', labelAr: 'معامل القدرة', valueAr: '0.90' },
        ],
      },
      {
        id: 'ahs242',
        modelCode: 'AHS242',
        name: 'HEX FAN AHS 242 (Dual Speed Heavy Duty)',
        nameAr: 'مروحة HEX موديل AHS242 (كبيرة عالية القوة)',
        capacity: '242 CFM (411 m³/h)',
        idealForAr: 'الفئة الأولى من المراوح الكبيرة للمطابخ المتوسطة والمساحات الواسعة بمقاس 3 × 4 متر',
        idealForEn: 'First heavy-duty tier for medium kitchens and smoking lounges (3 × 4 meters)',
        specs: [
          { label: 'Airflow Capacity', value: '242 CFM', labelAr: 'قوة السحب', valueAr: '242 CFM' },
          { label: 'Duct Outlet', value: '6 Inch (150 mm)', labelAr: 'قطر مجرى الهواء', valueAr: '6 إنش (150 ملم)' },
          { label: 'Ceiling Cutout', value: '32 × 32 cm', labelAr: 'مقاس القص في الجبس', valueAr: '32 × 32 سم' },
          { label: 'Power Factor', value: '0.99', labelAr: 'معامل القدرة', valueAr: '0.99' },
        ],
      },
      {
        id: 'ahs360',
        modelCode: 'AHS360',
        name: 'HEX FAN AHS 360 (Maximum Airflow)',
        nameAr: 'مروحة HEX موديل AHS360 (الأعلى سعة وقوة)',
        capacity: '354 CFM (601 m³/h)',
        idealForAr: 'أعلى المراوح قوة سحب للمطابخ الكبيرة والمطاعم والمخازن الضخمة بمقاس 4 × 5 متر',
        idealForEn: 'Maximum commercial extraction for large domestic kitchens and commercial pantries (4 × 5 meters)',
        specs: [
          { label: 'Airflow Capacity', value: '354 CFM', labelAr: 'قوة السحب', valueAr: '354 CFM فائقة القوة' },
          { label: 'Duct Outlet', value: '6 Inch (150 mm)', labelAr: 'قطر مجرى الهواء', valueAr: '6 إنش (150 ملم)' },
          { label: 'Ceiling Cutout', value: '38 × 38 cm', labelAr: 'مقاس القص في الجبس', valueAr: '38 × 38 سم' },
          { label: 'Power Factor', value: '0.71', labelAr: 'معامل القدرة', valueAr: '0.71' },
        ],
      },
    ],
  },

  // 2.2 Mechanical Ventilation
  {
    slug: 'hexfan-mechanical',
    name: 'HEXFAN Wind-Driven Zero-Electricity Mechanical Rooftop Ventilator',
    nameAr: 'مراوح تهوية ميكانيكية للمداخن والأسطح HEXFAN (دوران حر بالرياح)',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'mechanical-ventilation',
    subcategoryNameAr: 'مراوح تهوية ميكانيكية',
    subcategoryNameEn: 'Mechanical Ventilation',
    tag: 'ZERO ELECTRICITY',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=911,fit=crop/mP4pxMzgRKUGN0LO/hexfan2-dWxblbp5r1Fp7KD4.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=911,fit=crop/mP4pxMzgRKUGN0LO/hexfan2-dWxblbp5r1Fp7KD4.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=404,fit=crop/mP4pxMzgRKUGN0LO/hexfan-Aq2oBBRXenUWDzXP.jpg',
    ],
    intro: 'Wind-driven 24/7 continuous air evacuation cowl operating purely on natural breeze friction without any power cost.',
    introAr: 'مزيداً من التهوية المستمرة بدون إهدار للطاقة الكهربائية، دوران حر ومرن بالاعتماد على حركة الرياح لتجديد الهواء على مدار 24 ساعة.',
    description: 'Mechanical ventilators are the ideal solution for continuous, round-the-clock ventilation of unoccupied spaces, warehouse ducts, and chimney stacks without power lines. Shifting winds drive precision-balanced stainless steel airfoils, creating a vacuum that draws out stale indoor air.',
    descriptionAr: 'تعد المراوح الميكانيكية خياراً ملائماً عند تصميم أنظمة تهوية تعمل على مدار الساعة بشكل آمن وبدون حاجة لمصدر تيار كهربائي، خصوصاً في المستودعات والمداخن والفلل. تعمل على تجديد الهواء المستمر عبر حركة الرياح الذاتية مما يسحب الهواء الراكد إلى الخارج ليحل محله هواء نقي متجدد.',
    features: [
      '100% Zero electricity cost — operates perpetually by atmospheric wind breezes',
      'Heavy-duty stainless steel aerodynamic blades resist heat, dust storms, and corrosion',
      'Dual sealed permanently lubricated frictionless bearings ensure completely silent rotation',
      'Prevents chimney downdraft and rain penetration into duct shafts',
    ],
    featuresAr: [
      'صفر استهلاك للكهرباء — تعمل على مدار 24 ساعة بالاعتماد الكامل على حركة الرياح',
      'شفرات من الستانلس ستيل عالي الجودة بتصميم فريد لتدفق الهواء الأقصى ومقاومة العواصف',
      'رولمان بلي مزدوج مغلق بتزييت دائم يضمن دوراناً حراً وسلساً وصامتاً تماماً',
      'تمنع ارتداد الأدخنة العكسي وتمنع دخول مياه الأمطار والغبار إلى داخل المداخن',
    ],
    verified: true,
    specs: [
      { label: 'Operating Power', value: '0 Watts (Mechanical Wind Powered)', labelAr: 'استهلاك الطاقة', valueAr: 'صفر واط (تعمل بالدوران الحر للرياح)' },
      { label: 'Blade Material', value: 'High-Grade Stainless Steel', labelAr: 'مادة الشفرات', valueAr: 'ستانلس ستيل عالي الجودة مقاوم للصدأ' },
      { label: 'Base Mounting', value: 'Flanged Chimney & Roof Collar Mount', labelAr: 'قاعدة التثبيت', valueAr: 'حامل تثبيت مدمج سهل التركيب على المداخن والأسطح' },
    ],
  },

  // 2.3 Kitchen Ventilation
  {
    slug: 'hex-hood-kitchen-canopies',
    name: 'HEX HOOD Smart Kitchen Ventilation & Extraction Canopies',
    nameAr: 'أنظمة تهوية ومداخن المطابخ الذكية HEX HOOD',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'kitchen-ventilation',
    subcategoryNameAr: 'أنظمة تهوية المطابخ',
    subcategoryNameEn: 'Kitchen Ventilation',
    tag: 'TURBO 1200 CFM',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=753,fit=crop/mP4pxMzgRKUGN0LO/3-WYrVrDy64KOrd8HR.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=753,fit=crop/mP4pxMzgRKUGN0LO/3-WYrVrDy64KOrd8HR.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1112,fit=crop/mP4pxMzgRKUGN0LO/4-GcS4VgerWniOkC2d.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=314,fit=crop/mP4pxMzgRKUGN0LO/image4-Iv0SYABcEmb3DO8n.jpg',
    ],
    intro: 'High-performance kitchen extraction hoods tailored for Saudi cooking styles, equipped with gesture motion control, 7-speed turbo motor, and 8-inch high-flow ducting.',
    introAr: 'تشكيلة واسعة من مراوح وشفاطات المطابخ الذكية ذات الأداء العالي ومستشعر إيماءات اليد بدون لمس، مع 7 سرعات تيربو وفلاتر معدنية قابلة للغسل ومدخنة مزدوجة.',
    description: 'Maintaining a clean, odor-free kitchen in Saudi households requires robust extraction power and refined styling. HEX HOOD systems incorporate dual-turbine centrifugal motors, intelligent gesture control for hands-free operation while cooking, washable baffle filters, and large 8-inch duct collars with 3-meter flexible pipes.',
    descriptionAr: 'تمثل حلول تهوية المطابخ من HEX خلاصة تجارب مكثفة للاستخدام الأمثل المتسق مع ثقافة ونمط الطهي في المملكة. تتميز بمحركات توربينية ذات قوة سحب هائلة، شاشة لمس وتحكم بإيماءات اليد عن بعد، فلاتر معدنية وفلاتر كربون لحجز الشحوم، ومدخنة مزدوجة قابلة للضبط حسب ارتفاع السقف لضمان منزل خالٍ تماماً من روائح وزيوت الطبخ.',
    features: [
      'Touchless infrared hand-gesture wave recognition to adjust speeds without touching while cooking',
      'High-velocity 7-speed motor including intense Turbo Extraction mode',
      'Washable multi-layer metal baffle filters plus internal active carbon filter media',
      'Durable galvanized steel and fingerprint-resistant tempered easy-clean glass',
      'High-capacity 8-inch duct outlet supplied with a 3-meter heavy-duty flexible pipe',
    ],
    featuresAr: [
      'تحكم ذكي بالإيماءات (إشارات اليد عن بعد) لتشغيل وضبط السرعات دون لمس الشاشة أثناء الطهي',
      'محرك عالي القوة بـ 7 سرعات من ضمنها سرعة التيربو القصوى للطهي الثقيل والقلي',
      'فلاتر معدنية سهلة التنظيف وحاجبة للدهون بالإضافة إلى فلتر كربون لتنقية الروائح',
      'هيكل متين من الستيل المجلفن وزجاج مقسى فاخر سهل المسح والتنظيف',
      'مخرج هواء كبير 8 إنش مزود بجرجور مرن بطول 3 أمتار لضمان تدفق انسيابي مضاعف',
    ],
    verified: true,
    specs: [
      { label: 'Extraction Capacity', value: 'Up to 1,200 CFM Turbo', labelAr: 'سعة السحب القصوى', valueAr: 'حتى 1,200 CFM تيربو' },
      { label: 'Speeds', value: '7 Digital Speeds + Turbo Mode', labelAr: 'السرعات', valueAr: '7 سرعات رقمية متدرجة مع خاصية التوربو' },
      { label: 'Control Panel', value: 'Digital Touch LED + Hand Gesture Sensor', labelAr: 'لوحة التحكم', valueAr: 'شاشة لمس رقمية + حساس استشعار حركة اليد' },
      { label: 'Lighting', value: 'Energy-Saving Ultra-Bright LED Bars', labelAr: 'الإضاءة المدمجة', valueAr: 'شريط إضاءة LED مركز موفر للطاقة' },
      { label: 'Chimney', value: 'Adjustable Dual Chimney Section', labelAr: 'المدخنة', valueAr: 'مدخنة مزدوجة قابلة للتعديل حسب ارتفاع السقف' },
    ],
    models: [
      {
        id: 'kh9035l',
        modelCode: 'KH9035L',
        name: 'HEX HOOD KH9035L Gesture Glass Edition',
        nameAr: 'شفاط مطبخ ذكي HEX HOOD موديل KH9035L',
        capacity: '1,200 CFM Turbo',
        idealForAr: 'الخيار الرائد الأكثر طلباً للمطابخ الحديثة مع واجهة زجاجية سوداء ومستشعر إيماءات',
        idealForEn: 'Our flagship gesture-control range hood with dark tempered glass and maximum airflow',
      },
      {
        id: 'kh9074t',
        modelCode: 'KH9074T',
        name: 'HEX HOOD KH9074T T-Shape Stainless Canter',
        nameAr: 'شفاط مطبخ HEX HOOD موديل KH9074T بتصميم حرف T',
        capacity: '1,000 CFM',
        idealForAr: 'تصميم حرف T مستقيم من الستانلس ستيل المصقول مع فلاتر بافل تجارية',
        idealForEn: 'Sleek geometric T-shape architecture in brushed surgical steel with commercial baffles',
      },
      {
        id: 'kh9047t',
        modelCode: 'KH9047T',
        name: 'HEX HOOD KH9047T Modern Pyramid Canopy',
        nameAr: 'شفاط مطبخ هرمي HEX HOOD موديل KH9047T',
        capacity: '950 CFM',
        idealForAr: 'تصميم هرمي كلاسيكي للمطابخ الواسعة مع عزل صوتي متقدم',
        idealForEn: 'Classic pyramid extraction canopy for high-volume cooking with acoustic damping',
      },
      {
        id: 'kh9074tm',
        modelCode: 'KH9074TM',
        name: 'HEX HOOD KH9074TM Dual Chimney Adjustable Series',
        nameAr: 'شفاط مطبخ HEX HOOD موديل KH9074TM بمدخنة مزدوجة',
        capacity: '1,100 CFM',
        idealForAr: 'مزود بمدخنة مزدوجة قابلة للرفع والضبط بدقة لتناسب الأسقف المرتفعة والفلل',
        idealForEn: 'Extended telescopic double chimney designed for high-ceiling villa architecture',
      },
    ],
  },

  // 2.4 Roof Ventilation
  {
    slug: 'hex-raptor-1300',
    name: 'HEX RAPTOR 1300 Centrifugal Heavy-Duty Roof Cowl Fan',
    nameAr: 'مروحة الأسطح الطاردة المركزية HEX RAPTOR 1300 للمطابخ والمطاعم',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'roof-ventilation',
    subcategoryNameAr: 'مراوح السطح المتخصصة',
    subcategoryNameEn: 'Specialized Roof Ventilation',
    tag: 'ROOF CENTRIFUGAL',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1024,fit=crop/mP4pxMzgRKUGN0LO/b4d1a272-1b45-411c-96df-f2d3c5ab7d45.jpg-A1aPO3L0oQc1a7k0.png',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1024,fit=crop/mP4pxMzgRKUGN0LO/b4d1a272-1b45-411c-96df-f2d3c5ab7d45.jpg-A1aPO3L0oQc1a7k0.png',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=750,fit=crop/mP4pxMzgRKUGN0LO/9232d6c8-f910-41e1-b95c-ed1e1749a7a0-1000x1000-yogjpvk0vmodbzhpkxzexlxfotmette3fj4dbh61-Awv9Xg1X4xterjqV.webp',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=366,fit=crop/mP4pxMzgRKUGN0LO/31a3f5ff-4dfd-44f2-afd2-3ad8301d9c56.jpg-d951Xjov5pug5Kqg.png',
    ],
    intro: 'High-capacity centrifugal roof exhaust cowl fan crafted from aerodynamic spun aluminum, engineered for commercial kitchens and high-static grease ducts.',
    introAr: 'مروحة أسطح طاردة مركزية ذات سعة عالية صممت خصيصاً للمطابخ والمطاعم للتغلب على انبعاثات الدخان والزيوت والحرارة العالية لساعات طويلة.',
    features: [
      '1,350 CFM continuous extraction capacity against high static duct resistance',
      'Heavy spun aluminum aerodynamic weather hood resistant to harsh desert sun and sandstorms',
      'Isolated motor compartment out of the direct contaminated grease airstream',
      'Quick-release access latches for streamlined maintenance and duct inspection',
    ],
    featuresAr: [
      'سعة سحب مستمرة تصل إلى 1,350 CFM تتغلب على مقاومة قنوات التهوية الطويلة',
      'غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للعوامل الجوية وحرارة الشمس القاسية',
      'حجرة محرك معزولة عن مجرى الهواء الملوث بالأبخرة والدهون لإطالة عمر المروحة',
      'مفصلات سريعة الفك لتسهيل أعمال الصيانة والتنظيف الدوري لمجاري الهواء',
    ],
    verified: true,
    specs: [
      { label: 'Airflow Capacity', value: '1,350 CFM (2,295 m³/h)', labelAr: 'سعة تدفق الهواء', valueAr: '1,350 CFM (2,295 م³/ساعة)' },
      { label: 'Cowl Material', value: 'Corrosion-Resistant Heavy Spun Aluminum', labelAr: 'مادة الغطاء الخارجي', valueAr: 'ألومنيوم مسحوب عالي المتانة مقاوم للصدأ' },
      { label: 'Mounting', value: 'Curb / Roof Upstand Mount', labelAr: 'طريقة التثبيت', valueAr: 'تثبيت على قاعدة السطح أو فتحات المداخن' },
    ],
  },
  {
    slug: 'hex-tornado-1300',
    name: 'HEX TORNADO 1300 Vertical Discharge Rooftop Exhaust Fan',
    nameAr: 'مروحة السطح عالية الكثافة مع طرد رأسي HEX TORNADO 1300',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'roof-ventilation',
    subcategoryNameAr: 'مراوح السطح المتخصصة',
    subcategoryNameEn: 'Specialized Roof Ventilation',
    tag: 'VERTICAL DISCHARGE',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=749,fit=crop/mP4pxMzgRKUGN0LO/ouuo--o-c-uossoao3osso-o-oaosso--uo-r-1446-11-27-uu-19.53.39_a0e363f5-A3Q2ely38rUVaOMY.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=749,fit=crop/mP4pxMzgRKUGN0LO/ouuo--o-c-uossoao3osso-o-oaosso--uo-r-1446-11-27-uu-19.53.39_a0e363f5-A3Q2ely38rUVaOMY.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1000,fit=crop/mP4pxMzgRKUGN0LO/ouuo--o-c-uossoao3osso-o-oaosso--uo-r-1446-12-08-uu-19.48.23_a25dcfe4-mnlJ0PMjpDC9BxXe.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1454,fit=crop/mP4pxMzgRKUGN0LO/ouuo--o-c-uossoao3osso-o-oaosso--uo-r-1446-11-27-uu-19.53.39_a0e363f5-A3Q2ely38rUVaOMY.jpg',
    ],
    intro: 'High-velocity vertical discharge rooftop exhaust ventilator ejecting smoke, grease, and high-heat air upward away from building roof surfaces.',
    introAr: 'مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة والشحوم عن أسطح المباني والمطابخ المركزية والمطاعم للحفاظ على نظافة السطح.',
    features: [
      'High-velocity vertical discharge prevents roof discoloration and grease pooling',
      'Internal drainage grease collector channel protects building roofing membranes',
      'Heavy-duty backward-curved non-overloading aluminum centrifugal wheel',
      'Operates continuously under intensive commercial kitchen loads',
    ],
    featuresAr: [
      'طرد رأسي عالي السرعة يقذف الأبخرة والحرارة للأعلى ويبعدها عن سطح المبنى تماماً',
      'مجرى تصريف شحوم مدمج يمنع تجمع الزيوت على عوازل وأسطح المنشآت',
      'مروحة طرد مركزي ذات ريش منحنية للخلف غير قابلة لزيادة الحمل الكهربائي',
      'قدرة تشغيل متواصلة تحت أقصى درجات حرارة الصيف وكثافة العمل في المطاعم',
    ],
    verified: true,
    specs: [
      { label: 'Airflow Capacity', value: '1,300+ CFM Vertical Jet', labelAr: 'سعة السحب الرأسي', valueAr: 'أكثر من 1,300 CFM طرد رأسي نفاث' },
      { label: 'Discharge Type', value: 'Vertical High-Velocity Exhaust', labelAr: 'نوع التفريغ', valueAr: 'طرد رأسي علوي مباشر' },
    ],
  },

  // 2.5 Ventilation Accessories
  {
    slug: 'hexpipe-flexible-ducts',
    name: 'HEX PIPE 3-Layer Heavy-Duty Flexible Ventilation Ducts',
    nameAr: 'لي مرن ثلاثي الطبقات عالي المتانة لقنوات التهوية HEX PIPE',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'ventilation-accessories',
    subcategoryNameAr: 'ملحقات قنوات التهوية',
    subcategoryNameEn: 'Ventilation Accessories',
    tag: '3-LAYER COMPOSITE',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=945,fit=crop/mP4pxMzgRKUGN0LO/image323-mjE9vGBeMGS5VaBy.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=945,fit=crop/mP4pxMzgRKUGN0LO/image323-mjE9vGBeMGS5VaBy.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=704,fit=crop/mP4pxMzgRKUGN0LO/picture1-YBg4rbnwGqcgZ2q0.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=619,fit=crop/mP4pxMzgRKUGN0LO/untitled666-AMqnRpP7nguj4lBW.jpg',
    ],
    intro: '3-layer composite flexible ventilation ducting (2 external plastic layers + interior aluminum foil + 1mm spring wire) resisting tears and pressure collapse.',
    introAr: 'لي مرن عالي المتانة لتصميم وتنفيذ قنوات التهوية الداخلية، يتألف من ثلاث طبقات (طبقتين خارجية بلاستيك وبطانة ألمنيوم مع سلك معدني 1 ملم) لمنع التهتك والتمزق.',
    features: [
      '3-layer reinforced composition: two outer polymer layers + inner aluminum lining',
      '1.0 mm high-tensile carbon spring steel wire keeps duct round and open under suction',
      'Tear-resistant and puncture-proof during ceiling installation and pulling',
      'Fire-retardant materials preventing flame spread along ventilation shafts',
    ],
    featuresAr: [
      'تركيب ثلاثي الطبقات: طبقتان خارجيتان من البلاستيك المتين وبطانة داخلية من الألمنيوم',
      'مدعم بسلك معدني زنبركي سماكة 1.0 ملم يمنع انطباق اللي عند قوة السحب الشديدة',
      'مقاوم للتهتك والتمزق أثناء عمليات التمديد والتثبيت فوق الأسقف الجبسية',
      'خامات مقاومة لانتشار اللهب ومطابقة لاشتراطات السلامة المعمارية',
    ],
    verified: true,
    specs: [
      { label: 'Duct Diameters', value: '4 Inch (100mm), 6 Inch (150mm), 8 Inch (200mm)', labelAr: 'الأقطار المتوفرة', valueAr: '4 إنش (100 ملم) ، 6 إنش (150 ملم) ، 8 إنش (200 ملم)' },
      { label: 'Standard Length', value: '10 Meters per carton', labelAr: 'طول اللفة', valueAr: '10 أمتار مرنة بالكامل' },
      { label: 'Wire Reinforcement', value: '1.0 mm High-Tensile Spring Wire', labelAr: 'سلك التدعيم', valueAr: 'سلك زنبركي 1.0 ملم عالي المتانة' },
    ],
  },
  {
    slug: 'hexcap-vent-covers',
    name: 'HEXCAP Stainless Steel Dome Exterior Vent Outlet Covers',
    nameAr: 'غالق منافذ التهوية الخارجية ستانلس ستيل بتصميم قبة HEXCAP',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'ventilation-accessories',
    subcategoryNameAr: 'ملحقات قنوات التهوية',
    subcategoryNameEn: 'Ventilation Accessories',
    tag: '304 DOME HOOD',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=651,fit=crop/mP4pxMzgRKUGN0LO/2qqx4rvzpolhttcchc0qytydljixhm7lcozcbe9r-YX4baOG1q2C0n5ON.webp',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=651,fit=crop/mP4pxMzgRKUGN0LO/2qqx4rvzpolhttcchc0qytydljixhm7lcozcbe9r-YX4baOG1q2C0n5ON.webp',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=436,fit=crop/mP4pxMzgRKUGN0LO/hexcap-YX4baO8Q4pHknMJn.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=263,fit=crop/mP4pxMzgRKUGN0LO/img_7482-m5Kv1p3oJohjQE1B.jpeg',
    ],
    intro: 'Exterior dome exhaust cap in 304 stainless steel providing 3 levels of protection against windblown rain, dust, birds, and insects.',
    introAr: 'غطاء معدني من الستانلس ستيل بتصميم قبة لحماية منافذ التهوية الخارجية للمبنى من دخول مياه الأمطار والغبار والطيور والحشرات.',
    features: [
      'Stainless steel 304 corrosion-resistant hemispherical aerodynamic dome hood',
      'Internal stainless steel fine mesh screen prevents birds, bats, and pests from nesting',
      'Downward directional louvers deflect driving desert rain and sandstorms',
      'Includes rubber sealing gasket and spring retaining clips for effortless wall insertion',
    ],
    featuresAr: [
      'هيكل قبة نصف كروي انسيابي من الستانلس ستيل 304 المقاوم لصدأ وتغيرات الطقس',
      'شبك حماية داخلي دقيق من الستانلس ستيل يمنع تعشيش الطيور ودخول الحشرات والزواحف',
      'شفرات توجيه سفلية تمنع ارتداد مياه الأمطار والرياح المحملة بالأتربة إلى الداخل',
      'حواف تثبيت زنبركية مدمجة مع إطار مطاطي لسهولة التركيب والإحكام داخل الجدار',
    ],
    verified: true,
    specs: [
      { label: 'Available Diameters', value: '4 Inch (100mm), 6 Inch (150mm), 8 Inch (200mm)', labelAr: 'المقاسات المتوفرة', valueAr: '4 إنش (100 ملم) ، 6 إنش (150 ملم) ، 8 إنش (200 ملم)' },
      { label: 'Material', value: 'AISI 304 Stainless Steel Polished', labelAr: 'مادة التصنيع', valueAr: 'ستانلس ستيل 304 مصقول ومقاوم للتآكل' },
    ],
  },
  {
    slug: 'hex-reducer-duct-adapters',
    name: 'HEX REDUCER Precision Duct Reducers & Adapters',
    nameAr: 'محولات ومخفضات مقاسات قنوات التهوية HEX REDUCER',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'ventilation-accessories',
    subcategoryNameAr: 'ملحقات قنوات التهوية',
    subcategoryNameEn: 'Ventilation Accessories',
    tag: 'DUCT ADAPTER',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=415,fit=crop/mP4pxMzgRKUGN0LO/hexcap-YX4baO8Q4pHknMJn.jpg',
    intro: 'Engineered galvanized adapters for smooth aerodynamic step-down transitions between varying duct dimensions without static loss.',
    introAr: 'محولات هندسية دقيقة للتحويل بين مقاسات قنوات التهوية المختلفة لضمان انسيابية تدفق الهواء واستقرار الضغط الاستاتيكي.',
    features: [
      'Gradual conical taper maintains airflow speed without acoustic turbulence',
      'Available in 6-to-4 inch (150-to-100mm) and 8-to-6 inch (200-to-150mm) conversions',
      'Compatible with HEX FAN, HEX HOOD, and all standard flexible duct connections',
    ],
    featuresAr: [
      'تصميم مخروطي انسيابي يحافظ على سرعة تدفق الهواء دون إحداث ضجيج أو دوامات هوائية',
      'يتوفر بمقاسات تحويل متعددة من 6 إلى 4 إنش ومن 8 إلى 6 إنش',
      'متوافق تماماً مع مراوح HEX ومداخن HEX HOOD والليات المرنة القياسية',
    ],
    verified: true,
    specs: [
      { label: 'Standard Sizes', value: '6 to 4 Inch / 8 to 6 Inch', labelAr: 'المقاسات القياسية', valueAr: 'من 6 إلى 4 إنش / من 8 إلى 6 إنش' },
      { label: 'Material', value: 'Galvanized Sheet Steel / Engineered ABS', labelAr: 'الخامة', valueAr: 'حديد مجلفن مضاد للصدأ أو بوليمر ABS هندسي' },
    ],
  },
  {
    slug: 'hexfancover-decorative-grilles',
    name: 'HEX FAN COVER Architectural Replaceable ABS Decorative Grilles',
    nameAr: 'أغطية مراوح داخلية ديكورية قابلة للاستبدال HEX FAN COVER',
    mainCategory: 'indoor-ventilation',
    mainCategoryNameAr: 'أنظمة التهوية الداخلية',
    mainCategoryNameEn: 'Indoor Ventilation Systems',
    subcategory: 'ventilation-accessories',
    subcategoryNameAr: 'ملحقات قنوات التهوية',
    subcategoryNameEn: 'Ventilation Accessories',
    tag: 'CUSTOM COVERS',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=911,fit=crop/mP4pxMzgRKUGN0LO/untitled123356-ALpoDV4MZ2fgVEon.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=911,fit=crop/mP4pxMzgRKUGN0LO/untitled123356-ALpoDV4MZ2fgVEon.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1359,fit=crop/mP4pxMzgRKUGN0LO/221212121-m2WQMg3RjQcKL6la.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=725,fit=crop/mP4pxMzgRKUGN0LO/221212121-m2WQMg3RjQcKL6la.jpg',
    ],
    intro: 'Quick-snap architectural decorative fan grilles made of premium virgin ABS polymer, resisting yellowing and matching contemporary room palettes.',
    introAr: 'أغطية مراوح ديكورية قابلة للاستبدال بكل سهولة ومصنعة من مادة ABS المقاومة للاصفرار والحرارة، تمنحك مزيداً من التخصيص للمظهر العام بتشكيلة واسعة من المقاسات والألوان.',
    description: 'Avoid discolored, broken, or mismatched fan grilles. HEX FAN COVERS allow homeowners and interior designers to swap grilles effortlessly without tools or technical assistance. Produced from pure ABS polymer ensuring maximum rigidity and thermal resilience while retaining high aesthetic finish.',
    descriptionAr: 'علاوة على ما يعانيه معظم العملاء من مشكلات تلف أغطية المراوح التقليدية أو اصفرار لونها بمرور الوقت، فإن المظهر العام يتطلب الانسجام مع عناصر الديكور الداخلي. توفر أغطية HEX تشكيلة راقية من المقاسات والألوان من مادة ABS لتؤمن أقصى صلابة ومقاومة لدرجات الحرارة، مع إمكانية استبدالها بنفسك بكل يسر وسهولة.',
    features: [
      'Snap-on toolless DIY installation and easy removal for routine filter cleaning',
      'Manufactured from virgin ABS polymer to permanently resist UV yellowing and heat warping',
      'Available across 3 curated collections: Black Edition, Black Classic, and Modern White',
      'Available in 4 precise ceiling dimensions: 29×29cm, 33×33cm, 39×39cm, and 45×45cm',
    ],
    featuresAr: [
      'تركيب واستبدال ذاتي وسريع دون الحاجة لمعدات أو فني مختص، وسهولة تامة في الفك للغسيل الدوري',
      'مصنعة من مادة ABS عالية الجودة لتؤمن أقصى صلابة ومقاومة لدرجات الحرارة وتمنع الاصفرار',
      'متوفرة بثلاث مجموعات فخمة: الإصدار الأسود الفاخر (Black Edition)، الأسود الكلاسيكي، والأبيض العصري',
      'تغطي كافة مقاسات المراوح الأكثر شيوعاً: 29×29 سم ، 33×33 سم ، 39×39 سم ، 45×45 سم',
    ],
    verified: true,
    specs: [
      { label: 'Material', value: 'Virgin Architectural ABS Polymer', labelAr: 'مادة التصنيع', valueAr: 'مادة ABS فائقة الصلابة ومقاومة للاصفرار' },
      { label: 'Collections', value: 'Black Edition, Black Classic, Modern White', labelAr: 'التشكيلات المتاحة', valueAr: 'الإصدار الأسود اللامع، الأسود الكلاسيكي، الأبيض العصري' },
      { label: 'Compatibility', value: 'Matches all HEX FAN models and standard ceiling cutouts', labelAr: 'التوافقية', valueAr: 'متوافقة مع جميع مراوح HEX ومقاسات فتحات الجبس القياسية' },
    ],
    models: [
      {
        id: 'ahs29gb',
        modelCode: 'AHS29GB',
        name: 'Black Edition AHS29GB (29×29 cm)',
        nameAr: 'الإصدار الأسود الفاخر AHS29GB (مقاس 29×29 سم)',
        capacity: 'Fits AHS 90 & AHS 120',
        idealForAr: 'الأسقف الجبسية الحديثة ذات التصاميم الداكنة ومراوح AHS 90 و AHS 120',
        idealForEn: 'Contemporary dark ceilings matching AHS 90 & AHS 120 cutouts',
      },
      {
        id: 'ahs33gb',
        modelCode: 'AHS33GB',
        name: 'Black Edition AHS33GB (33×33 cm)',
        nameAr: 'الإصدار الأسود الفاخر AHS33GB (مقاس 33×33 سم)',
        capacity: 'Fits AHS 160 & AHS 242',
        idealForAr: 'المساحات المتوسطة والكبيرة ومراوح AHS 160 و AHS 242',
        idealForEn: 'Medium and large bathrooms matching AHS 160 & AHS 242 models',
      },
      {
        id: 'ahs29b',
        modelCode: 'AHS29B',
        name: 'Black Classic AHS29B (29×29 cm)',
        nameAr: 'الأسود الكلاسيكي AHS29B (مقاس 29×29 سم)',
        capacity: 'Fits AHS 90 & AHS 120',
        idealForAr: 'أسود كلاسيكي مطفي للمنازل والمكاتب',
        idealForEn: 'Classic matte black styling for modern residential architecture',
      },
      {
        id: 'ahs33b',
        modelCode: 'AHS33B',
        name: 'Black Classic AHS33B (33×33 cm)',
        nameAr: 'الأسود الكلاسيكي AHS33B (مقاس 33×33 سم)',
        capacity: 'Fits AHS 160',
        idealForAr: 'مقاس 33×33 سم أسود كلاسيكي متناسق',
        idealForEn: 'Standard 33×33cm black profile matching AHS 160 cutouts',
      },
      {
        id: 'ahs39b',
        modelCode: 'AHS39B',
        name: 'Black Classic AHS39B (39×39 cm)',
        nameAr: 'الأسود الكلاسيكي AHS39B (مقاس 39×39 سم)',
        capacity: 'Fits AHS 242',
        idealForAr: 'مقاس 39×39 سم للمطابخ والمساحات الواسعة ومراوح AHS 242',
        idealForEn: 'Wide coverage black grille tailored for AHS 242',
      },
      {
        id: 'ahs45b',
        modelCode: 'AHS45B',
        name: 'Black Classic AHS45B (45×45 cm)',
        nameAr: 'الأسود الكلاسيكي AHS45B (مقاس 45×45 سم)',
        capacity: 'Fits AHS 360',
        idealForAr: 'أكبر المقاسات لمراوح AHS 360 والمطابخ الكبيرة',
        idealForEn: 'Largest ceiling grille designed specifically for AHS 360 exhaust units',
      },
      {
        id: 'ahs29gw',
        modelCode: 'AHS29GW',
        name: 'Modern White AHS29GW (29×29 cm)',
        nameAr: 'الأبيض العصري اللامع AHS29GW (مقاس 29×29 سم)',
        capacity: 'Fits AHS 90 & AHS 120',
        idealForAr: 'أبيض ناصع عصري يمتزج بانسيابية مع الأسقف الجبسية البيضاء الناصعة',
        idealForEn: 'Pristine modern white blending seamlessly into light false gypsum ceilings',
      },
      {
        id: 'ahs33gw',
        modelCode: 'AHS33GW',
        name: 'Modern White AHS33GW (33×33 cm)',
        nameAr: 'الأبيض العصري اللامع AHS33GW (مقاس 33×33 سم)',
        capacity: 'Fits AHS 160',
        idealForAr: 'أبيض عصري مقاس 33×33 سم لمراوح AHS 160 ودورات المياه الواسعة',
        idealForEn: '33×33cm bright white grille for AHS 160 large bathrooms',
      },
    ],
  },

  // ==========================================
  // 3. SPECIALIZED FINISHING MATERIALS (مواد التشطيبات المتخصصة)
  // ==========================================

  // 3.1 Tile Adhesives
  {
    slug: 'hexflex-2004',
    name: 'HEXFLEX 2004 Polymer-Modified Flexible Tile & Stone Adhesive',
    nameAr: 'غراء بلاط بتقنية أسترالية عالي الالتصاق HEXFLEX 2004',
    mainCategory: 'specialized-finishing-materials',
    mainCategoryNameAr: 'مواد التشطيبات المتخصصة',
    mainCategoryNameEn: 'Specialized Finishing Materials',
    subcategory: 'tile-adhesives',
    subcategoryNameAr: 'غراء البلاط والبورسلين',
    subcategoryNameEn: 'Tile Adhesives',
    tag: 'AUSTRALIAN TECH',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1503,fit=crop/mP4pxMzgRKUGN0LO/unnamed-5-YrDN2MBvZWU0EaP1.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1503,fit=crop/mP4pxMzgRKUGN0LO/unnamed-5-YrDN2MBvZWU0EaP1.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1026,fit=crop/mP4pxMzgRKUGN0LO/unnamed-5-YrDN2MBvZWU0EaP1.jpg',
    ],
    intro: 'Australian-technology high-performance polymer-modified adhesive engineered for ceramics, large porcelain slabs, marble, and natural stone under extreme Gulf heat.',
    introAr: 'غراء بلاط بتقنية أسترالية عالي الالتصاق ومعالج بالبوليمرات لكافة استخدامات البلاط (سيراميك - بورسلين - رخام - حجر طبيعي وصناعي) مصمم لتحمل أقصى العوامل الجوية.',
    description: 'HEXFLEX 2004 is formulated with high-tensile redispersible polymers to provide flexible, slip-resistant bonding. Perfect for indoor and outdoor floors and facades, pools, and high-temperature environments across Saudi Arabia without hollow spots or cracking.',
    descriptionAr: 'هيكس فليكس 2004 غراء بلاط عالي الأداء معالج بالبوليمرات بتقنية أسترالية متطورة. مثالي للاستخدامات الداخلية والخارجية لتركيب الأرضيات والجدران والمسابح، يمنع تطبيل البلاط ويتحمل التمدد الحراري والاهتزازات في كافة مناطق المملكة.',
    features: [
      'Engineered with advanced Australian polymer additives for extraordinary shear bond strength',
      'C2TE-rated high-flexibility adhesive resisting extreme Saudi climate expansions',
      'Ideal for heavy interior & exterior porcelain, marble slabs, and swimming pools',
      'Zero vertical slip allowing smooth top-down wall tiling with extended open time',
    ],
    featuresAr: [
      'مصنع بأحدث التقنيات الأسترالية معزز بالبوليمرات لمنح أعلى قوة تماسك والتصاق مع الخرسانة',
      'تصنيف C2TE عالي المرونة يتحمل التمدد والانكماش الحراري وظروف المناخ الصحراوي القاسي',
      'مثالي للاستخدامات الداخلية والخارجية: الأرضيات، الجدران، الواجهات الحجرية، والمسابح',
      'مقاومة ممتازة للانزلاق العمودي مع وقت تشغيل مفتوح يتيح ضبط واستقامة البلاط بدقة',
    ],
    verified: true,
    specs: [
      { label: 'Classification', value: 'C2TE / High-Performance Polymer Modified', labelAr: 'التصنيف القياسي', valueAr: 'C2TE مطابق لكود البناء والمواصفات العالمية' },
      { label: 'Packaging', value: '20 kg Multi-Wall Bag', labelAr: 'التعبئة', valueAr: 'كيس ورقي متين سعة 20 كجم' },
      { label: 'Applicable Substrates', value: 'Concrete, Render, Screed, Waterproofing, Existing Tiles', labelAr: 'الأسطح المتوافقة', valueAr: 'الخرسانة، اللياسة، الأسطح العازلة، والمسابح' },
      { label: 'Coverage', value: 'Approx. 4-6 m² per 20kg bag (6mm notched trowel)', labelAr: 'معدل التغطية', valueAr: 'من 4 إلى 6 م² لكل كيس 20 كجم' },
    ],
    models: [
      {
        id: 'flex-20kg',
        modelCode: 'HEXFLEX 2004 (20kg)',
        name: 'HEXFLEX 2004 Polymer Tile Adhesive 20kg',
        nameAr: 'كيس غراء بلاط HEXFLEX 2004 سعة 20 كجم',
        capacity: '20 kg Bag',
        idealForAr: 'الاستخدام القياسي لتركيب البورسلين والرخام الداخلي والخارجي في الفلل والمشاريع',
        idealForEn: 'Standard heavy packaging for interior and exterior porcelain and marble projects',
      },
    ],
  },

  // 3.2 Construction Bonding Agents
  {
    slug: 'hexbond2-chemical-agent',
    name: 'HEXBOND2 High-Concentration Polyvinyl Construction Bonding Agent',
    nameAr: 'كيميكال ومادة ربط اللياسة عالية التركيز HEXBOND2',
    mainCategory: 'specialized-finishing-materials',
    mainCategoryNameAr: 'مواد التشطيبات المتخصصة',
    mainCategoryNameEn: 'Specialized Finishing Materials',
    subcategory: 'construction-bonding-agents',
    subcategoryNameAr: 'كيميكال ومواد الربط الإنشائي',
    subcategoryNameEn: 'Construction Bonding Agents',
    tag: 'SAUDI MADE',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1406,fit=crop/mP4pxMzgRKUGN0LO/hex-bond-m5Kby5wqjVI020Q8.jpg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1406,fit=crop/mP4pxMzgRKUGN0LO/hex-bond-m5Kby5wqjVI020Q8.jpg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=749,fit=crop/mP4pxMzgRKUGN0LO/hex-bond-m5Kby5wqjVI020Q8.jpg',
    ],
    intro: 'High-concentration polyvinyl bonding chemical formulated for plastering, spatterdash key coats, and concrete bonding to prevent hollow detachment.',
    introAr: 'سائل مستخلص عالي التركيز من البوليفينيل مصنع خصيصاً لاستخدامات اللصق العامة في البناء، سواء على الأسطح الخرسانية أو المليسة وأعمال الطرطشة.',
    description: 'HEXBOND2 is an indispensable building chemical for Saudi contractors and plasterers. Its dense, high-tack polyvinyl formula forms an unbreakable mechanical bond between smooth concrete columns, ceilings, and cement plaster layers, permanently preventing plaster delamination and hollow sounds.',
    descriptionAr: 'كيميكال لياسة HEXBOND2 سائل مستخلص عالي التركيز وكثيف القوام وشديد الالتصاق مصنع بفخر في المملكة العربية السعودية. يعزز من التصاق مونة اللياسة ويمنع انفصالها عن الجدران والأسقف الخرسانية عند استخدامه كمادة أساسية في أعمال الطرطشة المسمارية ما قبل اللياسة.',
    features: [
      'High active polyvinyl solids concentration ensuring tenacious mechanical adhesion',
      'Eliminates hollow drumming and plaster delamination on smooth precast and cast-in-situ concrete',
      'Reduces cement mortar shrinkage cracking and accelerates compressive tensile strength',
      'Proudly formulated and manufactured in Saudi Arabia according to local building practices',
    ],
    featuresAr: [
      'عالي التركيز - كثيف القوام - شديد الالتصاق يمنح رابطة جزيئية فائقة القوة',
      'يمنع ظاهرة تطبيل اللياسة وانفصالها عن الأعمدة والأسقف الخرسانية الناعمة تماماً',
      'يقلل من شروخ الانكماش والتصدعات في مونة الأسمنت ويزيد من مقاومة الضغط والشد',
      'صناعة سعودية رائدة مصممة خصيصاً لتناسب طبيعة المواد الإنشائية والأجواء بالمملكة',
    ],
    verified: true,
    downloadableResources: [
      {
        id: 'datasheet',
        title: 'HEXBOND-2 Chemical Bonding Agent Datasheet & Mix Ratios',
        titleAr: 'كتالوج مواصفات وسيط الربط الكيميائي HEXBOND-2 ونسب الخلط',
        fileUrl: '/downloads/hex-technical-datasheet.pdf',
        fileType: 'PDF',
        fileSize: '2.1 MB',
        category: 'datasheet',
        badge: 'ASTM C1059',
        badgeAr: 'مطابق للمواصفات القياسية ASTM',
      },
      {
        id: 'certificate',
        title: 'SASO Construction Chemicals Quality Certificate',
        titleAr: 'شهادة جودة الكيماويات الإنشائية المعتمدة SASO',
        fileUrl: '/downloads/hex-saso-sbc-certificate.pdf',
        fileType: 'PDF',
        fileSize: '1.0 MB',
        category: 'certificate',
        badge: 'SASO Certified',
        badgeAr: 'معتمد رسمياً',
      },
    ],
    specs: [
      { label: 'Base Polymer', value: 'High-Purity Polyvinyl Acetate Emulsion', labelAr: 'المادة الأساسية', valueAr: 'مستحلب بوليفينيل أسيتات عالي النقاوة والتركيز' },
      { label: 'Appearance', value: 'Thick Milky White Liquid', labelAr: 'المظهر والقوام', valueAr: 'سائل أبيض حليبي كثيف القوام' },
      { label: 'Application', value: 'Spatterdash Slurry, Concrete Repair, Plaster Key Coats', labelAr: 'مجالات الاستخدام', valueAr: 'مونة الطرطشة المسمارية، اللياسة، وترميم الخرسانة' },
      { label: 'Packaging Available', value: '4 Liters / 20 Liters Heavy Pail', labelAr: 'العبوات المتوفرة', valueAr: 'عبوة 4 لتر و برميل صناعي سعة 20 لتر' },
    ],
    models: [
      {
        id: 'hexbond-4l',
        modelCode: 'HEXBOND2-4L',
        name: 'HEXBOND2 4-Liter Bottle',
        nameAr: 'كيميكال لياسة HEXBOND2 عبوة 4 لتر',
        capacity: '4 Liters',
        idealForAr: 'مثالية للأعمال المنزلية وأعمال الترميم والتشطيبات الفردية',
        idealForEn: 'Ideal for home repairs, individual renovations, and localized room plastering',
      },
      {
        id: 'hexbond-20l',
        modelCode: 'HEXBOND2-20L',
        name: 'HEXBOND2 20-Liter Industrial Pail',
        nameAr: 'كيميكال لياسة HEXBOND2 سطل صناعي 20 لتر للمشاريع',
        capacity: '20 Liters Pail',
        idealForAr: 'الخيار المعتمد للمقاولين ومشاريع العمائر والفلل والمجمعات السكنية الكبرى',
        idealForEn: 'Contractor commercial choice for multi-story buildings and large-scale developments',
      },
    ],
  },

  // 3.3 Tile Profiles
  {
    slug: 'hexpro-aluminium-profiles',
    name: 'HEXPRO Architectural Aluminium Tile Profiles & Movement Joints',
    nameAr: 'زوايا وبروفايلات الألمنيوم المعمارية وفواصل التمدد HEXPRO',
    mainCategory: 'specialized-finishing-materials',
    mainCategoryNameAr: 'مواد التشطيبات المتخصصة',
    mainCategoryNameEn: 'Specialized Finishing Materials',
    subcategory: 'tile-profiles',
    subcategoryNameAr: 'زوايا وبروفايلات البلاط',
    subcategoryNameEn: 'Tile Profiles & Trims',
    tag: 'ANODIZED ALU',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=988,fit=crop/mP4pxMzgRKUGN0LO/img_7477-m2W4ZgOLP5TWq79o.jpeg',
    gallery: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=988,fit=crop/mP4pxMzgRKUGN0LO/img_7477-m2W4ZgOLP5TWq79o.jpeg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=426,fit=crop/mP4pxMzgRKUGN0LO/img_7478-m5Kv1jKky0U2W0ZZ.png',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=342,fit=crop/mP4pxMzgRKUGN0LO/img_7477-m2W4ZgOLP5TWq79o.jpeg',
    ],
    intro: 'Precision architectural anodized aluminium and stainless edge protection trims, step nosings, and movement expansion joints for luxury interiors.',
    introAr: 'زوايا وبروفايلات بلاط هندسية من الألمنيوم المؤكسد والستانلس ستيل لحماية حواف البلاط والدرج وفواصل التمدد بألوان ومقاسات متعددة تعطي لمسة جمالية راقية.',
    description: 'HEXPRO trims safeguard exposed porcelain and ceramic tile corners from chipping while creating clean, sharp architectural transitions. Available in L-angles, rounded quarter-circles, transition strips, and flexible expansion joints in silver matte, brushed gold, and champagne finishes.',
    descriptionAr: 'تؤمن زوايا وبروفايلات HEXPRO حماية فائقة لحواف البلاط المكشوفة والدرج من الكسر والتهشم، مع إضافة لمسة تشطيبية عصرية وأنيقة. تتوفر بتشكيلة واسعة من المقاسات والألوان كالفضي المطفي، والذهبي اللامع، والأسود الملكي، بالإضافة إلى فواصل التمدد للأرضيات الكبيرة.',
    features: [
      'Engineered from 6063-T5 architectural grade anodized aluminium and 304 stainless steel',
      'Protects sharp, brittle porcelain tile edges permanently from impact chipping',
      'Multiple luxury finishes: Brushed Silver, Titanium Gold, Champagne, and Matte Black',
      'Available in 10mm, 12mm, and 15mm heights matching all tile and stone thicknesses',
    ],
    featuresAr: [
      'مصنعة من ألمنيوم معماري مؤكسد عالي النقاوة صنف 6063-T5 معالج ضد الخدش والصدأ',
      'حماية دائمة لحواف وزوايا البلاط والبورسلين الحساسة من التهشم والكسر الناتج عن الصدمات',
      'ألوان فخمة متعددة: فضي مطفي، ذهبي تيتانيوم، شامبين، وأسود ملكي مقاوم للبصمات',
      'مقاسات متنوعة بارتفاع 10 ملم و12 ملم و15 ملم لتلائم كافة سماكات البلاط والرخام',
    ],
    verified: true,
    specs: [
      { label: 'Alloy Grade', value: 'Architectural Anodized Aluminium 6063-T5', labelAr: 'درجة المعدن', valueAr: 'ألمنيوم معماري مؤكسد 6063-T5 عالي الصلابة' },
      { label: 'Profile Length', value: '2.5 Meters / 2.7 Meters', labelAr: 'طول البروفايل', valueAr: '2.5 متر / 2.7 متر قياسي' },
      { label: 'Available Depths', value: '8mm, 10mm, 12mm, 15mm', labelAr: 'الارتفاعات المتوفرة', valueAr: '8 ملم ، 10 ملم ، 12 ملم ، 15 ملم' },
    ],
    models: [
      {
        id: 'hexpro-l10',
        modelCode: 'HEXPRO L-10',
        name: 'HEXPRO L-Shape Edge Angle 10mm',
        nameAr: 'بروفايل زاوية L مقاس 10 ملم من الألمنيوم',
        capacity: '10mm Tile Thickness',
        idealForAr: 'مثالية لحماية حواف بلاط الجدران والزوايا القائمة',
        idealForEn: 'Optimal for edge wall corner protection with standard 10mm tiles',
      },
      {
        id: 'hexpro-l12',
        modelCode: 'HEXPRO L-12',
        name: 'HEXPRO L-Shape Edge Angle 12mm',
        nameAr: 'بروفايل زاوية L مقاس 12 ملم للبورسلين والرخام',
        capacity: '12mm Tile Thickness',
        idealForAr: 'ملائمة للبورسلين السميك والأرضيات والدرج',
        idealForEn: 'Heavy duty for 12mm thick porcelain floor tiles and steps',
      },
      {
        id: 'hexpro-round',
        modelCode: 'HEXPRO ROUND-10',
        name: 'HEXPRO Quarter-Round Edge Trim',
        nameAr: 'بروفايل حافة دائرية ربع دائرة HEXPRO',
        capacity: 'Rounded Soft Edge',
        idealForAr: 'حواف ناعمة دائرية آمنة لحواف المغاسل وأركان البلاط البارزة',
        idealForEn: 'Soft rounded edge for vanities, niche borders, and bathroom corners',
      },
      {
        id: 'hexpro-expansion',
        modelCode: 'HEXPRO EXP-JOINT',
        name: 'HEXPRO Floor Movement Expansion Joint Profile',
        nameAr: 'بروفايل فواصل التمدد للأرضيات الكبيرة HEXPRO',
        capacity: 'Movement Joint',
        idealForAr: 'امتصاص التمدد والانكماش في المساحات الكبيرة والمجمعات والفلل الواسعة',
        idealForEn: 'Absorbs floor thermal movement in expansive commercial and residential halls',
      },
    ],
  },
];

// Legacy & alias slug mapping for backwards-compatibility
export const slugAliases: Record<string, string> = {
  // Ventilation Models & Aliases
  'silent-x-150': 'hex-silent-air-150',
  'hex-silent-x-150': 'hex-silent-air-150',
  'silent-air-150': 'hex-silent-air-150',
  'hex-silent-air-150': 'hex-silent-air-150',
  'pro-duct-200': 'hex-fan-pro-200',
  'hex-pro-duct-200': 'hex-fan-pro-200',
  'fan-pro-200': 'hex-fan-pro-200',
  'hex-fan-pro-200': 'hex-fan-pro-200',
  'turbo-vent-250': 'hex-raptor-1300',
  'hex-turbo-vent-250': 'hex-raptor-1300',
  'turbo-vent': 'hex-raptor-1300',
  'silent-inline-fan': 'hexfan-ceiling-fans',
  'hexfan': 'hexfan-ceiling-fans',
  'ceiling-fans': 'hexfan-ceiling-fans',

  // Drainage
  'floor-drain-304': 'hexdrainer-dual-face',
  'hexdrainer': 'hexdrainer-dual-face',
  'drain': 'hexdrainer-dual-face',

  // Water Filtration
  'multi-stage-filtration': 'hextank-water-filtration',
  'hextank': 'hextank-water-filtration',
  'water-filtration': 'hextank-water-filtration',
  'filtration': 'hextank-water-filtration',
  'filter': 'hextank-water-filtration',
  'central-filter': 'hex-central-filter',
  'hex-central-filter': 'hex-central-filter',

  // Water Pumps
  'smart-lifting-pumps': 'hex-water-pumps',
  'hexpumps': 'hex-water-pumps',
  'pumps': 'hex-water-pumps',
  'pump': 'hex-water-pumps',
  'inverter-pump': 'hex-inverter-pump',
  'hex-inverter-pump': 'hex-inverter-pump',
  'smart-pump': 'hex-inverter-pump',

  // Water Heaters
  'instant-water-heaters': 'hex-instant-water-heaters',
  'heaters': 'hex-instant-water-heaters',
  'heater': 'hex-instant-water-heaters',
  'instant-heater': 'hex-instant-heater',
  'hex-instant-heater': 'hex-instant-heater',

  // Kitchen Hoods
  'hood-premium': 'hex-hood-kitchen-canopies',
  'hood-tshape': 'hex-hood-kitchen-canopies',
  'hood-compact': 'hex-hood-kitchen-canopies',
  'hex-hood': 'hex-hood-kitchen-canopies',
  'hoods': 'hex-hood-kitchen-canopies',
  'hood-kh9035l': 'hex-hood-kh9035l',
  'hex-hood-kh9035l': 'hex-hood-kh9035l',

  // Roof Fans
  'tornado-roof-extractor': 'hex-tornado-1300',
  'raptor-heavy-duty': 'hex-raptor-1300',
  'raptor': 'hex-raptor-1300',
  'hex-raptor': 'hex-raptor-1300',
  'hex-raptor-1300': 'hex-raptor-1300',
  'tornado': 'hex-tornado-1300',
  'hex-tornado': 'hex-tornado-1300',
  'hex-tornado-1300': 'hex-tornado-1300',

  // Finishing
  'hexflex': 'hexflex-2004',
  'hexbond': 'hexbond2-chemical-agent',
  'hexbond2': 'hexbond2-chemical-agent',
  'hexpro': 'hexpro-aluminium-profiles',
};

export function resolveSlugAlias(slug: string): string {
  if (!slug) return slug;
  const clean = slug.toLowerCase().trim();
  return slugAliases[clean] || slugAliases[clean.replace(/^hex-/, '')] || slugAliases[`hex-${clean}`] || clean;
}

// Helper functions
export function getDefaultResources(product: { mainCategory: string; name?: string; nameAr?: string }): DownloadableResource[] {
  if (product.mainCategory === 'indoor-ventilation') {
    return [
      {
        id: 'datasheet',
        title: 'Certified Engineering Datasheet & P-Q Performance Curves',
        titleAr: 'كتالوج المواصفات الفنية المعتمدة ومنحنيات الضغط والتدفق (Datasheet)',
        fileUrl: '/downloads/hex-technical-datasheet.pdf',
        fileType: 'PDF',
        fileSize: '2.8 MB',
        category: 'datasheet',
        badge: 'SBC 501 Compliant',
        badgeAr: 'مطابق لكود SBC 501',
      },
      {
        id: 'certificate',
        title: 'SASO & Saudi Building Code (SBC 501) Conformity Certificate',
        titleAr: 'شهادة مطابقة الكود السعودي الميكانيكي وهيئة المواصفات SASO / SBC 501',
        fileUrl: '/downloads/hex-saso-sbc-certificate.pdf',
        fileType: 'PDF',
        fileSize: '1.4 MB',
        category: 'certificate',
        badge: 'Official SASO Certificate',
        badgeAr: 'شهادة معتمدة رسمياً',
      },
      {
        id: 'manual',
        title: 'Acoustic Ceiling Installation & Wiring Commissioning Manual',
        titleAr: 'دليل التركيب في الأسقف المستعارة وتوصيل المحرك وضبط السرعات',
        fileUrl: '/downloads/hex-installation-manual.pdf',
        fileType: 'PDF',
        fileSize: '3.6 MB',
        category: 'manual',
        badge: 'Engineering Guide',
        badgeAr: 'دليل مهندسي الموقع',
      },
      {
        id: 'cad',
        title: '3D BIM Revit Family (.RFA) & 2D CAD Duct Integration Details (.DWG)',
        titleAr: 'مخططات وتفاصيل الأوتوكاد ومكتبة الريفيت ثلاثية الأبعاد 3D BIM / CAD',
        fileUrl: '/downloads/hex-cad-bim-details.pdf',
        fileType: 'CAD',
        fileSize: '5.2 MB',
        category: 'cad',
        badge: 'Consultant BIM Package',
        badgeAr: 'حزمة المكاتب الاستشارية',
      },
    ];
  } else if (product.mainCategory === 'water-systems') {
    return [
      {
        id: 'datasheet',
        title: 'Hydraulic Capacity & Water Flow Performance Datasheet',
        titleAr: 'كتالوج الخصائص الهيدروليكية ومعدلات التدفق وتصريف المياه (Datasheet)',
        fileUrl: '/downloads/hex-technical-datasheet.pdf',
        fileType: 'PDF',
        fileSize: '2.5 MB',
        category: 'datasheet',
        badge: 'SBC 601 Compliant',
        badgeAr: 'مطابق لكود السباكة SBC 601',
      },
      {
        id: 'certificate',
        title: 'SASO Plumbing Quality Mark & Saudi Sanitary Standards Certificate',
        titleAr: 'شهادة علامة الجودة السعودية ومطابقة المعايير الصحية والمائية SASO',
        fileUrl: '/downloads/hex-saso-sbc-certificate.pdf',
        fileType: 'PDF',
        fileSize: '1.2 MB',
        category: 'certificate',
        badge: 'SASO Certified',
        badgeAr: 'معتمد من هيئة المواصفات',
      },
      {
        id: 'manual',
        title: 'Plumbing Integration, Valve Testing & Maintenance Guide',
        titleAr: 'دليل الفحص والتركيب الميكانيكي واختبار صمامات عدم الرجوع',
        fileUrl: '/downloads/hex-installation-manual.pdf',
        fileType: 'PDF',
        fileSize: '3.1 MB',
        category: 'manual',
        badge: 'Field Guide',
        badgeAr: 'دليل الفنيين والمقاولين',
      },
      {
        id: 'cad',
        title: '2D / 3D BIM Architectural Sanitary Layouts & Elevation Drawings',
        titleAr: 'مخططات السباكة المعمارية ومقاطع التثبيت الأرضي CAD & BIM',
        fileUrl: '/downloads/hex-cad-bim-details.pdf',
        fileType: 'CAD',
        fileSize: '4.8 MB',
        category: 'cad',
        badge: 'Architectural Details',
        badgeAr: 'تفاصيل معمارية وتنفيذية',
      },
    ];
  } else {
    return [
      {
        id: 'datasheet',
        title: 'Chemical Resistance, Tensile Strength & Physical Properties Datasheet',
        titleAr: 'كتالوج المواصفات الكيميائية والفيزيائية وقوة الشد والالتصاق (Datasheet)',
        fileUrl: '/downloads/hex-technical-datasheet.pdf',
        fileType: 'PDF',
        fileSize: '2.2 MB',
        category: 'datasheet',
        badge: 'ISO 9001:2015',
        badgeAr: 'مطابق لمعايير ISO',
      },
      {
        id: 'certificate',
        title: 'SASO Saudi Quality Mark & Environmental Compliance Certificate',
        titleAr: 'شهادة علامة الجودة السعودية ومطابقة الاشتراطات البيئية SASO',
        fileUrl: '/downloads/hex-saso-sbc-certificate.pdf',
        fileType: 'PDF',
        fileSize: '1.1 MB',
        category: 'certificate',
        badge: 'SASO Quality Mark',
        badgeAr: 'علامة الجودة السعودية',
      },
      {
        id: 'manual',
        title: 'Substrate Preparation, Curing Time & Application Methodology',
        titleAr: 'دليل تجهيز الأسطح الإنشائية وفترات المعالجة وطرق التطبيق',
        fileUrl: '/downloads/hex-installation-manual.pdf',
        fileType: 'PDF',
        fileSize: '2.9 MB',
        category: 'manual',
        badge: 'Application Guide',
        badgeAr: 'دليل التطبيق الهندسي',
      },
      {
        id: 'cad',
        title: 'Movement Joints & Waterproofing Architectural CAD Sections',
        titleAr: 'تفاصيل ومقاطع فواصل التمدد والعزل المعماري CAD / BIM',
        fileUrl: '/downloads/hex-cad-bim-details.pdf',
        fileType: 'CAD',
        fileSize: '4.1 MB',
        category: 'cad',
        badge: 'Detail Drawings',
        badgeAr: 'مخططات قطاعات تفصيلية',
      },
    ];
  }
}

export function getDefaultVideos(product: { mainCategory: string; name?: string; nameAr?: string }): ProductVideo[] {
  if (product.mainCategory === 'indoor-ventilation') {
    return [
      {
        id: 'video-1',
        title: 'Acoustic Sound Level Meter & Noise Attenuation Testing (< 22 dB)',
        titleAr: 'اختبار قياس مستوى الضجيج والعزل الصوتي الفائق (أقل من 22 ديسيبل)',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        duration: '2:35',
        description: 'Demonstrating acoustic laboratory decibel meter readings under continuous maximum CFM airflow displacement.',
        descriptionAr: 'تجربة حية داخل المختبر الصوتي لقياس مستوى الديسيبل مع تشغيل المروحة بأقصى قدرة تدفق هوائي.',
      },
      {
        id: 'video-2',
        title: 'False Ceiling Duct Integration & Smart Controller Setup',
        titleAr: 'طريقة التثبيت الميكانيكي في الأسقف المستعارة وتوصيل لوحة التحكم',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        duration: '3:50',
        description: 'Step-by-step contractor guide for mounting inline vibration dampers, flex ducts, and electrical speed regulators.',
        descriptionAr: 'شرح تفصيلي لخطوات تثبيت موانع الاهتزاز، وربط المجاري المرنة، وضبط منظم السرعات الذكي.',
      },
    ];
  } else if (product.mainCategory === 'water-systems') {
    return [
      {
        id: 'video-1',
        title: 'High-Velocity Drainage Flow & Odor-Trap Check Valve Test',
        titleAr: 'اختبار سرعة تصريف المياه وفاعلية صمام إغلاق الروائح الذكي',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        duration: '2:15',
        description: 'Full water volume drainage discharge demonstration proving complete check-valve sealing against reverse sewer odors.',
        descriptionAr: 'تجربة ضخ مياه مكثفة لإثبات سرعة التصريف مع معاينة إغلاق الصمام الفوري لمنع ارتداد الغازات.',
      },
      {
        id: 'video-2',
        title: 'Reversible Tile-Insert Cover Installation & Maintenance Walkthrough',
        titleAr: 'شرح تركيب وتعديل غطاء البلاط ثنائي الوجه وطريقة فك المصفاة للتنظيف',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        duration: '3:10',
        description: 'How to cut and bond tiles into the reversible tray and remove the internal filter basket in seconds.',
        descriptionAr: 'طريقة قص وتثبيت البلاط داخل صينية الصفاية وسهولة فك الفلتر الداخلي للتنظيف دون أدوات.',
      },
    ];
  } else {
    return [
      {
        id: 'video-1',
        title: 'Laboratory Adhesion Shear Strength & Flexibility Test',
        titleAr: 'اختبارات المختبر لقوة الشد والالتصاق ومقاومة العوامل الجوية',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        duration: '2:40',
        description: 'Standardized mechanical laboratory stress testing verifying superior bonding under extreme temperature fluctuations.',
        descriptionAr: 'اختبارات ميكانيكية معتمدة لقياس متانة الالتصاق تحت درجات الحرارة المرتفعة ومقاومة الرطوبة.',
      },
    ];
  }
}

export const getProduct = (slug: string): Product | undefined => {
  const targetSlug = resolveSlugAlias(slug);
  let p = products.find((prod) => prod.slug === targetSlug);

  // Fallback: if not found in local products, map to the closest ventilation/roof products
  if (!p) {
    if (targetSlug === 'hex-silent-air-150' || targetSlug === 'hex-fan-pro-200') {
      p = products.find((prod) => prod.slug === 'hexfan-ceiling-fans');
    } else if (targetSlug === 'hex-raptor-1300') {
      p = products.find((prod) => prod.slug === 'hex-raptor-1300' || prod.slug === 'hex-tornado-1300');
    }
  }

  if (!p) return undefined;

  return {
    ...p,
    videoUrl: p.videoUrl || (p.videos && p.videos[0]?.url) || undefined,
    videoTitle: p.videoTitle,
    videoTitleAr: p.videoTitleAr,
    videos: (p.videos && p.videos.length > 0) ? p.videos : (p.videoUrl ? [{ id: 'video-main', title: p.videoTitle || 'Product Video', titleAr: p.videoTitleAr || 'فيديو توضيحي للمنتج', url: p.videoUrl }] : []),
    downloadableResources: (p.downloadableResources !== undefined) ? p.downloadableResources : getDefaultResources(p),
  };
};

export const getProductsByMainCategory = (mainCatId: string) =>
  products.filter((p) => p.mainCategory === mainCatId);

export const getProductsBySubcategory = (subcatId: string) =>
  products.filter((p) => p.subcategory === subcatId);

export const categories = [
  'All products',
  'Water systems',
  'Indoor ventilation',
  'Specialized finishing materials',
];
