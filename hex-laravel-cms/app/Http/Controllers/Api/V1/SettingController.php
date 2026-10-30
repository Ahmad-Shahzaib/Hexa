<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;

class SettingController extends Controller
{
    /**
     * Retrieve site-wide settings.
     */
    public function index(): JsonResponse
    {
        $settings = Setting::all()->keyBy('key');

        $hotline = Setting::get('site_contact_hotline', '+966 13 800 0000');
        $email = Setting::get('site_contact_email', 'engineering@hex-sa.com');
        $whatsapp = Setting::get('site_contact_whatsapp', '+966 55 555 5555');
        $salesEmail = Setting::get('site_contact_sales_email', 'sales@hex-sa.com');
        $addressAr = Setting::get('site_contact_address_ar', 'الدمام، طريق الملك فهد، المدينة الصناعية الثانية، المملكة العربية السعودية');
        $addressEn = Setting::get('site_contact_address_en', 'King Fahd Road, 2nd Industrial City, Dammam, Saudi Arabia');
        $hoursAr = Setting::get('site_contact_hours_ar', 'الأحد - الخميس: 8:00 ص - 6:00 م');
        $hoursEn = Setting::get('site_contact_hours_en', 'Sun - Thu: 8:00 AM - 6:00 PM');

        $payload = [
            'brand_name_ar' => 'HEX صناعي سعودي',
            'brand_name_en' => 'HEX Industrial KSA',
            'phone' => $hotline,
            'hotline' => $hotline,
            'email' => $email,
            'whatsapp' => $whatsapp,
            'sales_email' => $salesEmail,
            'address_ar' => $addressAr,
            'address_en' => $addressEn,
            'working_hours_ar' => $hoursAr,
            'working_hours_en' => $hoursEn,
            'warranty_period' => '5 Years Immediate Replacement / 5 سنوات استبدال فوري',
            'accreditations' => ['SASO CERTIFIED', 'SBC 501 COMPLIANT', 'ISO 9001', 'CE MARK'],
        ];

        foreach ($settings as $key => $setting) {
            $payload[$key] = $setting->value;
        }

        // Always enforce centralized contact info inside global_navbar and global_footer
        if (isset($payload['global_navbar']['action_buttons']['phone_pill'])) {
            $payload['global_navbar']['action_buttons']['phone_pill']['number'] = $hotline;
        }
        if (isset($payload['global_footer']['contact_info'])) {
            $payload['global_footer']['contact_info']['phone'] = $hotline;
            $payload['global_footer']['contact_info']['email'] = $email;
            $payload['global_footer']['contact_info']['whatsapp'] = $whatsapp;
        }

        return response()->json([
            'success' => true,
            'data' => $payload,
        ]);
    }
}
