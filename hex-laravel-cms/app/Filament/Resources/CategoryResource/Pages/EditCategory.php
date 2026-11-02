<?php

namespace App\Filament\Resources\CategoryResource\Pages;

use App\Filament\Resources\CategoryResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditCategory extends EditRecord
{
    protected static string $resource = CategoryResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        $data['name_ar'] = $this->record->getTranslation('name', 'ar', false) ?: '';
        $data['name_en'] = $this->record->getTranslation('name', 'en', false) ?: '';

        return $data;
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        $data['name'] = [
            'ar' => $data['name_ar'],
            'en' => $data['name_en'],
        ];

        unset($data['name_ar'], $data['name_en']);

        return $data;
    }
}
