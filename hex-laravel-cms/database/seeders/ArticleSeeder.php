<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $articles = [
            [
                'slug' => 'cfd-simulation-airflow-optimization-saudi-villas',
                'title' => [
                    'ar' => 'محاكاة ديناميكا الموائع الحسابية (CFD) لتحسين تدفق الهواء في الفلل السكنية الحديثة',
                    'en' => 'Computational Fluid Dynamics (CFD) Simulation for Airflow Optimization in Saudi Villas',
                ],
                'category' => 'CFD Simulation',
                'excerpt' => [
                    'ar' => 'دراسة هندسية تطبيقية حول كيفية مساهمة محاكاة CFD في تصميم مجاري هواء تمنع تكوّن الجيوب الهوائية الراكدة وتخفض استهلاك التكييف.',
                    'en' => 'An MEP engineering study demonstrating how CFD airflow simulations eliminate thermal dead zones and reduce cooling loads in high-temperature environments.',
                ],
                'content' => [
                    'ar' => '<h2>أهمية محاكاة تدفق الهواء في المناخ الصحراوي</h2><p>تتطلب الظروف المناخية في المملكة العربية السعودية تصميماً هندسياً دقيقاً لمنظومات التهوية الميكانيكية. عند استخدام محاكاة CFD ثلاثية الأبعاد لمجاري الهواء الدائرية، يتبين أن انحناءات المجاري الحادة تسبب هبوطاً حاداً في الضغط الاستاتيكي، مما يؤدي إلى زيادة الضوضاء واستهلاك المحرك.</p><p>تستخدم وحدات <strong>HEX FAN PRO</strong> دافعات هواء انسيابية تضمن تدفقاً طبقياً (Laminar Flow) يقلل الاضطراب الهوائي بنسبة 35% مقارنة بالمراوح التقليدية، محققة هدوءاً تاماً تحت 26 ديسيبل وفق كود SBC 501.</p>',
                    'en' => '<h2>Airflow Sizing in Extreme Desert Ambients</h2><p>In high ambient temperatures characteristic of the GCC, inadequate mechanical ventilation sizing forces HVAC units to work harder. Through rigorous 3D CFD analysis, HEX engineers map velocity vectors to eliminate turbulent vortexes in long duct runs.</p><p>By installing aerodynamically contoured <strong>HEX inline centrifugal fans</strong>, MEP contractors achieve smooth laminar transition, reducing static resistance by 35% and operating below 26 dB acoustic limits mandated by SBC 501.</p>',
                ],
                'read_time' => [
                    'ar' => '5 دقائق للقراءة',
                    'en' => '5 min read',
                ],
                'image' => '/assets/blog-cfd.webp',
                'published_at' => now()->subDays(5),
                'is_published' => true,
            ],
            [
                'slug' => 'sbc-501-mechanical-ventilation-compliance-guide',
                'title' => [
                    'ar' => 'دليل المهندس الاستشاري لتطبيق كود البناء السعودي الميكانيكي SBC 501',
                    'en' => 'Consulting Engineer’s Practical Guide to Saudi Building Code SBC 501 Mechanical Standards',
                ],
                'category' => 'SBC 501 Guidelines',
                'excerpt' => [
                    'ar' => 'شرح تفصيلي للمعادلات الحسابية ومعدلات تبديل الهواء في الساعة (ACH) المطلوبة لاعتماد كراسات المواصفات للمشاريع السكنية والتجارية.',
                    'en' => 'A comprehensive review of ACH equations, duct sizing criteria, and submittal requirements for MEP project approval under SBC 501.',
                ],
                'content' => [
                    'ar' => '<h2>المتطلبات الإلزامية في كود SBC 501</h2><p>يحدد كود البناء السعودي SBC 501 معايير صارمة لجودة الهواء الداخلي (IAQ) ومعدلات سحب الهواء الميكانيكي. للمطابخ التجارية، يتطلب الكود معدل تبديل يتراوح بين 18 إلى 25 دورة بالساعة (ACH)، بينما تتطلب دورات المياه 12 إلى 15 ACH.</p><p>تتوافق معادلة حساب تدفق الهواء CFM في حاسبة HEX الهندسية تماماً مع الكود: <code>CFM = (الحجم بالمتر المكعب × 35.315 × ACH) ÷ 60</code>، مما يمنح المهندس الاستشاري موثوقية كاملة عند اعتماد جداول الكميات (BOQ).</p>',
                    'en' => '<h2>Mandatory SBC 501 Criteria</h2><p>The Saudi Building Code SBC 501 establishes strict baseline requirements for Indoor Air Quality (IAQ) and mechanical ventilation. Commercial kitchens require 18 to 25 Air Changes per Hour (ACH), while master bathrooms require 12 to 15 ACH.</p><p>The HEX calculation engine integrates the exact formula: <code>CFM = (Volume_m3 * 35.315 * ACH) / 60</code>, empowering consultants with verified submittals ready for municipal approvals.</p>',
                ],
                'read_time' => [
                    'ar' => '4 دقائق للقراءة',
                    'en' => '4 min read',
                ],
                'image' => '/assets/blog-sbc.webp',
                'published_at' => now()->subDays(12),
                'is_published' => true,
            ],
            [
                'slug' => 'acoustic-attenuation-noise-damping-in-luxury-villas',
                'title' => [
                    'ar' => 'هندسة العزل الصوتي: كيف تتخلص من ضجيج الشفاطات في غرف النوم والمجالس الفاخرة',
                    'en' => 'Acoustic Attenuation Engineering: Eliminating Ventilation Noise in Master Suites & Majlis',
                ],
                'category' => 'Acoustic Attenuation',
                'excerpt' => [
                    'ar' => 'كيفية اختيار مراوح الشفط المدمجة ومواد امتصاص الاهتزازات لضمان عدم تجاوز مستوى الصوت عتبة الهمس 22 ديسيبل.',
                    'en' => 'Engineering principles behind acoustic chambers, vibration isolators, and low-sone EC motors in high-end residential interiors.',
                ],
                'content' => [
                    'ar' => '<h2>راحة الصوت في التصميم المعماري الحديث</h2><p>يمثل الضجيج الناتج عن مراوح الشفط التقليدية في الفلل السكنية أحد أبرز التحديات التي يواجهها ملاك المنازل والمصممون الداخليون. يعود ذلك غالباً إلى تركيب شفاطات جدارية ذات محركات رخيصة بدون عوازل مطاطية.</p><p>تعتمد حلول <strong>HEX SILENT AIR</strong> على نقل محرك السحب بعيداً داخل السقف المستعار مع غلاف مزدوج عازل للصوت، مما يخفض الضوضاء إلى أقل من 22 ديسيبل، وهو ما يوازي صوت حفيف أوراق الشجر.</p>',
                    'en' => '<h2>Acoustic Comfort in Luxury Architecture</h2><p>Mechanical noise from low-grade wall exhaust fans is one of the most frequent owner complaints in new residential villas. Vibration transferred through rigid ceiling grids compounds the problem.</p><p>By positioning the fan motor inside an insulated inline casing distanced from the architectural diffuser, <strong>HEX SILENT AIR systems</strong> reduce perceived noise below 22 dB—comparable to the rustle of leaves.</p>',
                ],
                'read_time' => [
                    'ar' => '6 دقائق للقراءة',
                    'en' => '6 min read',
                ],
                'image' => '/assets/blog-acoustic.webp',
                'published_at' => now()->subDays(20),
                'is_published' => true,
            ],
        ];

        foreach ($articles as $art) {
            Article::updateOrCreate(['slug' => $art['slug']], $art);
        }
    }
}
