<?php

namespace App\Filament\Resources\DealerApplicationResource\Pages;

use App\Filament\Resources\DealerApplicationResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditDealerApplication extends EditRecord
{
    protected static string $resource = DealerApplicationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\ViewAction::make(),
            Actions\DeleteAction::make(),
        ];
    }
}
