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

        $payload = [
            'brand_name_ar' => 'HEX صناعي سعودي',
            'brand_name_en' => 'HEX Industrial KSA',
            'phone' => '+966 13 800 0000',
            'email' => 'engineering@hex-sa.com',
            'address_ar' => 'الدمام، طريق الملك فهد، المدينة الصناعية الثانية، المملكة العربية السعودية',
            'address_en' => 'King Fahd Road, 2nd Industrial City, Dammam, Saudi Arabia',
            'working_hours_ar' => 'الأحد - الخميس: 8:00 ص - 6:00 م',
            'working_hours_en' => 'Sun - Thu: 8:00 AM - 6:00 PM',
            'warranty_period' => '5 Years Immediate Replacement / 5 سنوات استبدال فوري',
            'accreditations' => ['SASO CERTIFIED', 'SBC 501 COMPLIANT', 'ISO 9001', 'CE MARK'],
        ];

        foreach ($settings as $key => $setting) {
            $payload[$key] = $setting->value;
        }

        return response()->json([
            'success' => true,
            'data' => $payload,
        ]);
    }
}
