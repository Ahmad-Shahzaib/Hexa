<?php

namespace App\Filament\Resources\ProjectResource\Pages;

use App\Filament\Resources\ProjectResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditProject extends EditRecord
{
    protected static string $resource = ProjectResource::class;

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'تعديل المشروع' : 'Edit Project';
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make()
                ->label(fn () => app()->getLocale() === 'ar' ? 'حذف المشروع' : 'Delete Project')
                ->visible(fn (): bool => static::getResource()::canDelete($this->getRecord())),
        ];
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        return ProjectResource::fillBilingualData($this->getRecord(), $data);
    }

    protected function mutateFormDataBeforeSave(array $data): array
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
