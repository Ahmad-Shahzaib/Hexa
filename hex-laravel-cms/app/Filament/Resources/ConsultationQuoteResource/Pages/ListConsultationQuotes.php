<?php

namespace App\Filament\Resources\ConsultationQuoteResource\Pages;

use App\Exports\ConsultationQuotesExport;
use App\Filament\Resources\ConsultationQuoteResource;
use App\Filament\Widgets\ResourceListOverviewWidget;
use App\Models\ConsultationQuote;
use App\Models\DealerApplication;
use Filament\Actions;
use Filament\Resources\Components\Tab;
use Filament\Resources\Pages\ListRecords;
use Maatwebsite\Excel\Facades\Excel;

class ListConsultationQuotes extends ListRecords
{
    protected static string $resource = ConsultationQuoteResource::class;

    public function getSubheading(): ?string
    {
        return app()->getLocale() === 'ar'
            ? 'إدارة استفسارات العملاء وطلبات الاستشارة من مكان واحد.'
            : 'Manage customer inquiries, leads and consultation requests in one place.';
    }

    protected function getHeaderWidgets(): array
    {
        return [ResourceListOverviewWidget::make(['kind' => 'leads'])];
    }

    public function getHeaderWidgetsColumns(): int | string | array
    {
        return 1;
    }

    public function getTabs(): array
    {
        $isArabic = app()->getLocale() === 'ar';

        return [
            'all' => Tab::make($isArabic ? 'كل الاستفسارات' : 'All Leads')
                ->badge(ConsultationQuote::count())
                ->badgeColor('danger'),
            'new' => Tab::make($isArabic ? 'جديد' : 'New')
                ->badge(ConsultationQuote::where('status', 'new')->count())
                ->badgeColor('warning')
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'new')),
            'contacted' => Tab::make($isArabic ? 'تم التواصل' : 'Contacted')
                ->badge(ConsultationQuote::where('status', 'contacted')->count())
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'contacted')),
            'qualified' => Tab::make($isArabic ? 'تم إرسال التسعير' : 'Qualified')
                ->badge(ConsultationQuote::where('status', 'boq_sent')->count())
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'boq_sent')),
            'closed' => Tab::make($isArabic ? 'مغلق / فائز' : 'Closed / Won')
                ->badge(ConsultationQuote::where('status', 'closed')->count())
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'closed')),
        ];
    }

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
