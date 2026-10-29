<?php

namespace App\Filament\Crm\Resources\LeadResource\Pages;

use App\Filament\Crm\Resources\LeadResource;
use Filament\Actions;
use Filament\Resources\Components\Tab;
use Filament\Resources\Pages\ListRecords;
use Illuminate\Database\Eloquent\Builder;

class ListLeads extends ListRecords
{
    protected static string $resource = LeadResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make()
                ->label('New Inquiry / Manual Lead'),
        ];
    }

    public function getTabs(): array
    {
        return [
            'all' => Tab::make('All Inquiries'),
            'new' => Tab::make('New (Unread)')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('status', 'new'))
                ->badge(fn () => static::getResource()::getModel()::where('status', 'new')->count() ?: null)
                ->badgeColor('danger'),
            'in_progress' => Tab::make('Under Review & Quoted')
                ->modifyQueryUsing(fn (Builder $query) => $query->whereIn('status', ['contacted', 'boq_sent'])),
            'closed' => Tab::make('Won / Closed')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('status', 'closed')),
        ];
    }
}
