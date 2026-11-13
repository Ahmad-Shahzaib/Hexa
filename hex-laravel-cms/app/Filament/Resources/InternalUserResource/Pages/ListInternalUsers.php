<?php

namespace App\Filament\Resources\InternalUserResource\Pages;

use App\Filament\Resources\InternalUserResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListInternalUsers extends ListRecords
{
    protected static string $resource = InternalUserResource::class;

    protected function getHeaderActions(): array
    {
        $isAr = app()->getLocale() === 'ar';

        return [
            Actions\CreateAction::make()
                ->label($isAr ? 'إضافة موظف جديد' : 'New Staff Member')
                ->icon('heroicon-o-plus')
                ->visible(fn (): bool => static::getResource()::canCreate()),
        ];
    }
}
