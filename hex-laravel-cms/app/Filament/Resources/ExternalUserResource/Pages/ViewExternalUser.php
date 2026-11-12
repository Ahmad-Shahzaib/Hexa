<?php

namespace App\Filament\Resources\ExternalUserResource\Pages;

use App\Filament\Resources\ExternalUserResource;
use Filament\Actions;
use Filament\Resources\Pages\ViewRecord;

class ViewExternalUser extends ViewRecord
{
    protected static string $resource = ExternalUserResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\EditAction::make(),
        ];
    }
}
