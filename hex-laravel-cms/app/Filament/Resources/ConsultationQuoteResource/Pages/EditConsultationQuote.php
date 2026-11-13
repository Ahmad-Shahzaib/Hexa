<?php

namespace App\Filament\Resources\ConsultationQuoteResource\Pages;

use App\Filament\Resources\ConsultationQuoteResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditConsultationQuote extends EditRecord
{
    protected static string $resource = ConsultationQuoteResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\ViewAction::make()
                ->visible(fn (): bool => static::getResource()::canView($this->getRecord())),
            Actions\DeleteAction::make()
                ->visible(fn (): bool => static::getResource()::canDelete($this->getRecord())),
        ];
    }
}
