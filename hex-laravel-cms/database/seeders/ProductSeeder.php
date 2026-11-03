<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $waterCategory = Category::where('slug', 'water-systems')->first();
        $ventCategory = Category::where('slug', 'internal-ventilation')->first();
        $kitchenCategory = Category::where('slug', 'kitchen-ventilation')->first();
        $roofCategory = Category::where('slug', 'roof-fans')->first();

        $products = [
            // 1. HEX FAN PRO 200
            [
                'category_id' => $ventCategory->id,
                'slug' => 'hex-fan-pro-200',
                'name' => [
                    'ar' => 'مروحة مجاري دائرية HEX FAN PRO 200',
                    'en' => 'HEX FAN PRO 200 Circular Inline Duct Fan',
                ],
                'tag' => 'FAN-PRO-200',
                'image' => '/assets/ventilation.webp',
                'intro' => [
                    'ar' => 'مروحة مجاري دائرية متطورة مصممة للمشاريع السكنية والتجارية التي تتطلب تدفق هواء مستمر وهدوء فائق وفق كود البناء السعودي SBC 501.',
                    'en' => 'Advanced inline centrifugal duct fan engineered for continuous quiet ventilation in premium residential and commercial projects compliant with SBC 501.',
                ],
                'features' => [
                    'ar' => [
                        'عزل صوتي فائق لتقليل الضوضاء لأقل من 26 ديسيبل',
                        'محرك EC عالي الكفاءة موفر للطاقة بنسبة 45%',
                        'هيكل مقاوم للرطوبة والتآكل بمعيار IPX4',
                        'ضغط استاتيكي مرتفع 380 باسكال لتمرير الهواء عبر المجاري الطويلة',
                        'ضمان استبدال فوري لمدة 5 سنوات دون انتظار صيانة',
                    ],
                    'en' => [
                        'Whisper-quiet acoustic damping chamber below 26 dB',
                        'Energy-efficient EC motor with 45% power reduction',
                        'IPX4 moisture and humidity barrier enclosure',
                        'High static pressure 380 Pa for long duct runs',
                        '5-Year Immediate Replacement Golden Warranty',
                    ],
                ],
                'specs' => [
                    'Airflow Capacity' => '600 CFM (1,020 m³/h)',
                    'Static Pressure' => '380 Pa',
                    'Acoustic Attenuation' => 'Engineered Sound Damping',
                    'Electrical Input' => '220-240V / 60Hz',
                    'Motor Technology' => 'Brushless EC Motor',
                    'Duct Connection' => '200 mm (8 inch)',
                    'Power Consumption' => '75 Watts',
                    'Code Compliance' => 'SBC 501 / SASO APPROVED',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/fan-pro-200.pdf',
                'sort_order' => 1,
            ],

            // 2. HEX RAPTOR 1300
            [
                'category_id' => $roofCategory->id,
                'slug' => 'hex-raptor-1300',
                'name' => [
                    'ar' => 'مروحة أسطح طاردة مركزية HEX RAPTOR 1300',
                    'en' => 'HEX RAPTOR 1300 Heavy-Duty Centrifugal Roof Exhaust Fan',
                ],
                'tag' => 'RAPTOR-1300',
                'image' => '/assets/fan-raptor.webp',
                'intro' => [
                    'ar' => 'مروحة أسطح طاردة مركزية للأحمال الشاقة، توفر سحب هوائي استثنائي للمستودعات والمطاعم الكبرى والمنشآت الصناعية في أصعب الظروف المناخية.',
                    'en' => 'Heavy-duty centrifugal roof exhaust fan delivering extreme airflow for warehouses, central kitchens, and commercial complexes under extreme desert ambient heat.',
                ],
                'features' => [
                    'ar' => [
                        'سعة تدفق قصوى تصل إلى 1,850 CFM للأحمال الكبرى',
                        'ريش دفع خلفية منحنية مصنوعة من الألمنيوم المقاوم للدهون',
                        'محرك محكم الإغلاق IP55 مصنف للعمل المستمر حتى 55 درجة مئوية',
                        'غطاء حماية خارجي مقاوم للأشعة فوق البنفسجية والأتربة',
                        'مطابقة كاملة لمتطلبات الدفاع المدني وكود SBC 501',
                    ],
                    'en' => [
                        'Extreme airflow capacity up to 1,850 CFM for heavy industrial loads',
                        'Backward curved aluminum centrifugal impeller',
                        'IP55 sealed continuous duty motor rated up to 55°C ambient',
                        'UV-resistant electrostatic powder-coated SUS 304 housing',
                        'Full compliance with Saudi Civil Defense and SBC 501',
                    ],
                ],
                'specs' => [
                    'Airflow Capacity' => '1,850 CFM (3,145 m³/h)',
                    'Static Pressure' => '520 Pa',
                    'Acoustic Noise Level' => '48 dB',
                    'Electrical Input' => '380V 3-Phase / 60Hz',
                    'Motor Technology' => 'Heavy Industrial TEFC IP55',
                    'Discharge Pattern' => 'Vertical Exhaust with Backdraft Damper',
                    'Power Consumption' => '450 Watts',
                    'Operating Temperature' => '-10°C to +55°C',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/raptor-1300.pdf',
                'sort_order' => 2,
            ],

            // 3. HEX SILENT AIR 150
            [
                'category_id' => $ventCategory->id,
                'slug' => 'hex-silent-air-150',
                'name' => [
                    'ar' => 'شفاط مدمج فائق الهدوء HEX SILENT AIR 150',
                    'en' => 'HEX SILENT AIR 150 Ultra-Quiet Concealed Exhaust Fan',
                ],
                'tag' => 'SILENT-AIR-150',
                'image' => '/assets/ventilation.webp',
                'intro' => [
                    'ar' => 'شفاط مدمج فائق الهدوء للفلل والقصور وأجنحة الضيافة، مصمم بتقنية العزل الصوتي المزدوج لتوفير سحب قوي دون أي ضجيج.',
                    'en' => 'Concealed whisper-quiet inline exhaust fan designed with double acoustic insulation for luxury villas, hospitality suites, and master bathrooms.',
                ],
                'features' => [
                    'ar' => [
                        'مستوى صوت همس لا يتجاوز 22 ديسيبل لراحة تامة',
                        'سدادة مانعة للروائح والارتجاع العكسي للهواء (Backdraft Damper)',
                        'تصميم مدمج يسهل تركيبه في الأسقف المستعارة الجبسية',
                        'محرك ذو محامل كروية مزدوجة مع حماية من الحمل الحراري الزائد',
                    ],
                    'en' => [
                        'Whisper sound profile under 22 dB for serene comfort',
                        'Integrated magnetic backdraft damper prevents odor backflow',
                        'Compact low-profile profile fits shallow false ceilings',
                        'Dual ball-bearing motor with thermal overload protection',
                    ],
                ],
                'specs' => [
                    'Airflow Capacity' => '280 CFM (475 m³/h)',
                    'Static Pressure' => '210 Pa',
                    'Acoustic Noise Level' => '< 22 dB',
                    'Electrical Input' => '220V / 60Hz',
                    'Duct Connection' => '150 mm (6 inch)',
                    'Power Consumption' => '32 Watts',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/silent-air-150.pdf',
                'sort_order' => 3,
            ],

            // 4. HEX HOOD KH9035L
            [
                'category_id' => $kitchenCategory->id,
                'slug' => 'hex-hood-kh9035l',
                'name' => [
                    'ar' => 'شفاط مطابخ احترافي HEX HOOD KH9035L',
                    'en' => 'HEX HOOD KH9035L Professional Range Hood',
                ],
                'tag' => 'HOOD-KH9035L',
                'image' => '/assets/hood-premium.webp',
                'intro' => [
                    'ar' => 'شفاط مطابخ جداري احترافي بقوة شفط توربينية فائقة ومستشعر حركة يدوي ذكي للتحكم دون لمس، مع فلاتر ستانلس ستيل قابلة للغسيل.',
                    'en' => 'Professional commercial-grade wall range hood with dual turbine suction, touchless gesture control sensors, and washable SUS baffle filters.',
                ],
                'features' => [
                    'ar' => [
                        'قوة سحب جبارة تصل إلى 1,200 CFM للطهي الثقيل والشواء',
                        'مستشعر حركة للتشغيل وتعديل السرعة بتلويح اليد (Touchless Wave)',
                        'خاصية التنظيف الذاتي الحراري لإذابة الزيوت المتراكمة',
                        'إضاءة LED مريحة وواجهة لمس زجاجية عصرية باللون الأسود الملكي',
                    ],
                    'en' => [
                        'Turbine suction up to 1,200 CFM for intense Saudi cuisine',
                        'Touchless gesture motion sensor for hygienic speed control',
                        'Auto heat-cleaning cycle dissolves grease buildup',
                        'Warm architectural LED strip with royal black tempered glass panel',
                    ],
                ],
                'specs' => [
                    'Airflow Capacity' => '1,200 CFM (2,040 m³/h)',
                    'Acoustic Noise Level' => '36 dB',
                    'Motor Type' => 'Dual Core Inverter Turbine',
                    'Filtration' => 'SUS 304 Multi-layer Baffle Filters',
                    'Control Interface' => 'Motion Wave Gesture + Touch Glass',
                    'Width Dimension' => '900 mm (90 cm)',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/hood-kh9035l.pdf',
                'sort_order' => 4,
            ],

            // 5. Inverter Pumps
            [
                'category_id' => $waterCategory->id,
                'slug' => 'hex-inverter-pump',
                'name' => [
                    'ar' => 'مضخة مياه ذكية بتقنية الإنفرتر HEX SMART PUMP',
                    'en' => 'HEX SMART PUMP Inverter Constant Pressure Booster',
                ],
                'tag' => 'INVERTER-PUMP-40',
                'image' => '/assets/water-pump.webp',
                'intro' => [
                    'ar' => 'نظام ضخ مياه ذكي بتقنية الإنفرتر يضمن ثبات ضغط المياه في جميع نقاط الاستخدام في الفيلا مع توفير استهلاك الكهرباء بنسبة 50%.',
                    'en' => 'Smart VFD inverter water booster pump maintaining constant pressure across all showerheads and fixtures with 50% energy savings.',
                ],
                'features' => [
                    'ar' => [
                        'ضغط مياه مستمر وثابت حتى مع فتح 6 دورات مياه في نفس اللحظة',
                        'تشغيل فائق الهدوء بفضل محرك التبريد المائي المغناطيسي',
                        'حماية تلقائية من التشغيل الجاف وانخفاض منسوب المياه (Dry-run Protection)',
                        'شاشة رقمية مدمجة لضبط الضغط المطلوب بضغطة زر (1.5 - 4.5 بار)',
                    ],
                    'en' => [
                        'Maintains uninterrupted constant hydraulic pressure across up to 6 simultaneous taps',
                        'Ultra-quiet water-cooled permanent magnet VFD motor',
                        'Built-in dry-run and high/low voltage smart protection',
                        'Digital control panel to set targeted pressure from 1.5 to 4.5 Bar',
                    ],
                ],
                'specs' => [
                    'Max Flow Rate' => '5.5 m³/h (92 L/min)',
                    'Max Head Pressure' => '48 Meters (4.8 Bar)',
                    'Motor Output' => '0.75 kW (1.0 HP)',
                    'Acoustic Noise' => '< 45 dB whisper quiet',
                    'Ingress Protection' => 'IP55 Outdoor Rated',
                    'Wetted Parts' => 'Stainless Steel 304',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/inverter-pump.pdf',
                'sort_order' => 5,
            ],

            // 6. Central Filters
            [
                'category_id' => $waterCategory->id,
                'slug' => 'hex-central-filter',
                'name' => [
                    'ar' => 'محطة تنقية مياه مركزية HEX CENTRAL FILTER PRO',
                    'en' => 'HEX CENTRAL FILTER PRO Multi-Stage Filtration Unit',
                ],
                'tag' => 'CENTRAL-FILTER-PRO',
                'image' => '/assets/central-filter.webp',
                'intro' => [
                    'ar' => 'محطة تنقية مركزية فائقة القدرة تُركب بعد خزان المياه العلوي أو السفلي لحماية شبكة السباكة، الخلاطات، وسخانات المياه من الشوائب والصدأ.',
                    'en' => 'High-capacity central water filtration station engineered for villa and commercial main supplies, shielding fixtures and pipes from sediment, rust, and scale.',
                ],
                'features' => [
                    'ar' => [
                        'ترشيح ميكروني دقيق حتى 5 ميكرون للرمال والأتربة والشوائب',
                        'صمام غسيل عكسي تلقائي (Auto Backwash) يطيل عمر وسائط الترشيح',
                        'هيكل خارجي مصنوع من الستانلس ستيل 304 المقاوم للملوحة وشمس الخليج',
                        'معدل تدفق عالي 60 لتر/دقيقة يلبي احتياجات القصور دون تقليل الضغط',
                    ],
                    'en' => [
                        '5-Micron precision filtration capturing sediment, sand, and particulate rust',
                        'Automated backwash controller extends media longevity without manual effort',
                        'Reinforced SUS 304 vessel withstands Saudi sun and saline environments',
                        'High continuous flow rate of 60 L/min without pressure drop',
                    ],
                ],
                'specs' => [
                    'Flow Rate' => '60 Liters / Minute (3.6 m³/h)',
                    'Filtration Rating' => '5 Micron Dual-Media',
                    'Vessel Material' => 'SUS 304 Surgical Stainless Steel',
                    'Max Working Pressure' => '10 Bar (145 PSI)',
                    'Inlet / Outlet Size' => '1.25 inch (DN32)',
                    'Backwash Cycle' => 'Digital Timer Controlled',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/central-filter.pdf',
                'sort_order' => 6,
            ],

            // 7. Instant Heaters
            [
                'category_id' => $waterCategory->id,
                'slug' => 'hex-instant-heater',
                'name' => [
                    'ar' => 'سخان مياه فوري رقمي HEX DIGITAL INSTANT HEATER',
                    'en' => 'HEX DIGITAL INSTANT HEATER Multipoint Digital Water Heater',
                ],
                'tag' => 'INSTANT-HEATER-8KW',
                'image' => '/assets/instant-heater.webp',
                'intro' => [
                    'ar' => 'سخان مياه فوري رقمي ذكي يمنحك مياه ساخنة فورية غير محدودة عند الطلب دون الحاجة لخزان تخزين تقليدي، مع أعلى معايير الأمان المعتمدة من SASO.',
                    'en' => 'Intelligent tankless instant electric water heater delivering unlimited on-demand hot water, eliminating storage tank standby losses with SASO electrical safety.',
                ],
                'features' => [
                    'ar' => [
                        'مياه ساخنة فورية خلال 3 ثوانٍ فقط دون انتظار',
                        'توفير حتى 60% من استهلاك الكهرباء مقارنة بالسخانات المركزية التقليدية',
                        'شاشة LED رقمية باللمس لضبط درجة الحرارة بدقة متناهية (30°م - 55°م)',
                        'قاطع حماية أرضي حساس مدمج (ELCB) وفصل تلقائي عند تجاوز الحرارة',
                    ],
                    'en' => [
                        'Hot water in under 3 seconds on-demand with zero pre-heating wait',
                        'Up to 60% electric power conservation versus conventional tank storage',
                        'Digital LED touch interface for precision temperature dialing (30°C to 55°C)',
                        'Integrated sensitive ELCB ground breaker and dual overheat shutoff',
                    ],
                ],
                'specs' => [
                    'Rated Power' => '8.5 kW Turbo Heating Element',
                    'Electrical Input' => '220-240V / 60Hz Single Phase',
                    'Temperature Adjustment' => '30°C - 55°C (1°C increments)',
                    'Heating Element' => 'High-Grade Cast Aluminum Heating Chamber',
                    'Electrical Safety' => 'Built-in 15mA ELCB + IP25 Splashproof',
                    'Min Working Pressure' => '0.2 Bar (3 PSI)',
                ],
                'verified' => true,
                'source_url' => 'https://hex-sa.com/specs/instant-heater.pdf',
                'sort_order' => 7,
            ],
        ];

        foreach ($products as $prod) {
            Product::updateOrCreate(['slug' => $prod['slug']], $prod);
        }
    }
}
