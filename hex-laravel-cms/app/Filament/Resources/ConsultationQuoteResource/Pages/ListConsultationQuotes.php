<?php

namespace App\Filament\Resources\ConsultationQuoteResource\Pages;

use App\Exports\ConsultationQuotesExport;
use App\Filament\Resources\ConsultationQuoteResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;
use Maatwebsite\Excel\Facades\Excel;

class ListConsultationQuotes extends ListRecords
{
    protected static string $resource = ConsultationQuoteResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('export_excel')
                ->label(__('Export to Excel / CSV'))
                ->icon('heroicon-o-arrow-down-tray')
                ->color('success')
                ->action(function () {
                    return Excel::download(
                        new ConsultationQuotesExport,
                        'hex-quotes-export-' . now()->format('Y-m-d') . '.xlsx'
                    );
                }),
            Actions\CreateAction::make(),
        ];
    }
}
