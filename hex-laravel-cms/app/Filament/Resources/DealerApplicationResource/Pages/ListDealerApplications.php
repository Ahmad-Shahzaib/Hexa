<?php

namespace App\Filament\Resources\DealerApplicationResource\Pages;

use App\Filament\Resources\DealerApplicationResource;
use App\Filament\Widgets\ResourceListOverviewWidget;
use App\Models\DealerApplication;
use Filament\Actions;
use Filament\Resources\Components\Tab;
use Filament\Resources\Pages\ListRecords;

class ListDealerApplications extends ListRecords
{
    protected static string $resource = DealerApplicationResource::class;

    public function getSubheading(): ?string
    {
        return app()->getLocale() === 'ar'
            ? 'راجع طلبات الموزعين وأدر اعتماد الشركاء.'
            : 'Review distributor applications and manage partner approvals.';
    }

    protected function getHeaderWidgets(): array
    {
        return [ResourceListOverviewWidget::make(['kind' => 'dealers'])];
    }

    public function getHeaderWidgetsColumns(): int | string | array
    {
        return 1;
    }

    public function getTabs(): array
    {
        $isArabic = app()->getLocale() === 'ar';

        return [
            'all' => Tab::make($isArabic ? 'كل الطلبات' : 'All Applications')
                ->badge(DealerApplication::count())
                ->badgeColor('danger'),
            'new' => Tab::make($isArabic ? 'جديد' : 'New')
                ->badge(DealerApplication::where('status', 'new')->count())
                ->badgeColor('warning')
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'new')),
            'review' => Tab::make($isArabic ? 'قيد المراجعة' : 'Under Review')
                ->badge(DealerApplication::where('status', 'under_review')->count())
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'under_review')),
            'approved' => Tab::make($isArabic ? 'معتمد' : 'Approved')
                ->badge(DealerApplication::where('status', 'approved')->count())
                ->modifyQueryUsing(fn ($query) => $query->where('status', 'approved')),
        ];
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
