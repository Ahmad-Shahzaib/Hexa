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
        $data['title'] = [
            'ar' => $data['title_ar'] ?? '',
            'en' => $data['title_en'] ?? '',
        ];

        $data['description'] = [
            'ar' => $data['description_ar'] ?? '',
            'en' => $data['description_en'] ?? '',
        ];

        if (!empty($data['image_upload'])) {
            $data['image'] = '/storage/' . $data['image_upload'];
        }

        return $data;
    }
}
