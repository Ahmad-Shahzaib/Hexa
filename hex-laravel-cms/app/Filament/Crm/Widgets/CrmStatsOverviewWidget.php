<?php

namespace App\Filament\Crm\Widgets;

use App\Models\ConsultationQuote;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class CrmStatsOverviewWidget extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $totalLeads = ConsultationQuote::count();
        $newLeads = ConsultationQuote::where('status', 'new')->count();
        $inProgress = ConsultationQuote::whereIn('status', ['contacted', 'boq_sent'])->count();
        $closedDeals = ConsultationQuote::where('status', 'closed')->count();

        return [
            Stat::make('Total Inquiries', (string) $totalLeads)
                ->description('All incoming customer leads')
                ->descriptionIcon('heroicon-m-inbox-stack')
                ->color('primary')
                ->chart([3, 5, 4, 7, 6, 8, max(2, $totalLeads)]),

            Stat::make('New Leads', (string) $newLeads)
                ->description($newLeads > 0 ? 'Requires immediate action' : 'All leads reviewed')
                ->descriptionIcon('heroicon-m-bell-alert')
                ->color($newLeads > 0 ? 'danger' : 'success')
                ->chart([1, 2, 1, 3, 2, 4, max(1, $newLeads)]),

            Stat::make('In Review & Quoted', (string) $inProgress)
                ->description('Under technical review / BOQ')
                ->descriptionIcon('heroicon-m-arrow-path')
                ->color('warning')
                ->chart([2, 3, 2, 5, 4, 6, max(1, $inProgress)]),

            Stat::make('Won & Completed', (string) $closedDeals)
                ->description('Successfully closed projects')
                ->descriptionIcon('heroicon-m-check-badge')
                ->color('success')
                ->chart([0, 1, 1, 2, 2, 3, max(1, $closedDeals)]),
        ];
    }
}
