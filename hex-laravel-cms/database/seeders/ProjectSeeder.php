<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $projects = [
            [
                'slug' => 'luxury-residential-compounds',
                'title' => [
                    'ar' => 'مجمعات الفلل السكنية والقصور الفاخرة',
                    'en' => 'Luxury Residential Compounds & Palace Estates',
                ],
                'sector_tag' => 'RESIDENTIAL',
                'description' => [
                    'ar' => 'تطبيق أنظمة التهوية المخفية فائقة الهدوء ومضخات المياه الذكية وصفايات الستانلس ستيل 304 في الفلل والقصور بالرياض والخبر.',
                    'en' => 'Deployment of whisper-quiet concealed ventilation, smart booster pumps, and SUS 304 drainage across elite villas and palaces in Riyadh and Khobar.',
                ],
                'client_name' => 'ROSHN & Private Developers',
                'image' => '/assets/project-residential.webp',
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'slug' => 'commercial-dining-complexes',
                'title' => [
                    'ar' => 'المجمعات التجارية وسلاسل المطاعم العالمية',
                    'en' => 'Commercial Complexes & Dining Hubs',
                ],
                'sector_tag' => 'COMMERCIAL',
                'description' => [
                    'ar' => 'شفاطات المطابخ الاحترافية ومراوح تفريغ الهواء عالية الكفاءة للمطاعم والفنادق والمراكز التجارية الكبرى وفق معايير SBC 501.',
                    'en' => 'Commercial-grade range hoods and high-efficiency exhaust blowers for multi-tenant retail malls, hotels, and restaurant chains.',
                ],
                'client_name' => 'Riyadh Metro & Retail Mega Malls',
                'image' => '/assets/project-commercial.webp',
                'sort_order' => 2,
                'is_featured' => true,
            ],
            [
                'slug' => 'industrial-plants-logistics',
                'title' => [
                    'ar' => 'المنشآت الصناعية ومستودعات التخزين اللوجستي',
                    'en' => 'Industrial Plants & Logistics Warehouses',
                ],
                'sector_tag' => 'HEAVY INDUSTRIAL',
                'description' => [
                    'ar' => 'مراوح الأسطح الطاردة المركزية ومراوح التفريغ الرأسي لمصانع ومستودعات المدن الصناعية بالدمام والجبيل لتحمل درجات الحرارة القاسية.',
                    'en' => 'Heavy-duty centrifugal roof exhausters and vertical air sweepers for logistics parks and manufacturing plants in MODON industrial zones.',
                ],
                'client_name' => 'MODON Industrial City & Logistics Hubs',
                'image' => '/assets/project-industrial.webp',
                'sort_order' => 3,
                'is_featured' => true,
            ],
            [
                'slug' => 'hospitality-infrastructure-mega-resorts',
                'title' => [
                    'ar' => 'مشاريع البنية التحتية والفندقة الفاخرة',
                    'en' => 'Infrastructure & Mega Hospitality Resorts',
                ],
                'sector_tag' => 'HOSPITALITY',
                'description' => [
                    'ar' => 'محطات تنقية مياه مركزية متعددة المراحل وأنظمة إدارة مياه الصرف بأعلى موثوقية هيدروليكية معتمدة في كبرى الوجهات السياحية.',
                    'en' => 'Centralized multi-stage hydraulic water filtration plants and quiet MEP infrastructure for world-class tourism resorts along the Red Sea.',
                ],
                'client_name' => 'Red Sea Global, NEOM & Qiddiya',
                'image' => '/assets/project-hospitality.webp',
                'sort_order' => 4,
                'is_featured' => true,
            ],
        ];

        foreach ($projects as $proj) {
            Project::updateOrCreate(['slug' => $proj['slug']], $proj);
        }
    }
}
