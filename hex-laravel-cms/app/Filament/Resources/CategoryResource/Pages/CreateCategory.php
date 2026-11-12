<?php

namespace App\Filament\Resources\CategoryResource\Pages;

use App\Filament\Resources\CategoryResource;
use Filament\Resources\Pages\CreateRecord;

class CreateCategory extends CreateRecord
{
    protected static string $resource = CategoryResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $ar = trim((string) ($data['name_ar'] ?? ''));
        $en = trim((string) ($data['name_en'] ?? ''));
        $data['name'] = [
            'ar' => $ar !== '' ? $ar : $en,
            'en' => $en !== '' ? $en : $ar,
        ];

        if (empty($data['slug'])) {
            $data['slug'] = \Illuminate\Support\Str::slug($data['name']['en']) ?: 'category-' . time();
        }

        if (blank($data['icon'] ?? null)) {
            $data['icon'] = 'category';
        }
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        unset($data['name_ar'], $data['name_en']);

        return $data;
    }
}
