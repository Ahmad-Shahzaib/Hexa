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
        $data['name'] = [
            'ar' => $data['name_ar'] ?? '',
            'en' => $data['name_en'] ?? '',
        ];

        $data['intro'] = [
            'ar' => $data['intro_ar'] ?? '',
            'en' => $data['intro_en'] ?? '',
        ];

        $data['description'] = [
            'ar' => $data['description_ar'] ?? '',
            'en' => $data['description_en'] ?? '',
        ];

        $data['video_title'] = [
            'ar' => $data['video_title_ar'] ?? '',
            'en' => $data['video_title_en'] ?? '',
        ];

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
            'ar' => $arItems,
            'en' => $enItems,
        ];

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
        );

        return $data;
    }
}
