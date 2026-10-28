<?php

namespace App\Filament\Resources\DealerApplicationResource\Pages;

use App\Filament\Resources\DealerApplicationResource;
use Filament\Actions;
use Filament\Resources\Pages\ViewRecord;

class ViewDealerApplication extends ViewRecord
{
    protected static string $resource = DealerApplicationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\EditAction::make(),
        ];
    }
}
