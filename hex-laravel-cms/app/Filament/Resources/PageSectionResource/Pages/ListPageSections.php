<?php

namespace App\Filament\Resources\PageSectionResource\Pages;

use App\Filament\Resources\PageSectionResource;
use App\Models\PageSection;
use Filament\Actions;
use Filament\Resources\Components\Tab;
use Filament\Resources\Pages\ListRecords;
use Illuminate\Database\Eloquent\Builder;

class ListPageSections extends ListRecords
{
    protected static string $resource = PageSectionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make()
                ->url(fn () => PageSectionResource::getUrl('create', [
                    'page' => match ($this->activeTab ?? 'home') {
                        'calculator' => 'cfm_calculator',
                        'catalogue' => 'catalogue',
                        'all' => 'home',
                        default => $this->activeTab,
                    },
                ])),
        ];
    }

    public function getTabs(): array
    {
        $isAr = app()->getLocale() === 'ar';

        return [
            'all' => Tab::make($isAr ? 'جميع الأقسام' : 'All Sections')
                ->badge(PageSection::count())
                ->badgeColor('gray'),
            'about' => Tab::make($isAr ? 'من نحن (About)' : 'About Us')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'about'))
                ->badge(PageSection::where('page', 'about')->count())
                ->badgeColor('secondary'),
            'home' => Tab::make($isAr ? 'الرئيسية' : 'Home')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'home'))
                ->badge(PageSection::where('page', 'home')->count())
                ->badgeColor('primary'),
            'projects' => Tab::make($isAr ? 'المشاريع' : 'Projects')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'projects'))
                ->badge(PageSection::where('page', 'projects')->count())
                ->badgeColor('primary'),
            'distributor' => Tab::make($isAr ? 'كن موزعاً' : 'Distributor')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'distributor'))
                ->badge(PageSection::where('page', 'distributor')->count())
                ->badgeColor('secondary'),
            'catalogue' => Tab::make($isAr ? 'الكتالوج' : 'Products')
                ->modifyQueryUsing(fn (Builder $query) => $query->whereIn('page', ['catalogue', 'products']))
                ->badge(PageSection::whereIn('page', ['catalogue', 'products'])->count())
                ->badgeColor('primary'),
            'calculator' => Tab::make($isAr ? 'حاسبة CFM' : 'Calculator')
                ->modifyQueryUsing(fn (Builder $query) => $query->whereIn('page', ['cfm_calculator', 'cfm-calculator']))
                ->badge(PageSection::whereIn('page', ['cfm_calculator', 'cfm-calculator'])->count())
                ->badgeColor('secondary'),
            'contact' => Tab::make($isAr ? 'اتصل بنا' : 'Contact')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'contact'))
                ->badge(PageSection::where('page', 'contact')->count())
                ->badgeColor('primary'),
            'blog' => Tab::make($isAr ? 'المدونة' : 'Blog')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'blog'))
                ->badge(PageSection::where('page', 'blog')->count())
                ->badgeColor('secondary'),
            'privacy' => Tab::make($isAr ? 'الخصوصية' : 'Privacy')
                ->modifyQueryUsing(fn (Builder $query) => $query->where('page', 'privacy'))
                ->badge(PageSection::where('page', 'privacy')->count())
                ->badgeColor('gray'),
        ];
    }
}
