<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;

class NavigationController extends Controller
{
    /**
     * Get Header Navigation Structure.
     */
    public function header(): JsonResponse
    {
        $defaultHeader = [
            'brand' => [
                'logo_dark' => '/assets/hex-logo.png',
                'logo_light' => '/assets/hex-logo.png',
                'tagline_ar' => 'صناعي سعودي',
                'tagline_en' => 'INDUSTRIAL KSA',
            ],
            'menu_items' => [
                ['key' => 'nav_home', 'title_ar' => 'الرئيسية', 'title_en' => 'Home', 'url' => '/'],
                ['key' => 'nav_about', 'title_ar' => 'حول HEX', 'title_en' => 'About HEX', 'url' => '/about'],
                ['key' => 'nav_projects', 'title_ar' => 'المشاريع', 'title_en' => 'Projects', 'url' => '/projects'],
                [
                    'key' => 'nav_products',
                    'title_ar' => 'المنتجات',
                    'title_en' => 'Products',
                    'url' => '/products',
                    'badge_ar' => 'معتمد',
                    'badge_en' => 'Certified',
                ],
                ['key' => 'nav_distributor', 'title_ar' => 'كن موزعاً', 'title_en' => 'Become a Distributor', 'url' => '/contact'],
                ['key' => 'nav_cfm', 'title_ar' => 'حاسبة CFM', 'title_en' => 'CFM Calculator', 'url' => '/cfm-calculator'],
                ['key' => 'nav_contact', 'title_ar' => 'اتصل بنا', 'title_en' => 'Contact Us', 'url' => '/contact'],
            ],
            'action_buttons' => [
                'phone_pill' => ['number' => '+966 13 800 0000', 'label' => 'Call Support', 'icon' => 'call'],
                'quote_pill' => ['title_ar' => 'طلب تسعيرة', 'title_en' => 'Request a Quote', 'url' => '/contact'],
                'theme_toggle' => ['enabled' => true, 'default' => 'auto'],
                'language_switch' => ['locales' => ['ar', 'en'], 'default' => 'ar'],
            ],
        ];

        $headerData = Setting::get('global_navbar', $defaultHeader);

        // Keep synced with centralized hotline setting
        $hotline = Setting::get('site_contact_hotline');
        if ($hotline && isset($headerData['action_buttons']['phone_pill'])) {
            $headerData['action_buttons']['phone_pill']['number'] = $hotline;
        }

        return response()->json([
            'success' => true,
            'data' => $headerData,
        ]);
    }

    /**
     * Get Footer Navigation Structure.
     */
    public function footer(): JsonResponse
    {
        $defaultFooter = [
            'company_bio' => [
                'ar' => 'HEX هي علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات، متخصصة في حلول التهوية الميكانيكية وتدفق المياه وفق كود البناء السعودي SBC.',
                'en' => 'HEX is a premier Saudi brand in construction and finishing materials, specializing in mechanical ventilation and water solutions compliant with SBC.',
            ],
            'accreditation_badges' => ['SASO CERTIFIED', 'SBC 501 COMPLIANT', 'ISO 9001', 'CE MARK'],
            'quick_links' => [
                ['title_ar' => 'المنتجات المعتمدة', 'title_en' => 'Certified Products', 'url' => '/products'],
                ['title_ar' => 'حاسبة تدفق الهواء CFM', 'title_en' => 'CFM Airflow Calculator', 'url' => '/cfm-calculator'],
                ['title_ar' => 'المشاريع والاعتمادات', 'title_en' => 'Projects & Accreditations', 'url' => '/projects'],
                ['title_ar' => 'النشرة الهندسية', 'title_en' => 'Engineering Bulletin', 'url' => '/blog'],
            ],
            'contact_info' => [
                'phone' => '+966 13 800 0000',
                'email' => 'engineering@hex-sa.com',
                'address_ar' => 'الدمام، طريق الملك فهد، المدينة الصناعية الثانية، المملكة العربية السعودية',
                'address_en' => 'King Fahd Road, 2nd Industrial City, Dammam, Saudi Arabia',
                'working_hours_ar' => 'الأحد - الخميس: 8:00 ص - 6:00 م',
                'working_hours_en' => 'Sun - Thu: 8:00 AM - 6:00 PM',
            ],
            'copyright_ar' => '© 2026 HEX Industrial KSA. جميع الحقوق محفوظة.',
            'copyright_en' => '© 2026 HEX Industrial KSA. All rights reserved.',
        ];

        $footerData = Setting::get('global_footer', $defaultFooter);

        // Keep synced with centralized contact settings
        $hotline = Setting::get('site_contact_hotline');
        $email = Setting::get('site_contact_email');
        $whatsapp = Setting::get('site_contact_whatsapp');
        if (isset($footerData['contact_info']) && is_array($footerData['contact_info'])) {
            if ($hotline) $footerData['contact_info']['phone'] = $hotline;
            if ($email) $footerData['contact_info']['email'] = $email;
            if ($whatsapp) $footerData['contact_info']['whatsapp'] = $whatsapp;
        }

        return response()->json([
            'success' => true,
            'data' => $footerData,
        ]);
    }
}
