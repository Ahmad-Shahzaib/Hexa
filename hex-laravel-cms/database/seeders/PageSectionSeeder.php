<?php

namespace Database\Seeders;

use App\Models\PageSection;
use Illuminate\Database\Seeder;

class PageSectionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $sections = [
            // ==========================================
            // 3.1 HOME PAGE (/)
            // ==========================================

            // 1. home_hero
            [
                'page' => 'home',
                'section_key' => 'home_hero',
                'title' => [
                    'ar' => 'علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات',
                    'en' => 'A Leading Saudi Brand in Building Materials & Finishes',
                ],
                'subtitle' => [
                    'ar' => 'قيمة أكثر انسجاماً، حيث تلتقي جودة التصميم بكفاءة الأداء',
                    'en' => 'Harmonized Engineering Where Precision Meets Unyielding Reliability',
                ],
                'content' => [
                    'ar' => 'نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه وفق أعلى المعايير السعودية والدولية المعتمدة، للمشاريع السكنية والتجارية الكبرى.',
                    'en' => 'Pioneering integrated mechanical ventilation and hydraulic water systems built to the highest Saudi and international building codes for luxury residential and mega commercial projects.',
                ],
                'media_url' => '/assets/hero.webp',
                'meta' => [
                    'sub_badge_ar' => 'الأداء الأمثل • OPTIMAL PERFORMANCE',
                    'sub_badge_en' => 'OPTIMAL PERFORMANCE // INDUSTRIAL KSA',
                    'cta_primary' => ['label_ar' => 'اكتشف المزيد', 'label_en' => 'Explore Products', 'url' => '/products'],
                    'cta_secondary' => ['label_ar' => 'حساب قدرة التهوية CFM', 'label_en' => 'Calculate CFM Airflow', 'url' => '/cfm-calculator'],
                    'trust_anchors' => [
                        ['code' => 'SBC CODE', 'label_ar' => 'مطابق لكود البناء', 'label_en' => 'SBC 501 Compliant'],
                        ['code' => 'SASO CERT', 'label_ar' => 'معتمد للمشاريع الكبرى', 'label_en' => 'SASO Certified'],
                        ['code' => '5Y WARRANTY', 'label_ar' => 'ضمان استبدال فوري', 'label_en' => '5-Year Direct Warranty'],
                    ],
                    'hud_metrics' => [
                        'efficiency' => '98.4%',
                        'max_cfm' => '1,300 CFM MAX',
                        'noise' => '< 28 dB SILENT',
                        'cert' => 'SASO REG. SA-889',
                    ],
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 2. home_featured_products
            [
                'page' => 'home',
                'section_key' => 'home_featured_products',
                'title' => [
                    'ar' => 'أحدث المنتجات والأنظمة الهندسية المعتمدة',
                    'en' => 'Latest Approved HEX Engineering Systems & Products',
                ],
                'subtitle' => [
                    'ar' => 'استكشف حلول HEX الهندسية المطابقة لكود البناء السعودي SBC 501 والمواصفات القياسية السعودية SASO.',
                    'en' => 'Explore the latest HEX certified solutions compliant with Saudi Building Code SBC 501 and SASO technical standards.',
                ],
                'content' => [
                    'ar' => 'كتالوج المنتجات والمعدات المعتمدة للمشاريع الإنشائية والسكنية الكبرى.',
                    'en' => 'Official catalogue of approved products and equipment for residential and commercial construction projects.',
                ],
                'media_url' => null,
                'meta' => [
                    'badge_ar' => 'الكتالوج المعتمد // أحدث المنتجات',
                    'badge_en' => 'OFFICIAL CATALOGUE // LATEST PRODUCTS',
                    'categories' => [
                        ['id' => 'all', 'label_ar' => 'أحدث المنتجات المعتمدة', 'label_en' => 'Latest Approved Products'],
                        ['id' => 'water-systems', 'label_ar' => 'أنظمة المياه', 'label_en' => 'Water Systems'],
                        ['id' => 'indoor-ventilation', 'label_ar' => 'أنظمة التهوية الداخلية', 'label_en' => 'Indoor Ventilation'],
                        ['id' => 'specialized-finishing-materials', 'label_ar' => 'مواد التشطيبات المتخصصة', 'label_en' => 'Specialized Finishing Materials'],
                    ],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 3. home_about_story
            [
                'page' => 'home',
                'section_key' => 'home_about_story',
                'title' => [
                    'ar' => 'إرث صناعي لأكثر من عقدين في صميم البناء السعودي الحديث',
                    'en' => 'Over Two Decades of Industrial Excellence in Modern Saudi Construction',
                ],
                'subtitle' => [
                    'ar' => 'SAUDI INDUSTRIAL HERITAGE',
                    'en' => 'SAUDI INDUSTRIAL HERITAGE',
                ],
                'content' => [
                    'ar' => 'تأسست HEX لتكون الشريك الهندسي الأول للمكاتب الاستشارية والمطورين العقاريين في المملكة، موفرة تقنيات هواء ومياه متطورة تختزل استهلاك الطاقة وتضمن الهدوء التام.',
                    'en' => 'HEX was established as the premier engineering partner for Saudi developers and MEP consultants, delivering whisper-quiet, energy-optimized HVAC and hydraulic systems.',
                ],
                'media_url' => '/assets/about-story.webp',
                'meta' => [
                    'stats_grid' => [
                        ['value' => '+20', 'label_ar' => 'عاماً من الخبرة', 'label_en' => 'Years Experience'],
                        ['value' => '+50,000', 'label_ar' => 'وحدة مركبة بالمملكة', 'label_en' => 'Installed Units'],
                        ['value' => '100%', 'label_ar' => 'مطابقة لكود البناء SBC', 'label_en' => 'SBC Compliant'],
                    ],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 3. home_engineering_pillars
            [
                'page' => 'home',
                'section_key' => 'home_engineering_pillars',
                'title' => [
                    'ar' => 'ركائز التفوق الهندسي في أنظمة HEX',
                    'en' => 'Engineering Pillars Behind HEX Reliability',
                ],
                'subtitle' => [
                    'ar' => 'PRECISION ENGINEERING PILLARS',
                    'en' => 'PRECISION ENGINEERING PILLARS',
                ],
                'content' => [
                    'ar' => 'معايير هندسية صارمة تُطبق في كل وحدة ومكون لتجاوز التوقعات في المشاريع السعودية الكبرى.',
                    'en' => 'Strict MEP engineering standards applied across every unit to exceed performance benchmarks in GCC environments.',
                ],
                'media_url' => null,
                'meta' => [
                    'pillars' => [
                        [
                            'key' => 'acoustic_attenuation',
                            'title_ar' => 'عزل صوتي فائق الهدوء',
                            'title_en' => 'Whisper-Quiet Acoustic Damping',
                            'desc_ar' => 'تصميم ديناميكي هوائي ومواد ماصة للصوت تضمن هدوءاً مطلقاً في غرف النوم والمجالس.',
                            'desc_en' => 'Aerodynamic impellers and sound-dampening foam ensure silent operation in luxury bedrooms.',
                            'icon' => 'volume_off',
                        ],
                        [
                            'key' => 'static_pressure',
                            'title_ar' => 'ضغط استاتيكي مرتفع للمجاري الطويلة',
                            'title_en' => 'High Static Pressure Centrifugal',
                            'desc_ar' => 'قوة دفع تصل إلى 380 باسكال لتمرير الهواء عبر مسارات الدكت الطويلة دون فقدان الكفاءة.',
                            'desc_en' => 'Centrifugal thrust up to 380 Pa maintains strong airflow through complex extended ductwork.',
                            'icon' => 'speed',
                        ],
                        [
                            'key' => 'inverter_vfd',
                            'title_ar' => 'توفير حتى 50% من استهلاك الطاقة',
                            'title_en' => 'Smart Inverter Continuous Pressure',
                            'desc_ar' => 'محركات EC الذكية بتقنية الإنفرتر تتكيف مع متطلبات التدفق لخفض استهلاك الكهرباء.',
                            'desc_en' => 'Variable frequency EC motors modulate speed dynamically to minimize kilowatt consumption.',
                            'icon' => 'bolt',
                        ],
                        [
                            'key' => 'corrosion_resistance',
                            'title_ar' => 'ستانلس ستيل 304 وعزل IPX4',
                            'title_en' => 'SUS 304 & IPX4 Moisture Barrier',
                            'desc_ar' => 'معادن مقاومة للرطوبة والأملاح والحرارة الخارجية العالية لضمان استدامة تدوم طويلاً.',
                            'desc_en' => 'Surgical SUS 304 stainless steel and moisture-sealed electronics resist harsh GCC humidity.',
                            'icon' => 'shield',
                        ],
                    ],
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],

            // 4. home_categories_showcase
            [
                'page' => 'home',
                'section_key' => 'home_categories_showcase',
                'title' => [
                    'ar' => 'قطاعات حلول HEX المتكاملة',
                    'en' => 'Integrated HEX Product Divisions',
                ],
                'subtitle' => [
                    'ar' => 'حلول متخصصة للمياه والتهوية',
                    'en' => 'Specialized Water & Ventilation Divisions',
                ],
                'content' => [
                    'ar' => 'نقدم 4 قطاعات رئيسية تغطي كافة احتياجات البناء والتشطيب الهندسي المعتمد في المملكة.',
                    'en' => 'Explore 4 core engineering divisions engineered specifically for modern Saudi residential and commercial construction.',
                ],
                'media_url' => null,
                'meta' => [
                    'categories_filter' => ['water-systems', 'internal-ventilation', 'kitchen-ventilation', 'roof-fans'],
                ],
                'sort_order' => 4,
                'is_active' => true,
            ],

            // 4b. home_internal_ventilation
            [
                'page' => 'home',
                'section_key' => 'home_internal_ventilation',
                'title' => [
                    'ar' => 'أنظمة التهوية الداخلية المتطورة',
                    'en' => 'Advanced Indoor Mechanical Ventilation Systems',
                ],
                'subtitle' => [
                    'ar' => 'أنظمة هندسية معتمدة • ACOUSTIC ENGINEERING',
                    'en' => 'ACCREDITED SYSTEMS // ACOUSTIC ENGINEERING',
                ],
                'content' => [
                    'ar' => 'تؤمن أنظمة التهوية وتجديد الهواء حماية معززة لصحة وراحة الإنسان داخل المباني التي تحتاج بطبيعتها إلى هواء نقي ومتجدد وفق كود البناء السعودي SBC 501.',
                    'en' => 'HEX inline ducted ventilation systems deliver ultra-quiet acoustic insulation and continuous fresh air changes compliant with SBC 501 building code.',
                ],
                'media_url' => '/assets/ventilation.webp',
                'meta' => [
                    'badge' => 'ACOUSTIC ENGINEERING',
                    'secondary_paragraph' => [
                        'ar' => 'ندرك مدى أهمية أن تكون هذه الأنظمة تعمل بأقصى كفاءة لتأمين أداء اقتصادي فعال مع الحفاظ على أقل مستوى صوتي ممكن.',
                        'en' => 'We realize how vital it is for these systems to operate at peak efficiency to secure cost-effective operation while maintaining the lowest possible sound levels.',
                    ],
                    'spec_cards' => [
                        [
                            'icon' => 'speed',
                            'value_ar' => 'EC MOTOR',
                            'value_en' => 'EC MOTOR',
                            'desc_ar' => 'محركات تيار مستمر موفرة للطاقة وسرعات متغيرة',
                            'desc_en' => 'Continuous variable speed',
                        ],
                        [
                            'icon' => 'volume_down',
                            'value_ar' => '18-22 dB',
                            'value_en' => '18-22 dB',
                            'desc_ar' => 'أهدأ من الهمس مع عزل هيدروديناميكي متطور',
                            'desc_en' => 'Super quiet operation',
                        ],
                    ],
                    'tag_pills' => [
                        ['label_ar' => 'مستوى صوت فائق الهدوء', 'label_en' => 'LOW SOUND LEVEL'],
                        ['label_ar' => 'ضغط استاتيكي مرتفع', 'label_en' => 'HIGH STATIC PRESSURE'],
                        ['label_ar' => 'محرك EC موفر للطاقة', 'label_en' => 'ENERGY EFFICIENT MOTOR'],
                        ['label_ar' => 'سهولة التركيب والصيانة', 'label_en' => 'EASY MAINTENANCE'],
                    ],
                    'visual_stats' => [
                        ['value' => '99.2%', 'label_ar' => 'تدفق هواء مستمر', 'label_en' => 'Continuous Airflow', 'color' => 'secondary'],
                        ['value' => '38W', 'label_ar' => 'معدل استهلاك', 'label_en' => 'Power Rating', 'color' => 'on-surface'],
                        ['value' => '0.02 mm/s', 'label_ar' => 'عزل اهتزاز', 'label_en' => 'Vibration Level', 'color' => 'primary'],
                    ],
                    'models' => [
                        ['name' => 'HEX SILENT-X 150', 'tag_ar' => 'فائقة الهدوء', 'tag_en' => 'Whisper Quiet', 'spec_ar' => '180 CFM | 22 dB | محرك ألماني', 'spec_en' => '180 CFM | 22 dB | German Motor', 'link' => '/products/silent-x-150'],
                        ['name' => 'HEX PRO-DUCT 200', 'tag_ar' => 'ضغط استاتيكي عالي', 'tag_en' => 'High Static Pressure', 'spec_ar' => '420 CFM | 31 dB | قنوات ممتدة', 'spec_en' => '420 CFM | 31 dB | Extended Ducts', 'link' => '/products/pro-duct-200'],
                        ['name' => 'HEX TURBO-VENT 250', 'tag_ar' => 'أداء صناعي تجاري', 'tag_en' => 'Commercial Heavy Duty', 'spec_ar' => '850 CFM | 38 dB | فئات A+', 'spec_en' => '850 CFM | 38 dB | Class A+', 'link' => '/products/turbo-vent-250'],
                    ],
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],

            // 4c. home_kitchen_hoods
            [
                'page' => 'home',
                'section_key' => 'home_kitchen_hoods',
                'title' => [
                    'ar' => 'شفاطات المطابخ الاحترافية (HEX HOOD)',
                    'en' => 'Professional Kitchen Extractor Canopies (HEX HOOD)',
                ],
                'subtitle' => [
                    'ar' => 'HEX HOOD SERIES // COMMERCIAL & LUXURY RESIDENTIAL',
                    'en' => 'HEX HOOD SERIES // COMMERCIAL & LUXURY RESIDENTIAL',
                ],
                'content' => [
                    'ar' => 'قوة سحب عالية بتصميم عصري وألواح ستانلس ستيل 304 مقاومة للدهون والشحوم وحساسات إيماء ذكية تضمن نقاء هواء المطبخ بالكامل.',
                    'en' => 'High-velocity extraction canopies built with surgical 304 stainless steel baffles, motion-gesture sensors, and multi-speed centrifugal blowers.',
                ],
                'media_url' => '/assets/hood-premium.webp',
                'meta' => [
                    'category_tag' => [
                        'ar' => 'اعتماد تجاري وسكني فاخر',
                        'en' => 'Commercial & residential grade',
                    ],
                    'hoods' => [
                        [
                            'image' => '/assets/hood-compact.webp',
                            'image_badge_ar' => 'تصميم مدمج مخفي',
                            'image_badge_en' => 'COMPACT BUILT-IN',
                            'series_tag_ar' => 'سلسلة سلم لاين',
                            'series_tag_en' => 'SLIM LINE',
                            'model_code' => 'KH6020S',
                            'title_ar' => 'سلسلة شفاطات HEX النحيفة باللمس',
                            'title_en' => 'HEX HOOD Slim Touch Line Series',
                            'desc_ar' => 'تصميم مدمج داخل الخزائن مع تدفق هواء فائق الهدوء وفلتر ألومنيوم متعدد الطبقات وسرعتين للسحب.',
                            'desc_en' => 'Flush cabinet integration with whisper-quiet airflow, multi-layer aluminum mesh filter, and dual extraction speeds.',
                            'spec1_label_en' => 'Air extraction:',
                            'spec1_value_en' => '650 CFM',
                            'spec1_label_ar' => 'قوة السحب:',
                            'spec1_value_ar' => '650 CFM',
                            'spec2_label_en' => 'Sound level:',
                            'spec2_value_en' => '< 42 dB',
                            'spec2_label_ar' => 'مستوى الصوت:',
                            'spec2_value_ar' => '< 42 ديسيبل',
                            'spec3_label_en' => 'Control type:',
                            'spec3_value_en' => 'Digital Touch / Remote',
                            'spec3_label_ar' => 'نوع التحكم:',
                            'spec3_value_ar' => 'لمس رقمي / تحكم عن بُعد',
                            'link' => '/products/hex-hood-kitchen-canopies',
                        ],
                        [
                            'image' => '/assets/hood-tshape.webp',
                            'image_badge_ar' => 'تصميم جزيرة T-SHAPE',
                            'image_badge_en' => 'T-SHAPE DESIGN',
                            'series_tag_ar' => 'جزيرة / جداري',
                            'series_tag_en' => 'ISLAND / WALL',
                            'model_code' => 'KH9074T',
                            'title_ar' => 'شفاط الجزيرة COMBO بهيكل ستيل كامل',
                            'title_en' => 'Island COMBO Full Steel Design',
                            'desc_ar' => 'ستانلس ستيل مصقول مع فلاتر بافل معدنية قابلة للغسيل في غسالة الصحون وإضاءة LED ثنائية عالية الكثافة.',
                            'desc_en' => 'Brushed titanium stainless steel with heavy-duty dishwasher-safe baffle filters and high-intensity dual LED lighting.',
                            'spec1_label_en' => 'Air extraction:',
                            'spec1_value_en' => '1,000 CFM',
                            'spec1_label_ar' => 'قوة السحب:',
                            'spec1_value_ar' => '1,000 CFM',
                            'spec2_label_en' => 'Filter material:',
                            'spec2_value_en' => 'Commercial Stainless Steel Baffle',
                            'spec2_label_ar' => 'نوع الفلتر:',
                            'spec2_value_ar' => 'فلاتر بافل ستانلس ستيل تجارية',
                            'spec3_label_en' => 'Lighting:',
                            'spec3_value_en' => 'Dual LED Matrix Bar',
                            'spec3_label_ar' => 'الإضاءة:',
                            'spec3_value_ar' => 'شريط إضاءة LED مصفوفي مزدوج',
                            'link' => '/products/hex-hood-kitchen-canopies',
                        ],
                        [
                            'image' => '/assets/hood-premium.webp',
                            'image_badge_ar' => 'ستانلس ستيل SUS 304',
                            'image_badge_en' => 'STAINLESS STEEL 304',
                            'series_tag_ar' => 'الموديل الرائد الفاخر',
                            'series_tag_en' => 'FLAGSHIP MODEL',
                            'model_code' => 'KH9035L',
                            'title_ar' => 'الموديل الرائد فائق الأداء KH9035L',
                            'title_en' => 'High-Performance KH9035L Model',
                            'desc_ar' => 'واجهة زجاجية سوداء فاخرة مع محرك توربيني مزدوج بتقنية استشعار حركة اليد بالأشعة تحت الحمراء دون لمس.',
                            'desc_en' => 'Black tempered glass touch fascia with dual-turbine high-pressure blower and intelligent infrared gesture recognition.',
                            'spec1_label_en' => 'Air extraction:',
                            'spec1_value_en' => '1,200 CFM',
                            'spec1_label_ar' => 'قوة السحب:',
                            'spec1_value_ar' => '1,200 CFM',
                            'spec2_label_en' => 'Sound level:',
                            'spec2_value_en' => '< 48 dB',
                            'spec2_label_ar' => 'مستوى الصوت:',
                            'spec2_value_ar' => '< 48 ديسيبل',
                            'spec3_label_en' => 'Control interface:',
                            'spec3_value_en' => 'Touchless Wave Gestures',
                            'spec3_label_ar' => 'واجهة التحكم:',
                            'spec3_value_ar' => 'استشعار إيماءات اليد الذكية',
                            'link' => '/products/hex-hood-kitchen-canopies',
                        ],
                    ],
                ],
                'sort_order' => 6,
                'is_active' => true,
            ],

            // 4d. home_roof_fans
            [
                'page' => 'home',
                'section_key' => 'home_roof_fans',
                'title' => [
                    'ar' => 'مراوح الأسطح الصناعية والتجارية (ROOF FANS)',
                    'en' => 'Commercial & Industrial Centrifugal Roof Cowls',
                ],
                'subtitle' => [
                    'ar' => 'HEAVY DUTY CENTRIFUGAL COWLS // GCC WEATHER PROOF',
                    'en' => 'HEAVY DUTY CENTRIFUGAL COWLS // GCC WEATHER PROOF',
                ],
                'content' => [
                    'ar' => 'مصممة لتحمل المناخ الصحراوي القاسي ودرجات الحرارة العالية والعواصف الرملية، لتعمل بكفاءة مستمرة في المباني والمطاعم والمستودعات.',
                    'en' => 'Aerodynamically engineered vertical and horizontal discharge roof ventilators crafted to withstand extreme GCC desert ambient heat, humidity, and dust.',
                ],
                'media_url' => '/assets/fan-raptor.webp',
                'meta' => [
                    'badge1' => [
                        'ar' => 'أداء شاق',
                        'en' => 'HEAVY DUTY',
                    ],
                    'badge2' => [
                        'ar' => 'تهوية صناعية',
                        'en' => 'INDUSTRIAL VENTILATION',
                    ],
                    'fans' => [
                        [
                            'image' => '/assets/fan-tornado.webp',
                            'model_code' => 'HEX TORNADO-1200',
                            'tag1_en' => 'VERTICAL DISCHARGE',
                            'tag1_ar' => 'تفريغ رأسي',
                            'tag2_en' => 'HEAVY INDUSTRIAL',
                            'tag2_ar' => 'صناعي ثقيل',
                            'title_en' => 'HEX TORNADO-1200',
                            'title_ar' => 'HEX TORNADO-1200',
                            'desc_en' => 'High-velocity vertical discharge rooftop exhaust fan engineered to eject smoke, grease and high-heat air safely away from roofs.',
                            'desc_ar' => 'مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.',
                            'capacity_label_en' => 'Capacity:',
                            'capacity_value_en' => '2,800 CFM',
                            'capacity_label_ar' => 'سعة:',
                            'capacity_value_ar' => '2,800 CFM',
                            'pressure_label_en' => 'Pressure:',
                            'pressure_value_en' => '450 Pa',
                            'pressure_label_ar' => 'ضغط:',
                            'pressure_value_ar' => '450 Pa',
                            'button_text_en' => 'View Specs',
                            'button_text_ar' => 'المواصفات',
                            'link' => '/products/hex-tornado-1300',
                        ],
                        [
                            'image' => '/assets/fan-raptor.webp',
                            'model_code' => 'HEX RAPTOR 1300',
                            'tag1_en' => 'CENTRIFUGAL ROOF COWL',
                            'tag1_ar' => 'طاردة مركزية',
                            'tag2_en' => 'COMMERCIAL RATED',
                            'tag2_ar' => 'اعتماد تجاري',
                            'title_en' => 'HEX RAPTOR 1300',
                            'title_ar' => 'HEX RAPTOR 1300',
                            'desc_en' => 'Aerodynamic spun aluminum centrifugal roof cowl fan for commercial kitchens, restaurants and facilities with high static loads.',
                            'desc_ar' => 'مروحة سحب طاردة مركزية للأماكن التجارية والمطابخ ذات الأحمال العالية. غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للتآكل.',
                            'capacity_label_en' => 'Capacity:',
                            'capacity_value_en' => '1,850 CFM',
                            'capacity_label_ar' => 'سعة:',
                            'capacity_value_ar' => '1,850 CFM',
                            'pressure_label_en' => 'Pressure:',
                            'pressure_value_en' => '380 Pa',
                            'pressure_label_ar' => 'ضغط:',
                            'pressure_value_ar' => '380 Pa',
                            'button_text_en' => 'View Specs',
                            'button_text_ar' => 'المواصفات',
                            'link' => '/products/hex-raptor-1300',
                        ],
                    ],
                    'specs_table' => [
                        [
                            'model' => 'HEX TORNADO-1200',
                            'motor_power' => 'EC / 1.1 kW',
                            'airflow' => '2,800 / 4,750',
                            'pressure' => '450 Pa',
                            'noise' => '58 dB',
                            'warranty_en' => '5 Years Immediate',
                            'warranty_ar' => '5 سنوات فوري',
                        ],
                        [
                            'model' => 'HEX RAPTOR 1300',
                            'motor_power' => 'AC Induction / 750W',
                            'airflow' => '1,850 / 3,140',
                            'pressure' => '380 Pa',
                            'noise' => '52 dB',
                            'warranty_en' => '5 Years Immediate',
                            'warranty_ar' => '5 سنوات فوري',
                        ],
                        [
                            'model' => 'HEX RAPTOR 900',
                            'motor_power' => 'EC / 450W',
                            'airflow' => '920 / 1,560',
                            'pressure' => '310 Pa',
                            'noise' => '46 dB',
                            'warranty_en' => '5 Years Immediate',
                            'warranty_ar' => '5 سنوات فوري',
                        ],
                    ],
                ],
                'sort_order' => 7,
                'is_active' => true,
            ],

            // 4e. home_water_systems
            [
                'page' => 'home',
                'section_key' => 'home_water_systems',
                'title' => [
                    'ar' => 'أنظمة تدفق المياه والضخ الذكي والصرف الهندسي',
                    'en' => 'Smart Water Boosting & Architectural Drainage Systems',
                ],
                'subtitle' => [
                    'ar' => 'PRECISION HYDRAULICS & SUS 304 DRAINAGE',
                    'en' => 'PRECISION HYDRAULICS & SUS 304 DRAINAGE',
                ],
                'content' => [
                    'ar' => 'مضخات تردد متغير VFD ذكية توفر ضغطاً ثابتاً ومحطات تنقية نانوية متطورة وصفايات ستانلس ستيل 304 غير قابلة للصدأ.',
                    'en' => 'Variable frequency drive booster pumps delivering unyielding constant pressure, multi-stage nano filtration, and architectural floor drains.',
                ],
                'media_url' => '/assets/filter.webp',
                'meta' => [
                    'filtration_stages' => 5,
                    'pump_technology' => 'Smart Inverter VFD',
                    'warranty_years' => 5,
                ],
                'sort_order' => 8,
                'is_active' => true,
            ],

            // 4f. home_technical_table
            [
                'page' => 'home',
                'section_key' => 'home_technical_table',
                'title' => [
                    'ar' => 'جدول المقارنة الفنية لموديلات مراوح وشفاطات HEX',
                    'en' => 'HEX Equipment Technical Specification Benchmarks',
                ],
                'subtitle' => [
                    'ar' => 'SBC 501 / SASO VERIFIED SPECIFICATIONS',
                    'en' => 'SBC 501 / SASO VERIFIED SPECIFICATIONS',
                ],
                'content' => [
                    'ar' => 'مقارنة تفصيلية لمعدلات تدفق الهواء CFM والضغط الاستاتيكي ومستوى الصوت واستهلاك الطاقة عبر كافة الموديلات.',
                    'en' => 'Comprehensive technical matrix indexing airflow capacity, static pressure resistance, acoustic rating, and power efficiency across models.',
                ],
                'media_url' => null,
                'meta' => [
                    'headers' => ['Model', 'Motor / Power', 'Airflow CFM', 'Static Pressure Pa', 'Sound Level dB', 'Warranty'],
                ],
                'sort_order' => 9,
                'is_active' => true,
            ],

            // 5. home_cfm_calculator_teaser
            [
                'page' => 'home',
                'section_key' => 'home_cfm_calculator_teaser',
                'title' => [
                    'ar' => 'حساب ومحاكاة تدفق الهواء CFM لمشروعك فورياً',
                    'en' => 'Instant Airflow CFM Simulation for Your Project',
                ],
                'subtitle' => [
                    'ar' => 'INTERACTIVE ENGINEERING SIMULATOR',
                    'en' => 'INTERACTIVE ENGINEERING SIMULATOR',
                ],
                'content' => [
                    'ar' => 'احسب حجم المساحة (م³)، واختر نوع المنشأة للحصول على سعة السحب المطلوبة والموديل المطابق فورياً وفق كود البناء السعودي SBC 501.',
                    'en' => 'Calculate net room volume and air changes per hour (ACH) to determine exact CFM and matched HEX equipment.',
                ],
                'media_url' => '/assets/calculator-preview.webp',
                'meta' => [
                    'default_presets' => [
                        'length' => 4.0,
                        'width' => 3.5,
                        'height' => 3.0,
                        'ach' => 18,
                    ],
                    'cta' => [
                        'label_ar' => 'ابدأ المحاكاة الهندسية',
                        'label_en' => 'Launch CFM Simulator',
                        'url' => '/cfm-calculator',
                    ],
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],

            // 6. home_warranty_seal
            [
                'page' => 'home',
                'section_key' => 'home_warranty_seal',
                'title' => [
                    'ar' => 'ضمان HEX الذهبي: استبدال فوري لمدة 5 سنوات دون انتظار الصيانة',
                    'en' => 'HEX Golden Warranty: 5-Year Immediate Replacement Guarantee',
                ],
                'subtitle' => [
                    'ar' => '5 YEARS IMMEDIATE REPLACEMENT',
                    'en' => '5 YEARS IMMEDIATE REPLACEMENT',
                ],
                'content' => [
                    'ar' => 'ثقتنا في جودة تصنيع وحدات HEX تمنحك استبدالاً فورياً من أقرب موزع معتمد في المملكة، دون انتظار الفحص أو تعطّل مشروعك.',
                    'en' => 'Our unwavering trust in manufacturing quality gives you zero-downtime immediate showroom replacement across KSA.',
                ],
                'media_url' => '/assets/warranty-seal.webp',
                'meta' => [
                    'hotline_label_ar' => 'الخط الساخن للمهندسين',
                    'hotline_label_en' => 'Engineers Direct Hotline',
                    'hotline_number' => '+966 13 800 0000',
                ],
                'sort_order' => 6,
                'is_active' => true,
            ],

            // 7. home_consultation_form
            [
                'page' => 'home',
                'section_key' => 'home_consultation_form',
                'title' => [
                    'ar' => 'احجز استشارة هندسية لمشروعك',
                    'en' => 'Book a MEP Engineering Consultation',
                ],
                'subtitle' => [
                    'ar' => 'يراجع فريق المهندسين الميكانيكيين في HEX مخططاتك، ويقدّم جداول الكميات (BOQ) وحسابات CFM والأقطار المناسبة لمشروعك خلال 24 ساعة.',
                    'en' => 'Our MEP engineers review your drawings and provide BOQ calculations within 24 hours.',
                ],
                'content' => [
                    'ar' => 'أدخل بيانات المشروع وسيتواصل معك مهندس معتمد لمراجعة المخططات وتقديم كراسة المواصفات الفنية.',
                    'en' => 'Submit your project parameters and an accredited MEP engineer will review your blueprints and provide certified specs.',
                ],
                'media_url' => null,
                'meta' => [
                    'form_endpoint' => '/api/v1/quotes',
                    'source' => 'home_consultation',
                ],
                'sort_order' => 7,
                'is_active' => true,
            ],

            // ==========================================
            // 3.2 ABOUT PAGE (/about)
            // ==========================================

            // 8. about_hero
            [
                'page' => 'about',
                'section_key' => 'about_hero',
                'title' => [
                    'ar' => 'ريادة صناعية سعودية تصوغ معايير التهوية الميكانيكية وتدفق المياه',
                    'en' => 'Saudi Engineering Excellence in Mechanical Ventilation & Fluid Dynamics',
                ],
                'subtitle' => [
                    'ar' => 'نبتكر في HEX حلولاً هندسية متكاملة مصممة خصيصاً لمناخ المملكة القاسي وفق كود البناء السعودي SBC 501 واشتراطات SASO، مدعومة بضمان استبدال مباشر وشبكة مستودعات استراتيجية.',
                    'en' => 'At HEX, we engineer integrated HVAC ventilation and fluid management systems built for the challenging Saudi climate, compliant with SBC 501 and backed by an immediate showroom replacement warranty.',
                ],
                'content' => [
                    'ar' => 'تأسست شركة HEX لتلبي التطور المعماري المتسارع في المملكة العربية السعودية، عبر تقديم منتجات وتجهيزات تجمع بين دقة الهندسة، جمال التصميم، والاعتمادية العالية.',
                    'en' => 'HEX was founded to power the rapid architectural evolution of the Kingdom of Saudi Arabia, providing equipment that blends engineering precision, aesthetic refinement, and verified durability.',
                ],
                'media_url' => '/assets/about-factory.webp',
                'meta' => [
                    'tag' => 'ABOUT HEX // INDUSTRIAL KSA',
                    'secondary_tag' => '20+ YEARS OF SAUDI MANUFACTURING',
                    'stats' => [
                        [
                            'value' => '+20',
                            'label_ar' => 'عاماً من الريادة الصناعية',
                            'label_en' => 'Years of Industrial Legacy',
                            'sub_ar' => 'تأسست في المنطقة الشرقية بالمملكة',
                            'sub_en' => 'Founded in Eastern Province, KSA',
                            'icon' => 'history_edu',
                        ],
                        [
                            'value' => '+500',
                            'label_ar' => 'مشروع معتمد بالمملكة',
                            'label_en' => 'Landmark Projects in KSA',
                            'sub_ar' => 'مشاريع سكنية، تجارية، وصحية',
                            'sub_en' => 'Healthcare, Commercial & Towers',
                            'icon' => 'apartment',
                        ],
                        [
                            'value' => '100%',
                            'label_ar' => 'مطابقة لكود البناء السعودي',
                            'label_en' => 'SBC 501 & SASO Compliance',
                            'sub_ar' => 'معتمد ومختبر لدى الهيئة السعودية',
                            'sub_en' => 'SASO Certified & Tested',
                            'icon' => 'verified',
                        ],
                        [
                            'value' => '3',
                            'label_ar' => 'مراكز توزيع ومستودعات كبرى',
                            'label_en' => 'Regional Distribution Hubs',
                            'sub_ar' => 'الرياض، جدة، والدمام',
                            'sub_en' => 'Riyadh, Jeddah & Dammam',
                            'icon' => 'local_shipping',
                        ],
                    ],
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 9. about_mission_vision
            [
                'page' => 'about',
                'section_key' => 'about_mission_vision',
                'title' => [
                    'ar' => 'حلول متكاملة تُمكّن الاستشاريين والمقاولين في المملكة',
                    'en' => 'Comprehensive Support for Saudi MEP Consultants & Contractors',
                ],
                'subtitle' => [
                    'ar' => 'ENGINEERING ADVANTAGE // الميزة الهندسية',
                    'en' => 'ENGINEERING ADVANTAGE // الميزة الهندسية',
                ],
                'content' => [
                    'ar' => 'لا نكتفي بتوريد المعدات الميكانيكية، بل نوفر منظومة استشارية متكاملة تضمن دقة التصميم وتوافق المخططات وسرعة الاعتماد في كافة مراحل المشروع.',
                    'en' => 'We go beyond equipment supply by providing technical sizing, BIM assets, and direct warranty commitments that streamline approvals across all project stages.',
                ],
                'media_url' => '/assets/about-engineering.webp',
                'meta' => [
                    'warranty_badge' => [
                        'title_en' => '5-YEAR DIRECT WARRANTY',
                        'title_ar' => 'ضمان استبدال مباشر 5 سنوات',
                        'desc_ar' => 'ضمان استبدال مباشر بدون لجان فحص',
                        'desc_en' => 'Immediate direct showroom replacement without inspection delay',
                    ],
                    'tabs' => [
                        'mep' => [
                            'title_ar' => 'إعداد كراسات الاعتماد والمواصفات وحسابات تدفق الهواء',
                            'title_en' => 'Submittal Packs, Static Pressure & CFM Sizing',
                            'desc_ar' => 'يقدم مهندسونا تقارير تفصيلية تتضمن حسابات CFM الدقيقة طبقاً لمعادلات كود البناء السعودي SBC 501، بالإضافة إلى ملفات Revit BIM ومخططات CAD جاهزة للإدراج الفوري في كراسات المواصفات.',
                            'desc_en' => 'Our MEP engineers provide certified CFM sizing schedules compliant with SBC 501, complete with Revit BIM families, CAD detail drawings, and ready-to-submit consultant submittal packages.',
                        ],
                        'climate' => [
                            'title_ar' => 'تصميم هندسي فائق التحمل لدرجات الحرارة والملوحة',
                            'title_en' => 'Extreme Heat & Saline Coastal Resilience',
                            'desc_ar' => 'هياكل خارجية ومجاري مياه مصنوعة من ستانلس ستيل SUS 304 المقاوم لصدأ وتكلس مياه الخليج، مع محركات معزولة كهربائياً تعمل بكفاءة تامة تحت درجات حرارة محيطة تصل إلى 55° مئوية.',
                            'desc_en' => 'Vessels and cowls crafted from SUS 304 marine stainless steel withstand saline coastal air and intense sunlight, paired with copper-wound motors rated for 55°C ambient temperatures.',
                        ],
                        'warranty' => [
                            'title_ar' => 'استبدال مباشر وشامل في معارضنا المعتمدة',
                            'title_en' => 'Immediate Showroom Replacement Without Delays',
                            'desc_ar' => 'نلتزم بضمان استبدال فوري يصل إلى 5 سنوات لجميع مراوح التهوية والمضخات ومعدات HEX المعتمدة، دون اشتراط فترات انتظار طويلة لتقارير الصيانة المعقدة.',
                            'desc_en' => 'We provide a direct 5-year replacement commitment across HEX ventilation and fluid systems, enabling immediate unit exchanges directly through our branch network without bureaucratic delays.',
                        ],
                    ],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 10. about_values_standards
            [
                'page' => 'about',
                'section_key' => 'about_values_standards',
                'title' => [
                    'ar' => 'معايير معتمدة تلبي متطلبات كبرى الهيئات والمكاتب الاستشارية',
                    'en' => 'Accreditations Meeting the Strictest Consultant Requirements',
                ],
                'subtitle' => [
                    'ar' => 'CERTIFICATIONS // الاعتمادات والتراخيص',
                    'en' => 'CERTIFICATIONS // الاعتمادات والتراخيص',
                ],
                'content' => [
                    'ar' => 'تخضع جميع منتجات HEX لاختبارات دورية دقيقة للتأكد من مطابقتها لكود البناء السعودي والمواصفات القياسية العالمية.',
                    'en' => 'Every HEX assembly undergoes batch testing in accredited laboratories ensuring strict compliance with local codes and international standards.',
                ],
                'media_url' => null,
                'meta' => [
                    'certifications' => [
                        [
                            'code' => 'SASO CERTIFIED',
                            'title_ar' => 'الهيئة السعودية للمواصفات والمقاييس',
                            'title_en' => 'Saudi Standards Organization (SASO)',
                            'desc_ar' => 'مطابقة تامة لجميع اللوائح الفنية السعودية لسلامة الأجهزة والمواد الإنشائية.',
                            'desc_en' => 'Full compliance with Saudi technical regulations for mechanical and electrical equipment.',
                            'icon' => 'verified_user',
                        ],
                        [
                            'code' => 'SBC 501 COMPLIANT',
                            'title_ar' => 'كود البناء السعودي الميكانيكي',
                            'title_en' => 'Saudi Building Code Mechanical (SBC 501)',
                            'desc_ar' => 'تصميم معدلات تدفق الهواء وسحب الدخان طبقاً للكود السعودي المعتمد.',
                            'desc_en' => 'Engineered CFM ventilation and smoke exhaust rates in exact compliance with SBC 501.',
                            'icon' => 'rule',
                        ],
                        [
                            'code' => 'ISO 9001:2015',
                            'title_ar' => 'شهادة الجودة العالمية',
                            'title_en' => 'Quality Management Certification',
                            'desc_ar' => 'تطبيق معايير إدارة الجودة الشاملة من مرحلة توريد المواد حتى الفحص النهائي.',
                            'desc_en' => 'End-to-end quality assurance from raw material sourcing to final factory calibration.',
                            'icon' => 'military_tech',
                        ],
                        [
                            'code' => 'CE CONFORMITY',
                            'title_ar' => 'شهادة المطابقة الأوروبية',
                            'title_en' => 'European CE Safety Standard',
                            'desc_ar' => 'توافق كامل مع متطلبات الأمان الكهربائي والتوافق الكهرومغناطيسي الأوروبية.',
                            'desc_en' => 'Full certification for electrical safety, insulation resistance, and low electromagnetic emission.',
                            'icon' => 'electrical_services',
                        ],
                    ],
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],

            // 10b. about_pillars
            [
                'page' => 'about',
                'section_key' => 'about_pillars',
                'title' => [
                    'ar' => 'هندسة تصنيعية متقدمة تضمن أقصى درجات الاعتمادية',
                    'en' => 'Advanced Manufacturing Delivering Maximum Operational Reliability',
                ],
                'subtitle' => [
                    'ar' => 'MANUFACTURING PILLARS // ركائز الصناعة',
                    'en' => 'MANUFACTURING PILLARS // ركائز الصناعة',
                ],
                'content' => [
                    'ar' => 'نجمع في منشآتنا بين أحدث روبوتات التشكيل المعدني، ومختبرات المحاكاة الديناميكية، وأعلى اختبارات الجودة لتقديم أنظمة ميكانيكية متوافقة مع متطلبات كود البناء السعودي.',
                    'en' => 'Our facilities combine automated metalworking robotics, aerodynamic CFD chambers, and rigorous thermal testing to deliver systems built for SBC 501 compliance.',
                ],
                'media_url' => null,
                'meta' => [
                    'bento_cards' => [
                        [
                            'image' => '/assets/about-factory.webp',
                            'badge_ar' => 'التصنيع الآلي الدقيق',
                            'badge_en' => 'Automated Robotics & CNC',
                            'title_ar' => 'خطوط إنتاج مؤتمتة وتقنيات توازن حركي فائقة',
                            'title_en' => 'Automated Production & Dynamic Balancing',
                            'desc_ar' => 'نعتمد أحدث تقنيات القص بالليزر، واللحام الآلي، والموازنة الديناميكية الدقيقة للزعانف والمحركات لضمان انعدام الاهتزاز وعمر افتراضي يتجاوز 100,000 ساعة تشغيل متواصلة.',
                            'desc_en' => 'State-of-the-art robotic cutting, CNC SUS 304 stamping, and computerized impeller balancing eliminate mechanical vibration and ensure over 100,000 continuous operating hours.',
                            'tag' => 'CNC PRECISION',
                            'cols' => 'lg:col-span-7',
                        ],
                        [
                            'image' => '/assets/about-lab.webp',
                            'badge_ar' => 'مختبر الأيروديناميكا والصوت',
                            'badge_en' => 'CFD & Acoustic Lab',
                            'title_ar' => 'محاكاة تدفق الهواء ومستويات هدوء قياسية',
                            'title_en' => 'Aerodynamic Simulation & Whisper Quiet Operation',
                            'desc_ar' => 'مختبر مجهز بأنفاق هوائية ومجسات ليزرية لاختبار الضغط الاستاتيكي وحساب تدفق الهواء بدقة متناهية، مع عزل صوتي متقدم يضمن مستويات ضجيج أقل من 22 ديسيبل.',
                            'desc_en' => 'Specialized wind-tunnel testing and laser sensors calibrate static pressure and acoustic performance, maintaining whisper-quiet operation under 22dB.',
                            'tag' => 'NOISE < 22dB',
                            'cols' => 'lg:col-span-5',
                        ],
                        [
                            'image' => '/assets/about-quality.webp',
                            'badge_ar' => 'الجودة والاعتماد القياسي',
                            'badge_en' => 'SASO & ISO 9001 Standards',
                            'title_ar' => 'اختبارات حرارية وهيدروليكية صارمة',
                            'title_en' => 'Rigorous Thermal & Hydrostatic Testing',
                            'desc_ar' => 'تخضع كافة الوحدات لاختبارات تحمل درجات الحرارة القاسية حتى 55° مئوية، واختبارات ضغط هيدروليكي تصل إلى 10 بار للمضخات وأنظمة معالجة وتدفق المياه.',
                            'desc_en' => 'Every unit undergoes 55°C extreme heat endurance tests and 10-bar hydrostatic pressure verification, meeting stringent SASO and Gulf market standards.',
                            'tag' => '10-BAR CERTIFIED',
                            'cols' => 'lg:col-span-5',
                        ],
                        [
                            'image' => '/assets/about-warehouse.webp',
                            'badge_ar' => 'سلسلة التوريد الوطنية',
                            'badge_en' => 'Strategic Supply Chain',
                            'title_ar' => 'مستودعات مركزية تضمن التوريد الفوري للمشاريع',
                            'title_en' => 'Central Warehouses Delivering Within 48 Hours',
                            'desc_ar' => 'أكثر من 25,000 متر مربع من المساحات التخزينية في الرياض وجدة والدمام تضمن توفير مخزون استراتيجي دائم وتسليم الطلبيات الكبرى خلال 48 ساعة فقط.',
                            'desc_en' => 'Over 25,000 m² of dedicated logistics hubs across Riyadh, Jeddah, and Dammam guarantee continuous buffer stock and fast 48-hour delivery to major project sites.',
                            'tag' => '48H DISPATCH',
                            'cols' => 'lg:col-span-7',
                        ],
                    ],
                ],
                'sort_order' => 4,
                'is_active' => true,
            ],

            // 10c. about_manufacturing
            [
                'page' => 'about',
                'section_key' => 'about_manufacturing',
                'title' => [
                    'ar' => 'عقدان من الابتكار المستمر والتطور الصناعي',
                    'en' => 'Two Decades of Continuous Engineering Milestones',
                ],
                'subtitle' => [
                    'ar' => 'OUR MILESTONES // محطات الإنجاز',
                    'en' => 'OUR MILESTONES // محطات الإنجاز',
                ],
                'content' => [
                    'ar' => 'رحلة متواصلة من التطوير والتوسع لتلبية احتياجات أضخم المشاريع الإنشائية في المملكة العربية السعودية.',
                    'en' => 'A steady journey of expanding capacity and engineering prowess across the Kingdom of Saudi Arabia.',
                ],
                'media_url' => '/assets/about-factory.webp',
                'meta' => [
                    'timeline' => [
                        [
                            'year' => '2006',
                            'title_ar' => 'التأسيس والانطلاقة الصناعية',
                            'title_en' => 'Foundation & First Production Line',
                            'desc_ar' => 'تدشين أول مصنع متخصص في أنظمة التهوية الميكانيكية بالمدينة الصناعية الثانية بالدمام.',
                            'desc_en' => 'Inauguration of the first mechanical ventilation production facility in 2nd Industrial City, Dammam.',
                            'icon' => 'factory',
                        ],
                        [
                            'year' => '2012',
                            'title_ar' => 'توسيع أنظمة تدفق المياه والستانلس ستيل',
                            'title_en' => 'Plumbing & Stainless Steel 304 Systems',
                            'desc_ar' => 'إطلاق خط صفايات ومجاري المياه المقاومة للملوحة من الستانلس ستيل 304 المعالج كيميائياً.',
                            'desc_en' => 'Launch of chemical-grade SUS 304 stainless steel floor drains and linear shower channels.',
                            'icon' => 'water_drop',
                        ],
                        [
                            'year' => '2018',
                            'title_ar' => 'الاعتماد في المشاريع الكبرى والمستشفيات',
                            'title_en' => 'Mega Projects & Healthcare Accreditations',
                            'desc_ar' => 'اعتماد منتجات HEX رسمياً في مشروعات الأبراج السكنية ومجمعات الرعاية الصحية والمطارات.',
                            'desc_en' => 'Official specification and installation in landmark healthcare complexes, commercial towers, and airports.',
                            'icon' => 'domain_add',
                        ],
                        [
                            'year' => '2023',
                            'title_ar' => 'إطلاق أنظمة الضخ الذكية والتدفئة الفورية',
                            'title_en' => 'Smart Inverter Pumps & Digital Heating',
                            'desc_ar' => 'تطوير مضخات الرفع الذكية العاكسة للتردد Inverter وسخانات المياه الرقمية متعددة النقاط.',
                            'desc_en' => 'Development of smart frequency inverter pressure pumps and digital multipoint instant water heaters.',
                            'icon' => 'memory',
                        ],
                        [
                            'year' => '2026+',
                            'title_ar' => 'الريادة الرقمية وحلول كود البناء السعودي',
                            'title_en' => 'Digital Engineering Suite & Vision 2030',
                            'desc_ar' => 'إطلاق حاسبة تدفق الهواء الهندسية CFM وأنظمة البناء الذكية الداعمة لمستهدفات رؤية 2030.',
                            'desc_en' => 'Release of the SBC-compliant automated CFM calculation engine and sustainable smart HVAC solutions.',
                            'icon' => 'auto_awesome',
                        ],
                    ],
                    'gallery' => [
                        '/assets/about-robotics.webp',
                        '/assets/about-lab.webp',
                        '/assets/about-factory.webp',
                        '/assets/about-warehouse.webp',
                        '/assets/about-quality.webp',
                        '/assets/about-engineering.webp',
                    ],
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],

            // 10d. about_cta
            [
                'page' => 'about',
                'section_key' => 'about_cta',
                'title' => [
                    'ar' => 'جاهز لدمج منتجات HEX الهندسية في مشروعك القادم؟',
                    'en' => 'Ready to Specify HEX Engineering Systems in Your Next Project?',
                ],
                'subtitle' => [
                    'ar' => 'GET IN TOUCH // تواصل معنا اليوم',
                    'en' => 'GET IN TOUCH // تواصل معنا اليوم',
                ],
                'content' => [
                    'ar' => 'فريقنا الهندسي جاهز لمراجعة كراسة المواصفات، وإجراء حسابات تدفق الهواء CFM، وتقديم عروض الأسعار المنافسة لمشروعك خلال 24 ساعة.',
                    'en' => 'Our MEP technical team is on standby to review your specifications, perform customized CFM airflow sizing, and submit competitive tender pricing within 24 hours.',
                ],
                'media_url' => null,
                'meta' => [
                    'cta_primary' => ['label_ar' => 'طلب استشارة هندسية وعرض سعر', 'label_en' => 'Request Consultation & Quote', 'url' => '/contact'],
                    'cta_secondary' => ['label_ar' => 'حاسبة تدفق الهواء CFM', 'label_en' => 'CFM Airflow Calculator', 'url' => '/cfm-calculator'],
                ],
                'sort_order' => 6,
                'is_active' => true,
            ],

            // ==========================================
            // 3.3 CATALOGUE PAGE (/products)
            // ==========================================

            // 11. catalogue_header
            [
                'page' => 'catalogue',
                'section_key' => 'catalogue_header',
                'title' => [
                    'ar' => 'كتالوج المنتجات والأنظمة الهندسية المعتمدة',
                    'en' => 'Certified Products and Engineering Systems',
                ],
                'subtitle' => [
                    'ar' => 'أنظمة المياه والصرف المتطورة، أنظمة التهوية الداخلية وشفاطات المطابخ، ومواد التشطيبات المتخصصة المعتمدة لكبرى المشاريع السكنية والتجارية بالمملكة.',
                    'en' => 'Advanced water and drainage systems, indoor ventilation and kitchen hoods, and specialized finishing materials certified for major projects across KSA.',
                ],
                'content' => [
                    'ar' => 'أنظمة متطورة تشمل شفاطات المجاري الدائرية، مراوح الأسطح، مضخات الإنفرتر الذكية، ومحطات التنقية المركزية المطابقة لكود البناء السعودي SBC 501.',
                    'en' => 'Engineering systems spanning inline duct fans, centrifugal roof exhausts, inverter pumps, and central water purification compliant with SBC 501.',
                ],
                'media_url' => '/assets/hero.webp',
                'meta' => [
                    'tag' => 'HEX CATALOGUE // 2026 EDITION',
                    'trust_badges' => [
                        ['icon' => 'verified_user', 'title' => 'SASO Certified', 'sub' => 'ISO 9001:2015'],
                        ['icon' => 'architecture', 'title' => 'SBC 501 / 601', 'sub' => 'Saudi Building Code'],
                        ['icon' => 'workspace_premium', 'title' => '5-Year Warranty', 'sub' => 'Immediate Replacement'],
                        ['icon' => 'local_shipping', 'title' => 'Immediate Dispatch', 'sub' => 'All KSA Regions'],
                    ],
                    'filters' => [
                        ['key' => 'all', 'label_ar' => 'جميع المنتجات', 'label_en' => 'All Products'],
                        ['key' => 'water-systems', 'label_ar' => 'أنظمة المياه', 'label_en' => 'Water Systems'],
                        ['key' => 'internal-ventilation', 'label_ar' => 'التهوية الداخلية', 'label_en' => 'Internal Ventilation'],
                        ['key' => 'kitchen-ventilation', 'label_ar' => 'شفاطات المطابخ', 'label_en' => 'Kitchen Ventilation'],
                        ['key' => 'roof-fans', 'label_ar' => 'مراوح الأسطح الصناعية', 'label_en' => 'Roof Fans'],
                    ],
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 11b. catalogue_cta
            [
                'page' => 'catalogue',
                'section_key' => 'catalogue_cta',
                'title' => [
                    'ar' => 'هل تحتاج لمواصفات هندسية خاصة بمشروعك؟',
                    'en' => 'Need Custom Engineering Specs for Your Project?',
                ],
                'subtitle' => [
                    'ar' => 'ENGINEERING MEP SUPPORT',
                    'en' => 'ENGINEERING MEP SUPPORT',
                ],
                'content' => [
                    'ar' => 'يقدم فريق مهندسي HEX دراسات تدفق الهواء وحسابات الضغط الهيدروليكي وجداول الكميات للمشاريع الكبرى مجاناً.',
                    'en' => 'The HEX engineering team provides complimentary airflow simulations, hydraulic pressure calculations, and BOQ schedules for major contractors and consultants.',
                ],
                'media_url' => null,
                'meta' => [
                    'badge' => 'ENGINEERING MEP SUPPORT',
                    'cta_primary' => ['label_ar' => 'طلب استشارة هندسية', 'label_en' => 'Request Engineering Consultation', 'url' => '/contact'],
                    'cta_secondary' => ['label_ar' => 'حاسبة CFM', 'label_en' => 'CFM Calculator', 'url' => '/cfm-calculator'],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // ==========================================
            // 3.4 PROJECTS PAGE (/projects)
            // ==========================================

            // 12. projects_hero
            [
                'page' => 'projects',
                'section_key' => 'projects_hero',
                'title' => [
                    'ar' => 'حلول هندسية معتمدة لكبرى مشاريع المملكة',
                    'en' => 'Certified Engineering Solutions for Major KSA Projects',
                ],
                'subtitle' => [
                    'ar' => 'أكثر من 1,500 منشأة ومجمع نوعي في الرياض، جدة، الدمام، ونيوم، مدعومة باعتمادات المكاتب الاستشارية الكبرى وكود البناء السعودي (SBC 501) مع ضمان الاستبدال الفوري لمدة 5 سنوات.',
                    'en' => 'Over 1,500 prestigious installations across Riyadh, Jeddah, Dammam, and NEOM, backed by top engineering consultant approvals, SBC 501 compliance, and 5-year immediate replacement warranties.',
                ],
                'content' => [
                    'ar' => 'من مجمعات الفلل السكنية الكبرى إلى مشاريع البنية التحتية، تلعب أنظمة HEX دوراً أساسياً في كفاءة وموثوقية المشاريع التنموية الكبرى في المملكة.',
                    'en' => 'From mega residential compounds to premier national infrastructure, HEX engineering systems provide proven long-term reliability.',
                ],
                'media_url' => '/assets/about-robotics.webp',
                'meta' => [
                    'tag' => 'PROJECTS & ACCREDITATIONS // KSA VISION 2030',
                    'breadcrumb_label_ar' => 'المشاريع والاعتمادات',
                    'breadcrumb_label_en' => 'Projects & Accreditations',
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 13. projects_sectors_grid
            [
                'page' => 'projects',
                'section_key' => 'projects_sectors_grid',
                'title' => [
                    'ar' => 'القطاعات الهندسية المتخصصة لأنظمة HEX',
                    'en' => 'Specialized Engineering Sectors for HEX Systems',
                ],
                'subtitle' => [
                    'ar' => 'SECTOR SPECIFIC SOLUTIONS',
                    'en' => 'SECTOR SPECIFIC SOLUTIONS',
                ],
                'content' => [
                    'ar' => 'نصمم ونورد معدات متكاملة مصممة خصيصاً لمتطلبات كل قطاع من درجات الحرارة والأحمال الهيدروليكية.',
                    'en' => 'We engineer and supply integrated equipment tailored to the unique thermal and hydraulic requirements of each sector.',
                ],
                'media_url' => null,
                'meta' => [
                    'sectors' => [
                        [
                            'id' => 'residential',
                            'tag' => 'RESIDENTIAL',
                            'metric' => 'WHISPER QUIET < 22 dB',
                            'title_ar' => 'المشاريع السكنية الفاخرة والقصور',
                            'title_en' => 'Luxury Residential Compounds & Villas',
                            'desc_ar' => 'تطبيق أنظمة التهوية المخفية فائقة الهدوء (HEX Inline Duct) ومضخات ضغط المياه الذكية بتقنية VFD، وصفايات الستانلس ستيل 304 المقاومة للتآكل في الفلل والقصور والمجمعات السكنية الراقية.',
                            'desc_en' => 'Concealed whisper-quiet inline duct ventilation (< 22 dB), smart VFD booster pumps, and 304 stainless steel linear drains engineered for luxury villas, towers, and private compounds.',
                            'image' => '/assets/ventilation.webp',
                            'icon' => 'villa',
                            'stats_ar' => 'أكثر من 750 فيلا ومجمع سكني',
                            'stats_en' => '750+ Luxury Villas & Compounds',
                            'systems' => [
                                ['ar' => 'مراوح مجاري HEX INLINE PRO', 'en' => 'HEX Inline Pro Ducted Fans'],
                                ['ar' => 'مضخات VFD ذات التردد المتغير', 'en' => 'Smart Inverter Water Pumps'],
                                ['ar' => 'صفايات ستانلس 304 غير قابلة للصدأ', 'en' => 'SUS 304 Architectural Drains'],
                            ],
                        ],
                        [
                            'id' => 'commercial',
                            'tag' => 'COMMERCIAL',
                            'metric' => 'UP TO 1,200 CFM',
                            'title_ar' => 'المجمعات التجارية وسلاسل المطاعم',
                            'title_en' => 'Commercial Plazas & Restaurant Chains',
                            'desc_ar' => 'شفاطات المطابخ الاحترافية HEX HOOD بحساسات الحركة والتحكم الذكي، ومراوح تفريغ الهواء عالية الكفاءة للمطابخ المركزية، الفنادق، ومطاعم المجمعات التجارية الكبرى.',
                            'desc_en' => 'High-suction HEX HOOD extraction canopies with gesture sensors and dynamic air evacuation fans tailored for commercial kitchens, food plazas, and hospitality dining.',
                            'image' => '/assets/hood-premium.webp',
                            'icon' => 'storefront',
                            'stats_ar' => 'أكثر من 420 مطبخاً وتطبيقاً تجارياً',
                            'stats_en' => '420+ Commercial Kitchens',
                            'systems' => [
                                ['ar' => 'شفاطات HEX HOOD KH9035L الذكية', 'en' => 'HEX Hood KH9035L Smart Canopies'],
                                ['ar' => 'أنظمة طرد الأبخرة والدهون المركزة', 'en' => 'Grease & Vapor Extraction'],
                                ['ar' => 'عوازل صوتية لبيئات العمل الهادئة', 'en' => 'Acoustic Sound Attenuators'],
                            ],
                        ],
                        [
                            'id' => 'industrial',
                            'tag' => 'HEAVY INDUSTRIAL',
                            'metric' => 'UP TO 1,850 CFM',
                            'title_ar' => 'المنشآت الصناعية والمستودعات الكبرى',
                            'title_en' => 'Industrial Plants & Logistics Warehouses',
                            'desc_ar' => 'مراوح الأسطح الطاردة المركزية ومراوح التفريغ الرأسي HEX RAPTOR & TORNADO المصممة للأحمال التشغيلية الشاقة، المصانع الكيميائية ومستودعات مدن هيئة (مدن) الصناعية.',
                            'desc_en' => 'Heavy-duty centrifugal roof cowls and high-capacity vertical discharge ventilators (HEX RAPTOR & TORNADO) engineered for continuous duty in factory environments and MODON industrial cities.',
                            'image' => '/assets/fan-raptor.webp',
                            'icon' => 'factory',
                            'stats_ar' => 'أكثر من 180 مصنعاً ومستودعاً لوجستياً',
                            'stats_en' => '180+ Industrial Facilities',
                            'systems' => [
                                ['ar' => 'مراوح أسطح طاردة مركزية HEX RAPTOR', 'en' => 'HEX Raptor Centrifugal Cowls'],
                                ['ar' => 'مراوح التفريغ الرأسي TORNADO', 'en' => 'Tornado Vertical Discharge Fans'],
                                ['ar' => 'محركات معزولة ومقاومة للأحمال الحرارية', 'en' => 'Thermal & Dust Proof Motors'],
                            ],
                        ],
                        [
                            'id' => 'hospitality',
                            'tag' => 'HOSPITALITY',
                            'metric' => 'SBC 501 / SASO',
                            'title_ar' => 'مشاريع البنية التحتية والفنادق العالمية',
                            'title_en' => 'Mega Infrastructure & Hospitality Towers',
                            'desc_ar' => 'محطات تنقية مياه مركزية متعددة المراحل وأنظمة إدارة مياه الصرف بأعلى موثوقية هيدروليكية معتمدة لكبرى الفنادق والأبراج السكنية ومشاريع رؤية 2030.',
                            'desc_en' => 'Central multi-stage water filtration plants, pressure balance boosters, and high-flow drainage engineering approved for flagship hotels and Saudi Vision 2030 giga-projects.',
                            'image' => '/assets/filter.webp',
                            'icon' => 'apartment',
                            'stats_ar' => 'أكثر من 150 مشروع بنية تحتية وفندقي',
                            'stats_en' => '150+ Hospitality & Infrastructure',
                            'systems' => [
                                ['ar' => 'فلاتر تنقية مركزية نانوية متطورة', 'en' => 'Multi-Stage Nano Filtration'],
                                ['ar' => 'أنظمة رفع هيدروليكي متعددة الأطوار', 'en' => 'High-Pressure Pumping Arrays'],
                                ['ar' => 'اعتمادات معهد ومختبرات SASO', 'en' => 'SASO Certified Test Standards'],
                            ],
                        ],
                    ],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 14. projects_reference_clients
            [
                'page' => 'projects',
                'section_key' => 'projects_reference_clients',
                'title' => [
                    'ar' => 'ثقة كبرى المشاريع الوطنية والجهات الرائدة',
                    'en' => 'Trusted by Mega National Projects & Leading Entities',
                ],
                'subtitle' => [
                    'ar' => 'شركاء النجاح في مسيرة البناء السعودي',
                    'en' => 'Partners in Saudi Architectural Evolution',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'clients' => ['NEOM Projects', 'Riyadh Metro', 'Red Sea Global', 'Qiddiya', 'ROSHN'],
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],

            // 14b. projects_landmarks
            [
                'page' => 'projects',
                'section_key' => 'projects_landmarks',
                'title' => [
                    'ar' => 'معالم ومشاريع عملاقة تعتمد أنظمة HEX',
                    'en' => 'Iconic Saudi Landmarks Powered by HEX',
                ],
                'subtitle' => [
                    'ar' => 'FEATURED LANDMARKS',
                    'en' => 'FEATURED LANDMARKS',
                ],
                'content' => [
                    'ar' => 'توريد وتطبيق أنظمة HEX للتهوية الميكانيكية وتدفق المياه في مجمعات نيوم، قطار الرياض، وجهة البحر الأحمر، ومجتمعات روشن والدرعية.',
                    'en' => 'HEX ducted inline ventilation, centrifugal roof ventilators, and water pumping arrays approved for NEOM, Riyadh Metro, Red Sea Global, and ROSHN.',
                ],
                'media_url' => null,
                'meta' => [
                    'landmarks' => [
                        [
                            'name_ar' => 'مجمعات نيوم السكنية المستقبلية',
                            'name_en' => 'NEOM Future Living Residential Complexes',
                            'location_ar' => 'نيوم، المملكة العربية السعودية',
                            'location_en' => 'NEOM, Kingdom of Saudi Arabia',
                            'badge' => 'GIGA PROJECT',
                            'icon' => 'domain',
                            'systems_ar' => 'أنظمة تهوية مجاري مخفية صامتة ومضخات رفع ذكية',
                            'systems_en' => 'Ultra-silent inline ventilation & smart inverter water pumps',
                        ],
                        [
                            'name_ar' => 'محطات ومرافق قطار الرياض',
                            'name_en' => 'Riyadh Metro Stations & Service Hubs',
                            'location_ar' => 'الرياض، المملكة العربية السعودية',
                            'location_en' => 'Riyadh, Kingdom of Saudi Arabia',
                            'badge' => 'INFRASTRUCTURE',
                            'icon' => 'subway',
                            'systems_ar' => 'مراوح طرد مركزي صناعية ثقيلة لمجاري ومرافق التفريغ',
                            'systems_en' => 'Heavy-duty centrifugal roof & exhaust air evacuators',
                        ],
                        [
                            'name_ar' => 'منتجعات وجهة البحر الأحمر الفاخرة',
                            'name_en' => 'Red Sea Global Luxury Resorts & Villas',
                            'location_ar' => 'وجهة البحر الأحمر، المملكة العربية السعودية',
                            'location_en' => 'Red Sea Destination, KSA',
                            'badge' => 'LUXURY HOSPITALITY',
                            'icon' => 'hotel',
                            'systems_ar' => 'محطات معالجة مياه متعددة المراحل وصفايات مقاومة للأملاح 304',
                            'systems_en' => 'Central water purification arrays & marine-grade 304 drains',
                        ],
                        [
                            'name_ar' => 'مجتمعات روشن وتطويرات الدرعية',
                            'name_en' => 'ROSHN Communities & Diriyah Development',
                            'location_ar' => 'الرياض، المملكة العربية السعودية',
                            'location_en' => 'Riyadh, Kingdom of Saudi Arabia',
                            'badge' => 'MASTER DEVELOPMENT',
                            'icon' => 'location_city',
                            'systems_ar' => 'حلول تهوية متوافقة مع كود البناء السعودي SBC 501',
                            'systems_en' => 'SBC 501 compliant ducted ventilation and kitchen extraction',
                        ],
                    ],
                ],
                'sort_order' => 4,
                'is_active' => true,
            ],

            // 14c. projects_trust_metrics
            [
                'page' => 'projects',
                'section_key' => 'projects_trust_metrics',
                'title' => [
                    'ar' => 'أرقام وإحصائيات الاعتماد الهندسي بالمملكة',
                    'en' => 'HEX Engineering Submittal & Accreditation Benchmarks',
                ],
                'subtitle' => [
                    'ar' => 'سجل إنجاز موثق لدى الاستشاريين والمطورين',
                    'en' => 'Documented track record with premier MEP consultants and developers',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'metrics' => [
                        ['value' => '+1,500', 'label_ar' => 'مشروع هندسي معتمد', 'label_en' => 'Accredited Projects in KSA', 'icon' => 'verified'],
                        ['value' => 'SBC 501', 'label_ar' => 'مطابق لكود البناء السعودي', 'label_en' => 'Saudi Building Code Compliant', 'icon' => 'fact_check'],
                        ['value' => '5 YEARS', 'label_ar' => 'استبدال فوري دون انتظار', 'label_en' => 'Direct Showroom Replacement', 'icon' => 'workspace_premium'],
                        ['value' => '24 HOURS', 'label_ar' => 'دراسة هندسية وجداول BOQ', 'label_en' => 'Fast Turnaround BOQ Review', 'icon' => 'bolt'],
                    ],
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],

            // 14d. projects_cta
            [
                'page' => 'projects',
                'section_key' => 'projects_cta',
                'title' => [
                    'ar' => 'هل تعمل على إعداد كراسة مواصفات أو جدول كميات (BOQ) لمشروعك؟',
                    'en' => 'Preparing Project Specifications or BOQ Schedule?',
                ],
                'subtitle' => [
                    'ar' => 'ENGINEERING SUBMITTALS // CAD & BIM',
                    'en' => 'ENGINEERING SUBMITTALS // CAD & BIM',
                ],
                'content' => [
                    'ar' => 'يساعدك مهندسو المشاريع في HEX في حساب تدفق الهواء، ضغوط المضخات الاستاتيكية، وتوفير نماذج CAD و Revit BIM المعتمدة خلال 24 ساعة.',
                    'en' => 'HEX project engineers assist MEP consultants with airflow sizing, static pressure loss calculations, and certified CAD/BIM Revit families within 24 hours.',
                ],
                'media_url' => null,
                'meta' => [
                    'badge' => 'ENGINEERING SUBMITTALS // CAD & BIM',
                    'cta_primary' => ['label_ar' => 'احجز استشارة مشروع مجانية', 'label_en' => 'Book Free Project Consultation', 'url' => '/contact'],
                    'cta_secondary' => ['label_ar' => 'حساب CFM للمشروع', 'label_en' => 'Calculate Project CFM', 'url' => '/cfm-calculator'],
                ],
                'sort_order' => 6,
                'is_active' => true,
            ],

            // ==========================================
            // 3.5 CFM CALCULATOR PAGE (/cfm-calculator)
            // ==========================================

            // 15. calculator_hero
            [
                'page' => 'cfm_calculator',
                'section_key' => 'calculator_hero',
                'title' => [
                    'ar' => 'حاسبة تدفق الهواء الموصى بها (CFM Calculator)',
                    'en' => 'Recommended Airflow Calculator (CFM Calculator)',
                ],
                'subtitle' => [
                    'ar' => 'أداة هندسية تفاعلية لحساب سعة السحب والتهوية الميكانيكية بالقدم المكعب في الدقيقة (CFM) وتحديد المعدات المناسبة تلقائياً لمشاريعك في المملكة العربية السعودية.',
                    'en' => 'An interactive engineering tool to calculate ventilation extraction capacity in Cubic Feet per Minute (CFM) and match the certified HEX equipment for your project.',
                ],
                'content' => [
                    'ar' => 'تعتمد هذه الأداة المعادلة القياسية المعتمدة في كود البناء السعودي SBC 501 لتحديد سعة السحب المطلوبة واقتراح الموديل الأنسب لمشروعك فورياً.',
                    'en' => 'Powered by standard Saudi Building Code SBC 501 airflow formulas to calculate exact CFM volumetric requirements and match HEX equipment instantaneously.',
                ],
                'media_url' => '/assets/about-lab.webp',
                'meta' => [
                    'tag' => 'SAUDI BUILDING CODE SBC 501',
                    'metrics' => [
                        [
                            'title' => 'CFM Accuracy',
                            'sub' => 'Certified Calculation',
                            'icon' => 'speed',
                            'color' => 'text-secondary',
                        ],
                        [
                            'title' => 'Saudi Code',
                            'sub' => 'SBC 501 Mechanical',
                            'icon' => 'verified',
                            'color' => 'text-primary',
                        ],
                        [
                            'title' => 'Acoustic Sizing',
                            'sub' => 'Acoustic Attenuation',
                            'icon' => 'volume_down',
                            'color' => 'text-secondary',
                        ],
                        [
                            'title' => 'HEX Match',
                            'sub' => 'Direct Model Selection',
                            'icon' => 'inventory_2',
                            'color' => 'text-primary',
                        ],
                    ],
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 16. calculator_engine_config
            [
                'page' => 'cfm_calculator',
                'section_key' => 'calculator_engine_config',
                'title' => [
                    'ar' => 'أبعاد المساحة ومعدل تجديد الهواء',
                    'en' => 'Room Dimensions & Air Exchange Rate',
                ],
                'subtitle' => [
                    'ar' => 'محرك الحسابات الهندسية // الإصدار المعتمد',
                    'en' => 'Calculation Engine // SBC 501 Pro',
                ],
                'content' => [
                    'ar' => 'أدخل قياسات المكان بالمتر وحدد طبيعة الاستخدام لحساب السعة المطلوبة بدقة.',
                    'en' => 'Enter physical room dimensions in meters and select the room type to calculate exact required CFM.',
                ],
                'media_url' => null,
                'meta' => [
                    'products' => [
                        [
                            'name' => 'AHS90',
                            'nameAr' => 'مروحة سقف مخفية فائقة الهدوء HEX AHS 90',
                            'nameEn' => 'HEX AHS 90 Ultra-Quiet Inline Ceiling Fan',
                            'min' => 0,
                            'max' => 100,
                            'capacityTextAr' => 'قدرة سحب حتى 100 CFM',
                            'capacityTextEn' => 'Extraction capacity up to 100 CFM',
                            'noiseAr' => 'مستوى صوت منخفض فائق الهدوء',
                            'noiseEn' => 'Ultra-silent quiet operation',
                            'image' => '/assets/ventilation.webp',
                            'productSlug' => 'hexfan-ceiling-fans',
                            'storeUrl' => 'https://alhulafa.com/ar/qQVXDmV',
                            'descriptionAr' => 'خيار مثالي لدورات المياه الصغيرة والمتوسطة والغرف المغلقة.',
                            'descriptionEn' => 'Ideal for powder rooms, compact bathrooms, and small enclosed spaces.',
                        ],
                        [
                            'name' => 'AHS120',
                            'nameAr' => 'مروحة سقف مخفية HEX AHS 120 (الأكثر مبيعاً)',
                            'nameEn' => 'HEX AHS 120 Inline Ceiling Fan (Best Seller)',
                            'min' => 101,
                            'max' => 140,
                            'capacityTextAr' => 'قدرة سحب من 101 إلى 140 CFM',
                            'capacityTextEn' => 'Extraction capacity 101 - 140 CFM',
                            'noiseAr' => 'عزل صوتي متطور • الأكثر طلباً',
                            'noiseEn' => 'Acoustic attenuation • Best seller',
                            'image' => '/assets/ventilation.webp',
                            'productSlug' => 'hexfan-ceiling-fans',
                            'storeUrl' => 'https://alhulafa.com/ar/qQVXDmV',
                            'descriptionAr' => 'الموديل الأكثر مبيعاً لدورات مياه الفلل والشقق السكنية بالمملكة.',
                            'descriptionEn' => 'The top-selling model for residential villa and apartment bathrooms across KSA.',
                        ],
                        [
                            'name' => 'AHS160',
                            'nameAr' => 'مروحة سقف مخفية عالية السحب HEX AHS 160',
                            'nameEn' => 'HEX AHS 160 High-Flow Inline Ceiling Fan',
                            'min' => 141,
                            'max' => 200,
                            'capacityTextAr' => 'قدرة سحب من 141 إلى 200 CFM',
                            'capacityTextEn' => 'Extraction capacity 141 - 200 CFM',
                            'noiseAr' => 'سحب مستمر مع كتم صوتي متقدم',
                            'noiseEn' => 'Continuous flow with acoustic damping',
                            'image' => '/assets/ventilation.webp',
                            'productSlug' => 'hexfan-ceiling-fans',
                            'storeUrl' => 'https://alhulafa.com/ar/qQVXDmV',
                            'descriptionAr' => 'مثالية لدورات المياه الكبيرة، والمطابخ الصغيرة التحضيرية.',
                            'descriptionEn' => 'Engineered for master bathrooms, laundry rooms, and kitchenettes.',
                        ],
                        [
                            'name' => 'AHS242',
                            'nameAr' => 'مروحة سقف كبيرة ثنائية السرعة HEX AHS 242',
                            'nameEn' => 'HEX AHS 242 Dual-Speed High Capacity Fan',
                            'min' => 201,
                            'max' => 300,
                            'capacityTextAr' => 'قدرة سحب من 201 إلى 300 CFM',
                            'capacityTextEn' => 'Extraction capacity 201 - 300 CFM',
                            'noiseAr' => 'ثنائية السرعة • ضغط استاتيكي عالي للمجاري الطويلة',
                            'noiseEn' => 'Dual speed • High static pressure for long duct runs',
                            'image' => '/assets/ventilation.webp',
                            'productSlug' => 'hexfan-ceiling-fans',
                            'storeUrl' => 'https://alhulafa.com/ar/qQVXDmV',
                            'descriptionAr' => 'ملائمة للمطابخ المنزلية، وصالات الطعام، والمساحات ذات مسارات الدكت الطويلة.',
                            'descriptionEn' => 'Perfect for domestic kitchens, dining rooms, and extended ductwork layouts.',
                        ],
                        [
                            'name' => 'AHS360',
                            'nameAr' => 'مروحة سقف فائقة السحب HEX AHS 360',
                            'nameEn' => 'HEX AHS 360 Ultra High-Airflow Ceiling Fan',
                            'min' => 301,
                            'max' => 700,
                            'capacityTextAr' => 'قدرة سحب فائقة من 301 إلى 700 CFM',
                            'capacityTextEn' => 'High-volume airflow 301 - 700 CFM',
                            'noiseAr' => 'أقصى تدفق هوائي للأسقف المستعارة مع محرك نحاسي متين',
                            'noiseEn' => 'Max airflow for suspended ceilings with pure copper motor',
                            'image' => '/assets/ventilation.webp',
                            'productSlug' => 'hexfan-ceiling-fans',
                            'storeUrl' => 'https://alhulafa.com/ar/qQVXDmV',
                            'descriptionAr' => 'مناسبة للمطابخ الواسعة، والمشاغل، ومرافق الضيافة التي تتطلب سحباً قوياً وسريعاً.',
                            'descriptionEn' => 'Designed for spacious open kitchens, hospitality pantries, and intense extraction.',
                        ],
                        [
                            'name' => 'HEX TORNADO 1300',
                            'nameAr' => 'مروحة طرد رأسي علوية للأسطح HEX TORNADO 1300',
                            'nameEn' => 'HEX TORNADO 1300 Rooftop Heavy-Duty Exhaust Fan',
                            'min' => 701,
                            'max' => 1500,
                            'capacityTextAr' => 'قدرة سحب خارقة من 701 إلى 1,500 CFM',
                            'capacityTextEn' => 'Extreme high-velocity 701 - 1,500 CFM',
                            'noiseAr' => 'طرد رأسي صناعي للأسطح مقاوم للشحوم والحرارة العالية',
                            'noiseEn' => 'Commercial rooftop vertical discharge, grease and heat rated',
                            'image' => '/assets/fan-tornado.webp',
                            'productSlug' => 'hex-roof-fans',
                            'storeUrl' => 'https://alhulafa.com/ar/OyqbmGw',
                            'descriptionAr' => 'حل معتمد لمطابخ المطاعم والمطابخ المركزية وشواء اللحوم وتفريغ الهواء على الأسطح.',
                            'descriptionEn' => 'Certified for restaurant kitchens, central catering hoods, and commercial rooftop exhaust.',
                        ],
                    ],
                    'presets' => [
                        ['label_ar' => 'مطبخ منزلي (4×3×3م)', 'label_en' => 'Home Kitchen (4×3×3m)', 'l' => 4.0, 'w' => 3.0, 'h' => 3.0, 'u' => 18],
                        ['label_ar' => 'مطبخ مطعم (6×5×3.5م)', 'label_en' => 'Restaurant (6×5×3.5m)', 'l' => 6.0, 'w' => 5.0, 'h' => 3.5, 'u' => 25],
                        ['label_ar' => 'حمام رئيسي (3×2.5×2.8م)', 'label_en' => 'Master Bath (3×2.5×2.8m)', 'l' => 3.0, 'w' => 2.5, 'h' => 2.8, 'u' => 12],
                        ['label_ar' => 'مكتب (8×6×3م)', 'label_en' => 'Office Space (8×6×3m)', 'l' => 8.0, 'w' => 6.0, 'h' => 3.0, 'u' => 8],
                    ],
                    'ach_options' => [
                        ['ach' => 18, 'ar' => 'مطبخ منزلي أو تجاري (18 دورة في الساعة - SBC 501)', 'en' => 'Residential or Commercial Kitchen (18 ACH - SBC 501)'],
                        ['ach' => 12, 'ar' => 'دورات مياه رئيسية ومجمعات (12 دورة في الساعة)', 'en' => 'Restrooms & Public Washrooms (12 ACH)'],
                        ['ach' => 8, 'ar' => 'مكاتب تجارية وصالات استقبال (8 دورات في الساعة)', 'en' => 'Commercial Offices & Reception Halls (8 ACH)'],
                        ['ach' => 10, 'ar' => 'مستودعات وورش صناعية خفيفة (10 دورات في الساعة)', 'en' => 'Light Warehouses & Workshops (10 ACH)'],
                        ['ach' => 25, 'ar' => 'مطابخ مطاعم مركزية وشواء مكثف (25 دورة في الساعة)', 'en' => 'Heavy Restaurant Kitchens & Grills (25 ACH)'],
                    ],
                    'formula_label' => 'CFM = (Vol m³ × 35.315 × ACH) ÷ 60',
                    'compliance_label' => 'SBC 501 APPROVED',
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 16b. calculator_steps
            [
                'page' => 'cfm_calculator',
                'section_key' => 'calculator_steps',
                'title' => [
                    'ar' => 'كيف يتم حساب معدل تدفق الهواء وتجديده؟',
                    'en' => 'How is CFM and Airflow Exchange Calculated?',
                ],
                'subtitle' => [
                    'ar' => 'دليل المعايير الهندسية',
                    'en' => 'Engineering Reference Guide',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'steps' => [
                        [
                            'num' => '1',
                            'icon' => 'straighten',
                            'title_ar' => '1. حساب الحجم الكلي (Volume)',
                            'title_en' => '1. Total Volume (m³)',
                            'desc_ar' => 'يتم ضرب الطول × العرض × الارتفاع للحصول على الحجم الكلي بالمتر المكعب، ثم تحويله إلى أقدام مكعبة (1 م³ = 35.315 قدم³).',
                            'desc_en' => 'Length × Width × Height gives net room volume in cubic meters, converted to cubic feet (1 m³ = 35.315 cu ft).',
                        ],
                        [
                            'num' => '2',
                            'icon' => 'sync',
                            'title_ar' => '2. معدل التجديد بالساعة (ACH)',
                            'title_en' => '2. Air Changes Per Hour (ACH)',
                            'desc_ar' => 'يحدد كود SBC 501 عدد مرات تبديل هواء الغرفة بالكامل في الساعة حسب النشاط (المطابخ 15-25 دورة، دورات المياه 10-15 دورة).',
                            'desc_en' => 'SBC 501 prescribes how many times room air must be refreshed hourly based on occupancy (Kitchens 15–25 ACH, Bathrooms 10–15 ACH).',
                        ],
                        [
                            'num' => '3',
                            'icon' => 'cyclone',
                            'title_ar' => '3. حساب قدرة السحب (CFM)',
                            'title_en' => '3. Required Airflow (CFM)',
                            'desc_ar' => 'تُحسب بالصيغة: CFM = (الحجم بالقدم المكعب × عدد الدورات بالساعة) ÷ 60 دقيقة. ويُراعى فواقد الضغط الاستاتيكي في مجاري الهواء.',
                            'desc_en' => 'Formula: CFM = (Volume in cu ft × ACH) ÷ 60 minutes. Static pressure resistance in ducts is accounted for when selecting models.',
                        ],
                    ],
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],

            // 16c. calculator_faq
            [
                'page' => 'cfm_calculator',
                'section_key' => 'calculator_faq',
                'title' => [
                    'ar' => 'الأسئلة الشائعة حول حسابات تدفق الهواء CFM',
                    'en' => 'Airflow Sizing & CFM Engineering FAQ',
                ],
                'subtitle' => [
                    'ar' => 'إرشادات عملية للمهندسين والمقاولين',
                    'en' => 'Practical Guidelines for MEP Consultants & Contractors',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'faqs' => [
                        [
                            'q_ar' => 'ما هو CFM وكيف يؤثر على اختيار المروحة؟',
                            'q_en' => 'What is CFM and how does it determine fan selection?',
                            'a_ar' => 'CFM (قدم مكعب في الدقيقة) هو معيار قياس حجم الهواء المسحوب. كلما زادت مساحة الغرفة ومعدل تجديد الهواء ACH، زادت الحاجة إلى سعة CFM أعلى.',
                            'a_en' => 'CFM measures volumetric airflow rate. Larger space volumes and higher air changes per hour (ACH) mandate higher CFM blower ratings.',
                        ],
                        [
                            'q_ar' => 'ما الفرق بين تدفق الهواء والضغط الاستاتيكي (Pa)؟',
                            'q_en' => 'What is the difference between CFM and Static Pressure (Pa)?',
                            'a_ar' => 'الضغط الاستاتيكي يقيس قدرة المروحة على دفع الهواء والتغلب على مقاومة الاحتكاك في مجاري الهواء الطويلة دون انخفاض في تدفق الهواء.',
                            'a_en' => 'Static pressure measures a fan\'s ability to overcome frictional resistance in ductwork layouts without losing airflow capacity.',
                        ],
                        [
                            'q_ar' => 'كيف أختار بين شفاط سقف عادي ومروحة مجاري مخفية؟',
                            'q_en' => 'How to choose between ceiling fan and inline ducted fan?',
                            'a_ar' => 'مراوح المجاري المخفية (Inline Duct) توفر هدوءاً فائقاً لأن المحرك يكون معزولاً داخل الجبس أو السقف المستعار بعيداً عن منطقة الاستخدام.',
                            'a_en' => 'Inline ducted fans place the motor remotely above false ceilings, dramatically cutting perceived acoustic noise in the occupied space.',
                        ],
                    ],
                ],
                'sort_order' => 4,
                'is_active' => true,
            ],

            // 16d. calculator_cta
            [
                'page' => 'cfm_calculator',
                'section_key' => 'calculator_cta',
                'title' => [
                    'ar' => 'هل ترغب في تصفح جميع المنتجات والأنظمة؟',
                    'en' => 'Want to explore all certified equipment?',
                ],
                'subtitle' => [
                    'ar' => 'تصفح كتالوج HEX الكامل لشفاطات المطابخ، مراوح الأسطح، وأنظمة المياه المعتمدة.',
                    'en' => 'Browse HEX full certified catalog for kitchen hoods, roof exhaust fans, and water systems.',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'button_text_ar' => 'تصفح المنتجات',
                    'button_text_en' => 'Browse Products',
                    'button_link' => '/products',
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],

            // ==========================================
            // 3.6 CONTACT PAGE (/contact)
            // ==========================================

            // 17. contact_hero
            [
                'page' => 'contact',
                'section_key' => 'contact_hero',
                'title' => [
                    'ar' => 'تواصل مع فريق المهندسين في HEX',
                    'en' => 'Connect with HEX Project Engineering Team',
                ],
                'subtitle' => [
                    'ar' => 'نقدم الدعم الفني لحسابات تدفق الهواء CFM، مراجعة المخططات الهندسية، واعتماد كراسات المواصفات لكبرى المشاريع في المملكة.',
                    'en' => 'We provide technical support for CFM airflow sizing, CAD review, and project submittals.',
                ],
                'content' => [
                    'ar' => 'سواء كنت تطوّر مشروعاً سكنياً خاصاً أو تدير مشروعاً تجارياً ضخماً، يقف فريق مهندسي HEX إلى جانبك من مرحلة دراسة المخططات حتى التركيب والتشغيل.',
                    'en' => 'Whether specifying a private villa or developing a multi-story commercial complex, our MEP technical engineers partner with you from design to commissioning.',
                ],
                'media_url' => '/assets/contact-hero.webp',
                'meta' => [
                    'tag' => 'ENGINEERING HOTLINE & CONSULTATION',
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 18. contact_form_config
            [
                'page' => 'contact',
                'section_key' => 'contact_form_config',
                'title' => [
                    'ar' => 'نموذج طلب الاستشارة الفنية والتسعير',
                    'en' => 'Engineering Consultation & Quote Request Form',
                ],
                'subtitle' => [
                    'ar' => 'استجابة سريعة من مهندسينا خلال 24 ساعة',
                    'en' => 'Rapid Response from our Engineers within 24 Hours',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'input_fields' => [
                        'name' => ['label_ar' => 'الاسم الكامل / المهندس أو الشركة', 'label_en' => 'Full Name / Engineer or Company'],
                        'phone' => ['label_ar' => 'رقم الجوال أو الواتساب', 'label_en' => 'Phone / WhatsApp Number'],
                        'email' => ['label_ar' => 'البريد الإلكتروني للعمل', 'label_en' => 'Work Email'],
                        'project_type' => [
                            'label_ar' => 'نوع المشروع',
                            'label_en' => 'Project Type',
                            'options' => [
                                ['value' => 'villa', 'label_ar' => 'فيلا سكنية خاصة', 'label_en' => 'Private Villa'],
                                ['value' => 'commercial', 'label_ar' => 'مجمع تجاري / مطاعم', 'label_en' => 'Commercial / Dining'],
                                ['value' => 'hospitality', 'label_ar' => 'فندقي أو سكني ضخم', 'label_en' => 'Mega Hospitality'],
                                ['value' => 'industrial', 'label_ar' => 'مستودع أو منشأة صناعية', 'label_en' => 'Industrial / Warehouse'],
                            ],
                        ],
                        'message' => ['label_ar' => 'تفاصيل المشروع والمواصفات المطلوبة', 'label_en' => 'Message & Requirements'],
                    ],
                    'submit_button' => [
                        'label_ar' => 'إرسال طلب الاستشارة والتسعيرة',
                        'label_en' => 'Submit Consultation Request',
                    ],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 19. contact_info_cards
            [
                'page' => 'contact',
                'section_key' => 'contact_info_cards',
                'title' => [
                    'ar' => 'قنوات الاتصال المباشرة ومقر الإدارة',
                    'en' => 'Direct Communication Channels & Headquarters',
                ],
                'subtitle' => [
                    'ar' => 'فريق خدمة العملاء والدعم الهندسي في خدمتك',
                    'en' => 'Engineering Customer Support at Your Service',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'cards' => [
                        [
                            'key' => 'hotline',
                            'title_ar' => 'الخط الساخن للمهندسين',
                            'title_en' => 'Engineering Hotline Phone',
                            'value' => '+966 13 800 0000',
                            'icon' => 'call',
                        ],
                        [
                            'key' => 'email',
                            'title_ar' => 'البريد الهندسي المباشر',
                            'title_en' => 'MEP Engineering Email',
                            'value' => 'info@hex.sa',
                            'icon' => 'mail',
                        ],
                        [
                            'key' => 'headquarters',
                            'title_ar' => 'المقر الرئيسي للمبيعات',
                            'title_en' => 'Headquarters Location',
                            'value_ar' => 'شارع سلمة بن كحيل، حي الشعلة، الدمام، المملكة العربية السعودية',
                            'value_en' => 'Salma bin Kuhail St, Al-Shu’lah District, Dammam, Kingdom of Saudi Arabia',
                            'icon' => 'location_on',
                        ],
                        [
                            'key' => 'working_hours',
                            'title_ar' => 'ساعات العمل الرسمية',
                            'title_en' => 'Official Working Hours',
                            'value_ar' => 'الأحد - الخميس: 8:00 ص - 6:00 م',
                            'value_en' => 'Sun - Thu: 8:00 AM - 6:00 PM',
                            'icon' => 'schedule',
                        ],
                    ],
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],

            // ==========================================
            // 3.7 ENGINEERING BULLETIN / BLOG (/blog)
            // ==========================================

            // 20. blog_hero
            [
                'page' => 'blog',
                'section_key' => 'blog_hero',
                'title' => [
                    'ar' => 'النشرة الهندسية المتخصصة في التهوية والمياه',
                    'en' => 'Specialized Engineering Bulletin in HVAC & Water',
                ],
                'subtitle' => [
                    'ar' => 'مقالات، دراسات CFD لتدفق الهواء، ودلائل فنية للمهندسين الاستشاريين والمقاولين في المملكة.',
                    'en' => 'Technical articles, CFD case studies, and code guidelines for consultants.',
                ],
                'content' => [
                    'ar' => 'نشارك أحدث الدراسات الهندسية وأفضل الممارسات لتطبيق كود البناء السعودي ومعادلات كفاءة الطاقة في البيئات الحارة.',
                    'en' => 'Sharing cutting-edge research, acoustic attenuation whitepapers, and SBC 501 compliance best practices for MEP practitioners.',
                ],
                'media_url' => '/assets/blog-hero.webp',
                'meta' => [
                    'tag' => 'ENGINEERING BULLETIN // KSA',
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // ==========================================
            // 3.8 PRIVACY POLICY (/privacy)
            // ==========================================

            // 21. privacy_page_content
            [
                'page' => 'privacy',
                'section_key' => 'privacy_page_content',
                'title' => [
                    'ar' => 'سياسة الخصوصية وشروط الاستخدام',
                    'en' => 'Privacy Policy & Terms of Use',
                ],
                'subtitle' => [
                    'ar' => 'حماية بيانات العملاء والمواصفات الهندسية',
                    'en' => 'Protecting Client Data and Engineering Drawings',
                ],
                'content' => [
                    'ar' => 'تلتزم HEX Industrial KSA بحماية سرية البيانات والمخططات الهندسية المرفوعة من قبل المكاتب الاستشارية والمطورين.',
                    'en' => 'HEX Industrial KSA is committed to protecting the confidentiality of engineering CAD submittals and customer data.',
                ],
                'media_url' => null,
                'meta' => [
                    'last_updated' => 'October 2026',
                    'sections' => [
                        [
                            'heading_ar' => 'جمع البيانات واستخدامها',
                            'heading_en' => 'Data Collection & Usage',
                            'body_ar' => 'نقوم بجمع بيانات الاتصال وتفاصيل المشروع فقط لغرض إعداد حسابات CFM، جداول الكميات، وتقديم عروض الأسعار المعتمدة.',
                            'body_en' => 'We collect contact details and project dimensions solely for sizing CFM, generating BOQ submittals, and quotation delivery.',
                        ],
                        [
                            'heading_ar' => 'سرية المخططات والتصاميم الهندسية',
                            'heading_en' => 'Engineering Drawings Confidentiality',
                            'body_ar' => 'تخضع جميع الرسومات الهندسية المرفوعة لاتفاقيات سرية صارمة ولا تتم مشاركتها مع أي طرف ثالث خارج فريق مهندسي HEX.',
                            'body_en' => 'All CAD drawings submitted for technical review remain strictly confidential within HEX engineering division.',
                        ],
                        [
                            'heading_ar' => 'ملفات تعريف الارتباط (Cookies)',
                            'heading_en' => 'Cookie Policy',
                            'body_ar' => 'نستخدم ملفات تعريف الارتباط لتحسين تجربة المستخدم وحفظ خيارات اللغة (العربية/الإنجليزية) وحفظ آخر إعدادات الحاسبة.',
                            'body_en' => 'Cookies are utilized solely to preserve locale language preferences (AR/EN) and recent CFM calculator inputs.',
                        ],
                        [
                            'heading_ar' => 'حقوق الملكية الفكرية والعلامة التجارية',
                            'heading_en' => 'Intellectual Property & Trademarks',
                            'body_ar' => 'HEX وشعارها وتصاميم المنتجات محمية بموجب أنظمة حماية الملكية الفكرية في المملكة العربية السعودية.',
                            'body_en' => 'HEX trademarks, logos, and catalog assets are protected under Saudi intellectual property laws.',
                        ],
                    ],
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // ==========================================
            // 3.9 DISTRIBUTOR PROGRAM (/distributor)
            // ==========================================

            // 22. distributor_hero
            [
                'page' => 'distributor',
                'section_key' => 'distributor_hero',
                'title' => [
                    'ar' => 'انضم إلى شبكة موزعي HEX المعتمدين في كافة مناطق المملكة',
                    'en' => 'Become an Authorized HEX Distributor & Commercial Partner Across KSA',
                ],
                'subtitle' => [
                    'ar' => 'فرص تجارية استثنائية لمعارض الأدوات الصحية ومواد البناء والمقاولات: هوامش ربحية تنافسية، أجنحة عرض ديكورية مجانية، وضمان استبدال فوري 5 سنوات يمنح عملاءك الثقة التامة.',
                    'en' => 'Exceptional commercial partnership for plumbing showrooms, MEP contractors and building supply merchants: high margins, complimentary showroom POS displays, and unconditional 5-year replacement warranty.',
                ],
                'content' => [
                    'ar' => 'نفتح آفاق التعاون مع كبرى شركات تجارة مواد البناء والتجهيزات الميكانيكية لتوزيع منتجات HEX المعتمدة في كافة مناطق المملكة ودول الخليج العربي.',
                    'en' => 'We invite premier building material suppliers and MEP trading houses to distribute HEX certified systems across KSA and GCC.',
                ],
                'media_url' => '/assets/about-warehouse.webp',
                'meta' => [
                    'tag' => 'HEX COMMERCIAL PARTNERSHIP // B2B NETWORK',
                    'subtag' => 'TERRITORY PROTECTION GUARANTEED',
                    'metrics' => [
                        [
                            'metric' => '5 Years',
                            'label_ar' => 'ضمان استبدال فوري معتمد',
                            'label_en' => 'Immediate Swap Warranty',
                            'sub_ar' => 'من المعرض مباشرة دون انتظار',
                            'sub_en' => 'Showroom counter direct',
                            'icon' => 'workspace_premium',
                        ],
                        [
                            'metric' => 'Free POS',
                            'label_ar' => 'تجهيز أجنحة العرض مجاناً',
                            'label_en' => 'Complimentary POS Stands',
                            'sub_ar' => 'وحدات تفاعلية عصرية',
                            'sub_en' => 'Modern interactive displays',
                            'icon' => 'storefront',
                        ],
                        [
                            'metric' => '24-48h',
                            'label_ar' => 'سرعة التوريد من المستودعات',
                            'label_en' => 'Rapid Factory Dispatch',
                            'sub_ar' => 'مستودعات الدمام والرياض',
                            'sub_en' => 'Central KSA Warehouses',
                            'icon' => 'local_shipping',
                        ],
                        [
                            'metric' => 'Exclusive',
                            'label_ar' => 'حماية النطاق الجغرافي',
                            'label_en' => 'Territory Protection',
                            'sub_ar' => 'عدم تضارب الموزعين',
                            'sub_en' => 'No dealer conflict',
                            'icon' => 'shield',
                        ],
                    ],
                ],
                'sort_order' => 1,
                'is_active' => true,
            ],

            // 23. distributor_showcase
            [
                'page' => 'distributor',
                'section_key' => 'distributor_showcase',
                'title' => [
                    'ar' => 'جاهزية توريد مستمرة لدعم نمو معرضك',
                    'en' => 'Reliable Supply Chain to Power Your Retail Growth',
                ],
                'subtitle' => [
                    'ar' => 'بنية لوجستية وصناعية متكاملة',
                    'en' => 'Integrated Industrial & Logistics Power',
                ],
                'content' => [
                    'ar' => 'نمتلك مستودعات مركزية ومختبرات فحص هندسية تضمن استمرارية توفر المنتجات وشحنها الفوري لكافة مناطق المملكة دون انقطاع.',
                    'en' => 'Centralized warehousing and ISO-certified testing facilities ensure uninterrupted stock availability across all Saudi territories.',
                ],
                'media_url' => null,
                'meta' => [
                    'items' => [
                        [
                            'tag' => 'Logistics Hub',
                            'image' => '/assets/about-warehouse.webp',
                            'title_ar' => 'المستودعات اللوجستية المركزية',
                            'title_en' => 'Central Distribution Hubs',
                            'desc_ar' => 'طاقة استيعابية تتسع لآلاف الوحدات الجاهزة للشحن الفوري إلى معارض الموزعين في أقل من 48 ساعة.',
                            'desc_en' => 'Expansive inventory capacity ready for immediate dispatch to partner showrooms in under 48 hours.',
                        ],
                        [
                            'tag' => 'SASO & SBC Lab',
                            'image' => '/assets/about-quality.webp',
                            'title_ar' => 'مختبرات الفحص والاعتماد SASO',
                            'title_en' => 'Certified Testing Laboratories',
                            'desc_ar' => 'فحص شامل وتدقيق هيدروليكي وكهربائي لكل دفعة إنتاج لضمان 0% عيوب مصنعية وراحة بال مطلقة لعملائك.',
                            'desc_en' => 'Zero-defect quality testing ensuring full compliance with Saudi Building Code standards and client confidence.',
                        ],
                        [
                            'tag' => 'Factory Lines',
                            'image' => '/assets/about-factory.webp',
                            'title_ar' => 'خطوط إنتاج متطورة',
                            'title_en' => 'Advanced Industrial Production',
                            'desc_ar' => 'تصنيع عالي الدقة بمواصفات ألمانية ومحركات نحاسية 100% مع صناديق مجلفنة مقاومة للتآكل والصدأ.',
                            'desc_en' => 'Precision-engineered components, 100% pure copper motors, and anti-corrosion galvanized casings.',
                        ],
                    ],
                ],
                'sort_order' => 2,
                'is_active' => true,
            ],

            // 24. distributor_benefits
            [
                'page' => 'distributor',
                'section_key' => 'distributor_benefits',
                'title' => [
                    'ar' => 'لماذا يختار أصحاب المعارض شراكة HEX؟',
                    'en' => 'Why Showroom Owners Choose HEX?',
                ],
                'subtitle' => [
                    'ar' => 'مزايا حصرية للموزعين والشركاء',
                    'en' => 'Exclusive Partner Privileges',
                ],
                'content' => [
                    'ar' => 'نموذج عمل مبني على الربحية المتبادلة، الدعم التسويقي الميداني، وحماية استثماراتك في منطقتك.',
                    'en' => 'A partnership model built on shared profitability, active showroom marketing, and territorial security.',
                ],
                'media_url' => null,
                'meta' => [
                    'benefits' => [
                        [
                            'icon' => 'trending_up',
                            'title_ar' => 'هوامش ربحية مجزية وأسعار جملة تفضيلية',
                            'title_en' => 'Lucrative Profit Margins & Wholesale Pricing',
                            'desc_ar' => 'باقات تسعير مصممة خصيصاً للموزعين المعتمدين تتيح لك تحقيق أعلى عائد استثماري لكل متر مربع في معرضك.',
                            'desc_en' => 'Tiered wholesale pricing that maximizes profitability per square meter of your retail floor.',
                        ],
                        [
                            'icon' => 'verified_user',
                            'title_ar' => 'ضمان استبدال فوري 5 سنوات من المعرض',
                            'title_en' => '5-Year Showroom Direct Replacement',
                            'desc_ar' => 'لا نطلب إرسال القطع للصيانة أو الانتظار؛ يستبدل المعرض القطعة فوراً للعميل وتُعوض من HEX فوراً.',
                            'desc_en' => 'Zero hassle replacement: exchange on the spot at your counter, backed immediately by HEX inventory.',
                        ],
                        [
                            'icon' => 'store',
                            'title_ar' => 'تجهيز أجنحة العرض وستاندات الديكور مجاناً',
                            'title_en' => 'Free Interactive Showroom POS Displays',
                            'desc_ar' => 'فريق HEX الميداني يقوم بتركيب منصات عرض مضاءة وتفاعلية تعرض عملياً قوة السحب ومزايا المنتجات.',
                            'desc_en' => 'Professional illuminated demo stands installed by our team to captivate visiting homeowners and consultants.',
                        ],
                        [
                            'icon' => 'share_location',
                            'title_ar' => 'توجيه عملاء منطقتك لمعرضك مباشرة',
                            'title_en' => 'Direct Local Project Lead Forwarding',
                            'desc_ar' => 'نوجه جميع استفسارات المشاريع والمستهلكين الواردة عبر موقع HEX وحملاتنا التسويقية إلى أقرب موزع معتمد.',
                            'desc_en' => 'Customer inquiries received from our digital marketing channels in your city are routed straight to your store.',
                        ],
                        [
                            'icon' => 'local_shipping',
                            'title_ar' => 'جاهزية المخزون وسرعة الشحن 24-48 ساعة',
                            'title_en' => 'Reliable Stock Dispatch within 48h',
                            'desc_ar' => 'مخزون استراتيجي ضخم في المنطقة الشرقية والوسطى لتلبية طلبيات معارضك ومشاريع عملائك دون أي تأخير.',
                            'desc_en' => 'Strategic buffer stock maintained in KSA central warehouses ensures your orders are dispatched promptly.',
                        ],
                        [
                            'icon' => 'school',
                            'title_ar' => 'تدريب فني وهندسي معتمد لموظفيك',
                            'title_en' => 'Certified Technical & Sales Training',
                            'desc_ar' => 'نزود فريق المبيعات لديك بدليل حسابات CFM واختيار السعات المناسبة وتفاصيل كود البناء لزيادة المبيعات.',
                            'desc_en' => 'Comprehensive training for your counter staff covering airflow sizing, MEP guidelines, and upselling.',
                        ],
                    ],
                ],
                'sort_order' => 3,
                'is_active' => true,
            ],

            // 25. distributor_roadmap
            [
                'page' => 'distributor',
                'section_key' => 'distributor_roadmap',
                'title' => [
                    'ar' => '4 خطوات سريعة لتصبح موزعاً معتمداً',
                    'en' => '4 Simple Steps to Become an Authorized Partner',
                ],
                'subtitle' => [
                    'ar' => 'آلية الانضمام والاعتماد',
                    'en' => 'Onboarding Roadmap',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'steps' => [
                        [
                            'step' => '01',
                            'title_ar' => 'تعبئة استمارة التأهيل',
                            'title_en' => 'Submit Application',
                            'desc_ar' => 'تعبئة النموذج أدناه ببيانات منشأتك والمدينة المستهدفة (تستغرق دقيقة واحدة).',
                            'desc_en' => 'Complete the business qualification form below with your company profile.',
                        ],
                        [
                            'step' => '02',
                            'title_ar' => 'دراسة الملف والتواصل',
                            'title_en' => 'Review & Verification',
                            'desc_ar' => 'يقوم مدير التوزيع الإقليمي بالتواصل معك خلال 24-48 ساعة لمراجعة النطاق الجغرافي.',
                            'desc_en' => 'Our regional director reviews your territory and connects within 24 to 48 hours.',
                        ],
                        [
                            'step' => '03',
                            'title_ar' => 'توقيع اتفاقية التوزيع',
                            'title_en' => 'Commercial Agreement',
                            'desc_ar' => 'اعتماد أسعار الجملة التفضيلية وتحديد شروط التوريد وحماية المنطقة الجغرافية.',
                            'desc_en' => 'Finalize discounted wholesale tiers, credit terms, and territory exclusivity.',
                        ],
                        [
                            'step' => '04',
                            'title_ar' => 'استلام الشحنة والاستاندات',
                            'title_en' => 'Stock & Showroom Launch',
                            'desc_ar' => 'شحن الطلبية الأولى فوراً لمعرضك مع تركيب أجنحة العرض وبدء المبيعات رسمياً.',
                            'desc_en' => 'Dispatch of initial orders and installation of customized POS showroom display units.',
                        ],
                    ],
                ],
                'sort_order' => 4,
                'is_active' => true,
            ],

            // 26. distributor_contact
            [
                'page' => 'distributor',
                'section_key' => 'distributor_contact',
                'title' => [
                    'ar' => 'هل تفضل التحدث المباشر مع مسؤول التوزيع؟',
                    'en' => 'Prefer Direct Consultation with Distribution Manager?',
                ],
                'subtitle' => [
                    'ar' => 'إدارة الموزعين والشراكات التجارية',
                    'en' => 'Commercial Partnerships Desk',
                ],
                'content' => [
                    'ar' => 'فريقنا التجاري جاهز لمناقشة متطلبات التوريد، وحساب الجدوى لمعرضك، وتزويدك بكتالوج الأسعار فورياً.',
                    'en' => 'Our commercial team is ready to review your requirements, prepare customized wholesale catalogs, and visit your showroom.',
                ],
                'media_url' => null,
                'meta' => [
                    'hotline' => '+966 13 800 0000',
                    'hotline_label_ar' => 'الهاتف الموحد لقطاع الأعمال',
                    'hotline_label_en' => 'Commercial Hotline',
                    'whatsapp' => '966555555555',
                    'whatsapp_label_ar' => 'واتساب قطاع التوزيع المباشر',
                    'whatsapp_label_en' => 'Direct Partners WhatsApp',
                    'email' => 'dealers@hex-sa.com',
                    'email_label_ar' => 'البريد الإلكتروني للشركاء',
                    'email_label_en' => 'Commercial Relations Email',
                    'commitments' => [
                        [
                            'ar' => 'سرية تامة لجميع البيانات التجارية والمشاريع المسجلة.',
                            'en' => 'Full confidentiality for all registered customer and project data.',
                        ],
                        [
                            'ar' => 'زيارة ميدانية لمعرضك من مهندس المنتجات لشرح التوصيلات والمواصفات.',
                            'en' => 'Showroom visit by product engineers to train your sales team.',
                        ],
                        [
                            'ar' => 'شهادة موزع معتمد رسمية ولوحة معتمدة لمدخل المعرض.',
                            'en' => 'Official Authorized Distributor Certificate and entrance plaque.',
                        ],
                    ],
                ],
                'sort_order' => 5,
                'is_active' => true,
            ],

            // 27. distributor_faqs
            [
                'page' => 'distributor',
                'section_key' => 'distributor_faqs',
                'title' => [
                    'ar' => 'الأسئلة الأكثر شيوعاً حول التوزيع',
                    'en' => 'Commercial Partnership FAQs',
                ],
                'subtitle' => [
                    'ar' => 'إجابات واضحة لاستفساراتك',
                    'en' => 'Frequently Asked Questions',
                ],
                'content' => null,
                'media_url' => null,
                'meta' => [
                    'faqs' => [
                        [
                            'q_ar' => 'ما هي الشروط الأساسية لاعتماد المعرض؟',
                            'q_en' => 'What are the main requirements for distributor approval?',
                            'a_ar' => 'أن يكون لدى المنشأة سجل تجاري ساري في نشاط تجارة مواد البناء أو الأدوات الصحية أو المقاولات، مع توفر صالة عرض ومساحة مناسبة لتركيب ستاندات العرض.',
                            'a_en' => 'An active commercial registration in sanitary ware, building supplies, or MEP contracting, along with showroom floor space for displays.',
                        ],
                        [
                            'q_ar' => 'كيف تتم معالجة ضمان الاستبدال الفوري؟',
                            'q_en' => 'How does the 5-year immediate replacement work?',
                            'a_ar' => 'يقوم معرضك باستبدال القطعة المعيبة للعميل فوراً من مخزونك دون اشتراط إرسالها للصيانة، ويتم تعويض معرضك بقطعة جديدة مع أول شحنة توريد قادمة.',
                            'a_en' => 'Your showroom replaces the unit for the customer immediately from stock, and HEX credits your account with a brand-new unit upon next delivery.',
                        ],
                        [
                            'q_ar' => 'هل توجد تسهيلات ائتمانية وسداد آجل؟',
                            'q_en' => 'Are credit terms and delayed payment options available?',
                            'a_ar' => 'نعم، بعد استكمال أول طلبيتين وإتمام تقييم التعامل المالي، نوفر خطوط ائتمان وتسهيلات دفع مجدولة وميسرة للموزعين المنتظمين.',
                            'a_en' => 'Yes, flexible credit facilities are offered to active distributors following initial orders and credit evaluation.',
                        ],
                        [
                            'q_ar' => 'هل تقدم HEX دعماً تسويقياً داخل مدينتي؟',
                            'q_en' => 'Does HEX provide local marketing and lead support?',
                            'a_ar' => 'نعم، ندرج معرضك في قائمة موزعينا الرسمية على الموقع، ونوجه عملاء المشاريع السكنية والتجارية في مدينتك للشراء من معرضك مباشرة.',
                            'a_en' => 'Your showroom is listed on our verified dealer locator and featured in regional contractor campaigns.',
                        ],
                    ],
                ],
                'sort_order' => 6,
                'is_active' => true,
            ],
        ];

        foreach ($sections as $sec) {
            PageSection::updateOrCreate(['section_key' => $sec['section_key']], $sec);
        }
    }
}
