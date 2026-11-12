<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class NavigationController extends Controller
{
    /**
     * Get Header Navigation Structure.
     */
    public function header(): JsonResponse
    {
        $data = Cache::remember('api_nav_header', 3600, function () {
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
                    ['key' => 'nav_distributor', 'title_ar' => 'كن موزعاً', 'title_en' => 'Become a Distributor', 'url' => '/distributor'],
                    ['key' => 'nav_cfm', 'title_ar' => 'حاسبة CFM', 'title_en' => 'CFM Calculator', 'url' => '/cfm-calculator'],
                    ['key' => 'nav_blog', 'title_ar' => 'النشرة الهندسية', 'title_en' => 'Engineering Bulletin', 'url' => '/blog'],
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

            return [
                'success' => true,
                'data' => $headerData,
            ];
        });

        return response()->json($data);
    }

    /**
     * Get Footer Navigation Structure.
     */
    public function footer(): JsonResponse
    {
        $data = Cache::remember('api_nav_footer', 3600, function () {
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
                    'email' => 'info@hex.sa',
                    'address_ar' => 'شارع سلمة بن كحيل، حي الشعلة، الدمام، المملكة العربية السعودية',
                    'address_en' => 'Salma bin Kuhail St, Al-Shu’lah District, Dammam, Kingdom of Saudi Arabia',
                    'working_hours_ar' => 'الأحد - الخميس: 8:00 ص - 6:00 م',
                    'working_hours_en' => 'Sun - Thu: 8:00 AM - 6:00 PM',
                ],
                'copyright_ar' => '© 2026 HEX Industrial KSA. جميع الحقوق محفوظة.',
                'copyright_en' => '© 2026 HEX Industrial KSA. All rights reserved.',
            ];

            $footerData = Setting::get('global_footer', $defaultFooter);

            // Keep synced with centralized contact settings
            $hotline = Setting::get('site_contact_hotline');
            $email = Setting::get('site_contact_email') ?: Setting::get('email');
            $whatsapp = Setting::get('site_contact_whatsapp') ?: Setting::get('whatsapp');
            $addressAr = Setting::get('site_contact_address_ar') ?: Setting::get('address_ar');
            $addressEn = Setting::get('site_contact_address_en') ?: Setting::get('address_en');

            if (isset($footerData['contact_info']) && is_array($footerData['contact_info'])) {
                if ($hotline) $footerData['contact_info']['phone'] = $hotline;
                if ($email) $footerData['contact_info']['email'] = $email;
                if ($whatsapp) $footerData['contact_info']['whatsapp'] = $whatsapp;
                if ($addressAr) $footerData['contact_info']['address_ar'] = $addressAr;
                if ($addressEn) $footerData['contact_info']['address_en'] = $addressEn;
            }

            return [
                'success' => true,
                'data' => $footerData,
            ];
        });

        return response()->json($data);
    }
}
