<?php

namespace App\Filament\Resources\InternalUserResource\Pages;

use App\Filament\Resources\InternalUserResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditInternalUser extends EditRecord
{
    protected static string $resource = InternalUserResource::class;

    protected function getHeaderActions(): array
    {
        return [
            // No DeleteAction to preserve data and adhere to "Deactivate option (don't delete)"
        ];
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        if (blank($data['name_en'] ?? null) && blank($data['name_ar'] ?? null) && filled($data['name'] ?? null)) {
            $data['name_en'] = $data['name'];
        }

        return $data;
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        return InternalUserResource::normalizeStaffPayload($data);
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }
}
