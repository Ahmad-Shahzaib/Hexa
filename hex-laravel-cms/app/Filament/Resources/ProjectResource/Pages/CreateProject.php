<?php

namespace App\Filament\Resources\ProjectResource\Pages;

use App\Filament\Resources\ProjectResource;
use Filament\Resources\Pages\CreateRecord;

class CreateProject extends CreateRecord
{
    protected static string $resource = ProjectResource::class;

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إضافة مشروع جديد' : 'New Project';
    }

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $titleAr = trim((string) ($data['title_ar'] ?? ''));
        $titleEn = trim((string) ($data['title_en'] ?? ''));
        $data['title'] = [
            'ar' => $titleAr !== '' ? $titleAr : $titleEn,
            'en' => $titleEn !== '' ? $titleEn : $titleAr,
        ];

        $descAr = trim((string) ($data['description_ar'] ?? ''));
        $descEn = trim((string) ($data['description_en'] ?? ''));
        $data['description'] = [
            'ar' => $descAr !== '' ? $descAr : $descEn,
            'en' => $descEn !== '' ? $descEn : $descAr,
        ];

        if (empty($data['slug'])) {
            $data['slug'] = \Illuminate\Support\Str::slug($data['title']['en']) ?: 'project-' . time();
        }

        if (!empty($data['image_upload'])) {
            $data['image'] = '/storage/' . $data['image_upload'];
        } elseif (empty($data['image'])) {
            $data['image'] = '/assets/about-robotics.webp';
        }

        if (blank($data['sector_tag'] ?? null)) {
            $data['sector_tag'] = 'COMMERCIAL';
        }
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);
        $data['is_featured'] = (bool) ($data['is_featured'] ?? true);

        unset($data['title_ar'], $data['title_en'], $data['description_ar'], $data['description_en'], $data['image_upload']);

        return $data;
    }
}
