<?php

namespace App\Filament\Resources\InternalUserResource\Pages;

use App\Filament\Resources\InternalUserResource;
use App\Models\User;
use Filament\Resources\Pages\CreateRecord;

class CreateInternalUser extends CreateRecord
{
    protected static string $resource = InternalUserResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $data['user_type'] = User::TYPE_INTERNAL;
        if (!isset($data['is_active'])) {
            $data['is_active'] = true;
        }
        if (empty($data['email_verified_at'])) {
            $data['email_verified_at'] = now();
        }
        return InternalUserResource::normalizeStaffPayload($data);
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }
}
