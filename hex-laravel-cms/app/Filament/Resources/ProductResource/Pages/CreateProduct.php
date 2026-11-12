<?php

namespace App\Filament\Resources\ProductResource\Pages;

use App\Filament\Resources\ProductResource;
use Filament\Resources\Pages\CreateRecord;

class CreateProduct extends CreateRecord
{
    protected static string $resource = ProductResource::class;

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إضافة منتج هندسي جديد' : 'Add New Product';
    }

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $nameAr = trim((string) ($data['name_ar'] ?? ''));
        $nameEn = trim((string) ($data['name_en'] ?? ''));
        $data['name'] = [
            'ar' => $nameAr !== '' ? $nameAr : $nameEn,
            'en' => $nameEn !== '' ? $nameEn : $nameAr,
        ];

        $introAr = trim((string) ($data['intro_ar'] ?? ''));
        $introEn = trim((string) ($data['intro_en'] ?? ''));
        $data['intro'] = [
            'ar' => $introAr !== '' ? $introAr : $introEn,
            'en' => $introEn !== '' ? $introEn : $introAr,
        ];

        $descAr = trim((string) ($data['description_ar'] ?? ''));
        $descEn = trim((string) ($data['description_en'] ?? ''));
        $data['description'] = [
            'ar' => $descAr !== '' ? $descAr : ($descEn !== '' ? $descEn : $data['intro']['ar']),
            'en' => $descEn !== '' ? $descEn : ($descAr !== '' ? $descAr : $data['intro']['en']),
        ];

        $data['video_title'] = [
            'ar' => $data['video_title_ar'] ?? '',
            'en' => $data['video_title_en'] ?? '',
        ];

        if (empty($data['slug'])) {
            $data['slug'] = \Illuminate\Support\Str::slug($data['name']['en']) ?: 'product-' . time();
        }
        if (empty($data['image']) && empty($data['image_upload'])) {
            $data['image'] = '/assets/ventilation.webp';
        }
        if (!isset($data['specs']) || !is_array($data['specs'])) {
            $data['specs'] = [];
        }

        $arItems = [];
        if (!empty($data['features_ar']) && is_array($data['features_ar'])) {
            foreach ($data['features_ar'] as $f) {
                $val = is_array($f) ? ($f['item'] ?? '') : (string) $f;
                if (trim($val) !== '') {
                    $arItems[] = trim($val);
                }
            }
        }

        $enItems = [];
        if (!empty($data['features_en']) && is_array($data['features_en'])) {
            foreach ($data['features_en'] as $f) {
                $val = is_array($f) ? ($f['item'] ?? '') : (string) $f;
                if (trim($val) !== '') {
                    $enItems[] = trim($val);
                }
            }
        }

        $data['features'] = [
            'ar' => !empty($arItems) ? $arItems : $enItems,
            'en' => !empty($enItems) ? $enItems : $arItems,
        ];

        if (blank($data['tag'] ?? null)) {
            $data['tag'] = 'HEXSA';
        }
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);
        $data['verified'] = (bool) ($data['verified'] ?? true);

        if (!empty($data['image_upload'])) {
            $data['image'] = '/storage/' . $data['image_upload'];
        }

        unset(
            $data['name_ar'],
            $data['name_en'],
            $data['intro_ar'],
            $data['intro_en'],
            $data['description_ar'],
            $data['description_en'],
            $data['video_title_ar'],
            $data['video_title_en'],
            $data['features_ar'],
            $data['features_en'],
            $data['image_upload'],
        );

        return $data;
    }
}
