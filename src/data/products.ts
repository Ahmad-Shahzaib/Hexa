export type Product = {
  slug: string;
  name: string;
  nameAr: string;
  category: string;
  tag: string;
  image: string;
  intro: string;
  introAr: string;
  features: string[];
  featuresAr: string[];
  verified: boolean;
  specs?: { label: string; value: string; labelAr: string; valueAr: string }[];
  sourceUrl?: string;
};

export const categories = [
  'All products',
  'Water systems',
  'Internal ventilation',
  'Kitchen ventilation',
  'Roof fans',
];

export const products: Product[] = [
  {
    slug: 'instant-water-heaters',
    name: 'Built-in thermostatic mixer with twin heaters',
    nameAr: 'سخانات فورية مدمجة عالية الأمان',
    category: 'Water systems',
    tag: 'DUAL HEATER',
    image: '/assets/heater.webp',
    intro: 'Precise thermal balance with dual-heater redundancy, digital temperature display, and instantaneous demand flow.',
    introAr: 'تسخين لحظي للماء عند الطلب دون هدر للطاقة، مع ثرموستات مزدوج وعزل كهربائي كامل معتمد من هيئة المواصفات السعودية.',
    features: ['Instant on-demand heating', 'Digital temperature display', 'Pure copper heating element', 'Tankless energy-saving design'],
    featuresAr: ['تسخين فوري عند الطلب', 'شاشة عرض حرارة رقمية', 'عنصر تسخين نحاسي خالص', 'تصميم موفر بدون خزان'],
    verified: true,
  },
  {
    slug: 'smart-lifting-pumps',
    name: 'Smart continuous differential pressure booster pump',
    nameAr: 'مضخات رفع وضغط ذكية فائقة الهدوء',
    category: 'Water systems',
    tag: 'INVERTER VFD',
    image: '/assets/pump.webp',
    intro: 'Inverter-driven variable speed pressure pump delivering constant hydraulic head with up to 50% energy savings.',
    introAr: 'محرك بتردد متغير (VFD) يضبط ضغط الماء تلقائياً حسب الاستهلاك، بتوفير في الكهرباء يصل إلى 50% ومستوى صوت لا يتجاوز 45 dB.',
    features: ['Variable frequency inverter (VFD)', 'Dry-run automatic protection', 'Ultra-quiet operation < 45dB', 'Constant hydraulic pressure'],
    featuresAr: ['محول تردد ذكي (VFD)', 'حماية التشغيل الجاف تلقائياً', 'صوت فائق الهدوء أقل من 45dB', 'ضغط هيدروليكي مستقر'],
    verified: true,
  },
  {
    slug: 'multi-stage-filtration',
    name: 'Multi-stage central water purification and softening system',
    nameAr: 'فلاتر تنقية ومعالجة مركزية متعددة المراحل',
    category: 'Water systems',
    tag: '5-STAGE NANO',
    image: '/assets/filter.webp',
    intro: 'Ultra-filtration and water softening array protecting household appliances and piping infrastructure from scale and sediment.',
    introAr: 'تنقية ميكرونية شاملة من الشوائب والكلور والمعادن الثقيلة، تحمي تمديدات المبنى وأجهزته من الترسبات.',
    features: ['5-stage micron purification', 'Dual digital manometer gauges', 'Rapid cartridge bayonet replacement', 'Scale & chlorine elimination'],
    featuresAr: ['تنقية نانو ميكرونية 5 مراحل', 'مقياسان رقميان للضغط', 'صيانة واستبدال سريع للشمعات', 'حماية من الصدأ والترسبات'],
    verified: true,
  },
  {
    slug: 'floor-drain-304',
    name: 'Linear floor drain made of 304 stainless steel',
    nameAr: 'صفايات أرضية فاخرة ستانلس ستيل 304',
    category: 'Water systems',
    tag: 'SS 304 GRADE',
    image: '/assets/drain.webp',
    intro: 'Magnetic mechanical anti-odor core, seamless brushed finish with high discharge rates up to 60 L/min.',
    introAr: 'مزوّدة بصمام مغناطيسي يمنع ارتداد الروائح والحشرات تماماً، مع تدفق تصريف عالٍ يصل إلى 60 لتر/دقيقة.',
    features: ['Magnetic one-way anti-odor valve', 'AISI 304 sanitary stainless steel', 'High flow rate 60 L/min', 'Easy cleanout hairline finish'],
    featuresAr: ['صمام مغناطيسي مانع للروائح والحشرات', 'ستانلس ستيل 304 مقاوم للأملاح', 'تدفق تصريف عالٍ 60 لتر/دقيقة', 'سهولة الفك والتنظيف الدوري'],
    verified: true,
  },
  {
    slug: 'ventilation-inline-duct',
    name: 'Advanced concealed ceiling inline duct ventilation system',
    nameAr: 'أنظمة التهوية الداخلية المتطورة المخفية داخل الأسقف',
    category: 'Internal ventilation',
    tag: 'EC MOTOR',
    image: '/assets/ventilation.webp',
    intro: 'HEX inline duct fans and recovery systems deliver superior performance with exceptional silence and minimal profile.',
    introAr: 'تؤمن أنظمة التهوية وتجديد الهواء حماية معززة لصحة وراحة الإنسان مع محركات تيار مستمر موفرة للطاقة وعزل صوتي كامل.',
    features: ['Super quiet operation 18-22 dB', 'High static pressure recovery', 'EC energy-efficient motor', 'Concealed false ceiling integration'],
    featuresAr: ['مستوى صوت فائق الهدوء 18-22 dB', 'ضغط استاتيكي مرتفع لاسترجاع الهواء', 'محرك EC موفر للطاقة 38W', 'تصميم مدمج مخفي داخل الأسقف'],
    verified: true,
  },
  {
    slug: 'hood-compact',
    name: 'HEX HOOD Slim Touch Line Series (KH6020S)',
    nameAr: 'موديل KH6020S المدمج فائق الهدوء',
    category: 'Kitchen ventilation',
    tag: 'COMPACT BUILT-IN',
    image: '/assets/hood-compact.webp',
    intro: 'Flush cabinet integration with whisper-quiet airflow, multi-layer aluminum mesh filter, and dual extraction speeds.',
    introAr: 'تصميم مدمج بالكامل داخل خزائن المطبخ، مثالي للمطابخ الحديثة والمساحات الذكية مع محرك سحب هادئ وسهل الصيانة.',
    features: ['650 CFM air extraction', 'Flush upper cabinet integration', 'Washable multi-layer aluminum mesh', 'Acoustic sound rating < 42 dB'],
    featuresAr: ['قدرة سحب 650 CFM', 'مخفي داخل خزائن المطبخ بالكامل', 'فلتر ألومنيوم متعدد الطبقات', 'مستوى ضوضاء منخفض < 42 dB'],
    verified: true,
  },
  {
    slug: 'hood-tshape',
    name: 'Island / Wall COMBO Full Steel Design (KH9074T)',
    nameAr: 'موديل KH9074T بتصميم حرف T',
    category: 'Kitchen ventilation',
    tag: 'T-SHAPE DESIGN',
    image: '/assets/hood-tshape.webp',
    intro: 'Brushed titanium stainless steel with heavy-duty dishwasher-safe baffle filters and high-intensity dual LED lighting.',
    introAr: 'هيكل من الفولاذ المصقول المقاوم للبصمات، فلاتر بافل معدنية احترافية قابلة للغسل في غسالة الصحون، وإضاءة LED شريطية موفرة للطاقة.',
    features: ['1,000 CFM high suction capacity', 'Commercial stainless steel baffle filters', 'Dual LED matrix illumination bar', 'Dishwasher-safe maintenance'],
    featuresAr: ['قدرة سحب 1,000 CFM', 'فلاتر بافل ستانلس ستيل تجارية', 'شريط إضاءة LED مدمج موفر للطاقة', 'قابلة للغسل في غسالة الصحون'],
    verified: true,
  },
  {
    slug: 'hood-premium',
    name: 'High-Performance KH9035L Gesture Range Hood',
    nameAr: 'موديل KH9035L فائق الأداء بمستشعر حركة',
    category: 'Kitchen ventilation',
    tag: 'STAINLESS STEEL 304',
    image: '/assets/hood-premium.webp',
    intro: 'Black tempered glass touch fascia with dual-turbine high-pressure blower and intelligent infrared gesture recognition.',
    introAr: 'لوحة تحكم زجاجية سوداء مع شاشة لمس ذكية، محرك توربيني ثنائي بقدرة سحب 1,200 CFM مع مستشعر حركة ذكي للتحكم بدون لمس.',
    features: ['1,200 CFM extreme extraction power', 'Touchless infrared hand wave control', 'Dual-turbine high static blower', 'Acoustic attenuation < 48 dB'],
    featuresAr: ['سحب خارق 1,200 CFM', 'تحكم ذكي بإيماءات اليد بدون لمس', 'محرك توربيني ثنائي ذو ضغط عالٍ', 'مستوى ضوضاء معزول < 48 dB'],
    verified: true,
  },
  {
    slug: 'hex-tornado-1300',
    name: 'HEX TORNADO-1200 Vertical Discharge Rooftop Ventilator',
    nameAr: 'HEX TORNADO-1200 مروحة تفريغ رأسي علوية',
    category: 'Roof fans',
    tag: 'VERTICAL DISCHARGE',
    image: '/assets/fan-tornado.webp',
    intro: 'High-velocity vertical discharge rooftop exhaust fan engineered to eject smoke, grease and high-heat air safely away from roofs.',
    introAr: 'مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.',
    features: ['2,800 CFM / 4,750 m³/h high velocity', '450 Pa static pressure head', 'Thermally isolated EC motor 1.1 kW', '5-Year immediate replacement warranty'],
    featuresAr: ['سعة تدفق 2,800 CFM / 4,750 m³/h', 'ضغط استاتيكي قوي 450 Pa', 'محرك EC معزول حرارياً بقدرة 1.1 kW', 'ضمان 5 سنوات استبدال فوري'],
    verified: true,
  },
  {
    slug: 'hex-raptor-1300',
    name: 'HEX RAPTOR 1300 Centrifugal Roof Cowl Fan',
    nameAr: 'HEX RAPTOR 1300 مروحة أسطح طاردة مركزية',
    category: 'Roof fans',
    tag: 'CENTRIFUGAL ROOF COWL',
    image: '/assets/fan-raptor.webp',
    intro: 'Aerodynamic spun aluminum centrifugal roof cowl fan for commercial kitchens, restaurants and facilities with high static loads.',
    introAr: 'مروحة سحب طاردة مركزية للأماكن التجارية والمطاعم ذات الأحمال العالية. غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للتآكل.',
    features: ['1,850 CFM / 3,140 m³/h extraction', '380 Pa static pressure', 'Corrosion-resistant spun aluminum cowl', '5-Year immediate replacement warranty'],
    featuresAr: ['سعة تدفق 1,850 CFM / 3,140 m³/h', 'ضغط استاتيكي 380 Pa', 'غطاء ألومنيوم مسحوب مقاوم للصدأ والرمال', 'ضمان 5 سنوات استبدال فوري'],
    verified: true,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
