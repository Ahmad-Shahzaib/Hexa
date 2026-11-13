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
            Actions\Action::make('live_preview')
                ->label(fn () => app()->getLocale() === 'ar' ? 'معاينة حية قبل النشر' : 'Preview Live Product')
                ->icon('heroicon-o-eye')
                ->color('info')
                ->alpineClickHandler("\$dispatch('hex-open-preview')"),

            Actions\Action::make('view_live')
                ->label(fn () => app()->getLocale() === 'ar' ? 'فتح في الموقع' : 'Open Live Page')
                ->icon('heroicon-o-arrow-top-right-on-square')
                ->color('success')
                ->url(fn () => \App\Support\CmsPreviewMapper::frontendUrl() . '/products/' . $this->getRecord()->slug)
                ->openUrlInNewTab(),

            Actions\DeleteAction::make()
                ->label(fn () => app()->getLocale() === 'ar' ? 'حذف المنتج' : 'Delete Product')
                ->visible(fn (): bool => static::getResource()::canDelete($this->getRecord())),
        ];
    }

    public function getFooter(): ?\Illuminate\Contracts\View\View
    {
        return view('filament.components.live-preview-panel', [
            'previewMeta' => \App\Support\CmsPreviewMapper::forComponent($this),
        ]);
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        return ProductResource::fillBilingualData($this->getRecord(), $data);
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
