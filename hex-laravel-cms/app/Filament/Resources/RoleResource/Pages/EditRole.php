<?php

namespace App\Filament\Resources\RoleResource\Pages;

use App\Filament\Resources\RoleResource;
use App\Services\PermissionRegistry;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditRole extends EditRecord
{
    protected static string $resource = RoleResource::class;

    protected function mutateFormDataBeforeFill(array $data): array
    {
        if (blank($data['description_en'] ?? null) && blank($data['description_ar'] ?? null) && filled($data['description'] ?? null)) {
            $data['description_en'] = $data['description'];
        }

        $active = $data['permissions'] ?? [];
        foreach (PermissionRegistry::getGrouped() as $groupKey => $group) {
            $data['perms_' . $groupKey] = array_values(array_intersect($active, array_keys($group['permissions'])));
        }
        return $data;
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        return RoleResource::packRolePayload($data, isCreate: false);
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make()
                ->visible(fn () => ! $this->record->is_system),
        ];
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }
}
