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
            'formula' => 'CFM = (Volume m³ × 35.315 × ACH) ÷ 60',
            'code_compliance' => 'SBC 501 APPROVED // ASHRAE 62.2',
        ];
    }

    /**
     * Match CFM capacity to optimal HEX equipment.
     */
    public function matchModel(int $cfm): array
    {
        if ($cfm <= 250) {
            return [
                'model' => 'HEX SILENT AIR 150',
                'model_ar' => 'شفاط مدمج فائق الهدوء HEX SILENT AIR 150',
                'sub' => 'Capacity up to 280 CFM • Whisper quiet < 22 dB',
                'sub_ar' => 'سعة سحب حتى 280 CFM • همس فائق الهدوء < 22 dB',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
            ];
        }

        if ($cfm <= 550) {
            return [
                'model' => 'HEX FAN PRO 200',
                'model_ar' => 'مروحة مجاري دائرية HEX FAN PRO 200',
                'sub' => 'Capacity up to 600 CFM • Acoustic attenuation < 26 dB',
                'sub_ar' => 'سعة سحب حتى 600 CFM • عزل صوتي < 26 dB',
                'slug' => 'ventilation-inline-duct',
                'image' => '/assets/ventilation.webp',
            ];
        }

        if ($cfm <= 950) {
            return [
                'model' => 'HEX HOOD KH9035L / RAPTOR 900',
                'model_ar' => 'شفاط مطابخ KH9035L أو مروحة RAPTOR 900',
                'sub' => 'Capacity up to 1,200 CFM • High static pressure & motion sensors',
                'sub_ar' => 'سحب عالي حتى 1,200 CFM • ضغط استاتيكي عالي ومستشعر حركة',
                'slug' => 'hood-premium',
                'image' => '/assets/hood-premium.webp',
            ];
        }

        return [
            'model' => 'HEX RAPTOR 1300',
            'model_ar' => 'مروحة أسطح طاردة مركزية HEX RAPTOR 1300',
            'sub' => 'Extreme capacity up to 1,850 CFM • Heavy industrial rating',
            'sub_ar' => 'قدرة سحب 1,850 CFM • مروحة طاردة مركزية للأحمال العالية',
            'slug' => 'hex-raptor-1300',
            'image' => '/assets/fan-raptor.webp',
        ];
    }
}
