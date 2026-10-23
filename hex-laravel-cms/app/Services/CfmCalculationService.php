<?php

namespace App\Services;

class CfmCalculationService
{
    /**
     * Calculate CFM airflow requirement and match corresponding HEX equipment according to SBC 501 / ASHRAE 62.2.
     *
     * Formula: CFM = (Volume_m3 * 35.3147 * ACH) / 60
     */
    public function calculate(float $length, float $width, float $height, int $ach): array
    {
        $volumeM3 = round($length * $width * $height, 2);
        $volumeCuFt = round($volumeM3 * 35.3147, 2);
        $calculatedCfm = max(50, (int) round(($volumeCuFt * $ach) / 60));

        $modelData = $this->matchModel($calculatedCfm);

        return [
            'volume_m3' => $volumeM3,
            'volume_cuft' => $volumeCuFt,
            'ach' => $ach,
            'calculated_cfm' => $calculatedCfm,
            'suggested_model' => $modelData['model'],
            'suggested_model_ar' => $modelData['model_ar'],
            'specs_subtitle' => $modelData['sub'],
            'specs_subtitle_ar' => $modelData['sub_ar'],
            'model_slug' => $modelData['slug'],
            'image' => $modelData['image'],
            'store_url' => $modelData['store_url'] ?? null,
            'formula' => 'CFM = (Volume m³ × 35.315 × ACH) ÷ 60',
            'code_compliance' => 'SBC 501 APPROVED // ASHRAE 62.2',
        ];
    }

    /**
     * Match CFM capacity to optimal HEX equipment.
     * Matches user CFM ranges:
     * AHS90 (0-100 CFM), AHS120 (101-140 CFM), AHS160 (141-200 CFM),
     * AHS242 (201-300 CFM), AHS360 (301-700 CFM), HEX TORNADO 1300 (701-1500 CFM).
     */
    public function matchModel(int $cfm): array
    {
        if ($cfm <= 100) {
            return [
                'model' => 'HEX FAN AHS 90',
                'model_ar' => 'مروحة سقف مخفية فائقة الهدوء HEX FAN AHS 90',
                'sub' => 'Capacity up to 100 CFM • Sound level < 20 dB',
                'sub_ar' => 'سعة سحب حتى 100 CFM • مستوى صوت منخفض فائق الهدوء',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
                'store_url' => 'https://alhulafa.com/ar/qQVXDmV',
            ];
        }

        if ($cfm <= 140) {
            return [
                'model' => 'HEX FAN AHS 120',
                'model_ar' => 'مروحة سقف مخفية HEX FAN AHS 120 (الأكثر مبيعاً)',
                'sub' => 'Capacity 101 - 140 CFM • Best seller for standard bathrooms',
                'sub_ar' => 'سعة سحب 101 - 140 CFM • الأكثر مبيعاً لدورات المياه',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
                'store_url' => 'https://alhulafa.com/ar/qQVXDmV',
            ];
        }

        if ($cfm <= 200) {
            return [
                'model' => 'HEX FAN AHS 160',
                'model_ar' => 'مروحة سقف مخفية عالية السحب HEX FAN AHS 160',
                'sub' => 'Capacity 141 - 200 CFM • Master bathrooms and prep rooms',
                'sub_ar' => 'سعة سحب 141 - 200 CFM • لدورات المياه الكبيرة والمطابخ الصغيرة',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
                'store_url' => 'https://alhulafa.com/ar/qQVXDmV',
            ];
        }

        if ($cfm <= 300) {
            return [
                'model' => 'HEX FAN AHS 242',
                'model_ar' => 'مروحة سقف كبيرة ثنائية السرعة HEX FAN AHS 242',
                'sub' => 'Capacity 201 - 300 CFM • Dual speed heavy duty',
                'sub_ar' => 'سعة سحب 201 - 300 CFM • مروحة كبيرة ثنائية السرعة',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
                'store_url' => 'https://alhulafa.com/ar/qQVXDmV',
            ];
        }

        if ($cfm <= 700) {
            return [
                'model' => 'HEX FAN AHS 360',
                'model_ar' => 'مروحة سقف فائقة السحب HEX FAN AHS 360',
                'sub' => 'Capacity 301 - 700 CFM • Commercial grade maximum ceiling extraction',
                'sub_ar' => 'سعة سحب 301 - 700 CFM • الأعلى سعة وقوة للمطابخ الواسعة والصالات',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
                'store_url' => 'https://alhulafa.com/ar/qQVXDmV',
            ];
        }

        return [
            'model' => 'HEX TORNADO 1300',
            'model_ar' => 'مروحة طرد رأسي علوية للأسطح HEX TORNADO 1300',
            'sub' => 'High-velocity jet 701 - 1,500 CFM • Heavy industrial rating',
            'sub_ar' => 'قدرة سحب فائقة 701 - 1,500 CFM • طرد رأسي للمطاعم والأسطح',
            'slug' => 'hex-tornado-1300',
            'image' => '/assets/fan-tornado.webp',
            'store_url' => 'https://alhulafa.com/ar/OyqbmGw',
        ];
    }
}
