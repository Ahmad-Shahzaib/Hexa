<?php

namespace App\Filament\Resources\ProductResource\Pages;

use App\Filament\Resources\ProductResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditProduct extends EditRecord
{
    protected static string $resource = ProductResource::class;

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'تعديل تفاصيل المنتج' : 'Edit Product Details';
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('view_live')
                ->label(fn () => app()->getLocale() === 'ar' ? 'معاينة في الموقع (Live)' : 'View Live Product')
                ->icon('heroicon-o-arrow-top-right-on-square')
                ->color('success')
                ->url(fn () => 'http://localhost:3000/products/' . $this->getRecord()->slug)
                ->openUrlInNewTab(),

            Actions\DeleteAction::make()
                ->label(fn () => app()->getLocale() === 'ar' ? 'حذف المنتج' : 'Delete Product'),
        ];
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        $record = $this->getRecord();

        $data['name_ar'] = $record->getTranslation('name', 'ar', false) ?: '';
        $data['name_en'] = $record->getTranslation('name', 'en', false) ?: '';
        $data['intro_ar'] = $record->getTranslation('intro', 'ar', false) ?: '';
        $data['intro_en'] = $record->getTranslation('intro', 'en', false) ?: '';
        $data['description_ar'] = $record->getTranslation('description', 'ar', false) ?: '';
        $data['description_en'] = $record->getTranslation('description', 'en', false) ?: '';
        $data['video_title_ar'] = $record->getTranslation('video_title', 'ar', false) ?: '';
        $data['video_title_en'] = $record->getTranslation('video_title', 'en', false) ?: '';

        // Handle bilingual features
        $rawFeatures = $record->features;
        $arFeatures = [];
        $enFeatures = [];

        if (is_array($rawFeatures)) {
            if (isset($rawFeatures['ar']) && is_array($rawFeatures['ar'])) {
                foreach ($rawFeatures['ar'] as $item) {
                    $arFeatures[] = ['item' => is_array($item) ? ($item['item'] ?? '') : (string) $item];
                }
            }
            if (isset($rawFeatures['en']) && is_array($rawFeatures['en'])) {
                foreach ($rawFeatures['en'] as $item) {
                    $enFeatures[] = ['item' => is_array($item) ? ($item['item'] ?? '') : (string) $item];
                }
            }
            if (empty($arFeatures) && empty($enFeatures)) {
                foreach ($rawFeatures as $item) {
                    $val = is_array($item) ? ($item['item'] ?? '') : (string) $item;
                    $arFeatures[] = ['item' => $val];
                    $enFeatures[] = ['item' => $val];
                }
            }
        }

        $data['features_ar'] = $arFeatures;
        $data['features_en'] = $enFeatures;

        return $data;
    }

    protected function mutateFormDataBeforeSave(array $data): array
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
