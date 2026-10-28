<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'slug' => 'water-systems',
                'name' => [
                    'ar' => 'أنظمة المياه',
                    'en' => 'Water Systems',
                ],
                'icon' => 'water_drop',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'slug' => 'internal-ventilation',
                'name' => [
                    'ar' => 'التهوية الداخلية',
                    'en' => 'Internal Ventilation',
                ],
                'icon' => 'air',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'slug' => 'kitchen-ventilation',
                'name' => [
                    'ar' => 'شفاطات المطابخ',
                    'en' => 'Kitchen Ventilation',
                ],
                'icon' => 'soup_kitchen',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'slug' => 'roof-fans',
                'name' => [
                    'ar' => 'مراوح الأسطح الصناعية',
                    'en' => 'Roof Fans',
                ],
                'icon' => 'roofing',
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($categories as $cat) {
            Category::updateOrCreate(['slug' => $cat['slug']], $cat);
        }
    }
}
