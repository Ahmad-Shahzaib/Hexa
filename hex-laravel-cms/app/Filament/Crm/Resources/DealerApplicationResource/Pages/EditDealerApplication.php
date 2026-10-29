<?php

namespace App\Filament\Crm\Resources\DealerApplicationResource\Pages;

use App\Filament\Crm\Resources\DealerApplicationResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditDealerApplication extends EditRecord
{
    protected static string $resource = DealerApplicationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
