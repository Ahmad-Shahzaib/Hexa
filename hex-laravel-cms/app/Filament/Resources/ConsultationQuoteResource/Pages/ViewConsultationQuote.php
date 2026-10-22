<?php

namespace App\Filament\Resources\ConsultationQuoteResource\Pages;

use App\Filament\Resources\ConsultationQuoteResource;
use Filament\Actions;
use Filament\Resources\Pages\ViewRecord;

class ViewConsultationQuote extends ViewRecord
{
    protected static string $resource = ConsultationQuoteResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\EditAction::make(),
        ];
    }
}
