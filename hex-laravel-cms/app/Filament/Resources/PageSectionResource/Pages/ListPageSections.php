<?php

namespace App\Filament\Resources\PageSectionResource\Pages;

use App\Filament\Resources\PageSectionResource;
use App\Models\PageSection;
use Filament\Actions;
use Filament\Resources\Components\Tab;
use Filament\Resources\Pages\ListRecords;

class ListPageSections extends ListRecords
{
    use ListRecords\Concerns\Translatable;

    protected static string $resource = PageSectionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\LocaleSwitcher::make(),
            Actions\CreateAction::make(),
        ];
    }

    public function getTabs(): array
    {
        $isAr = app()->getLocale() === 'ar';

        return [
            'all' => Tab::make($isAr ? 'جميع الأقسام' : 'All Sections')
                ->badge(PageSection::count())
                ->badgeColor('gray'),
            'home' => Tab::make($isAr ? 'الرئيسية' : 'Home')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'home'))
                ->badge(PageSection::where('page', 'home')->count())
                ->badgeColor('primary'),
            'about' => Tab::make($isAr ? 'من نحن' : 'About')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'about'))
                ->badge(PageSection::where('page', 'about')->count())
                ->badgeColor('secondary'),
            'projects' => Tab::make($isAr ? 'المشاريع' : 'Projects')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'projects'))
                ->badge(PageSection::where('page', 'projects')->count())
                ->badgeColor('primary'),
            'distributor' => Tab::make($isAr ? 'كن موزعاً' : 'Distributor')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'distributor'))
                ->badge(PageSection::where('page', 'distributor')->count())
                ->badgeColor('secondary'),
            'catalogue' => Tab::make($isAr ? 'الكتالوج' : 'Products')
                ->modifyQueryUsing(fn ($q) => $q->whereIn('page', ['catalogue', 'products']))
                ->badge(PageSection::whereIn('page', ['catalogue', 'products'])->count())
                ->badgeColor('primary'),
            'calculator' => Tab::make($isAr ? 'حاسبة CFM' : 'Calculator')
                ->modifyQueryUsing(fn ($q) => $q->whereIn('page', ['cfm_calculator', 'cfm-calculator']))
                ->badge(PageSection::whereIn('page', ['cfm_calculator', 'cfm-calculator'])->count())
                ->badgeColor('secondary'),
            'contact' => Tab::make($isAr ? 'اتصل بنا' : 'Contact')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'contact'))
                ->badge(PageSection::where('page', 'contact')->count())
                ->badgeColor('primary'),
            'blog' => Tab::make($isAr ? 'المدونة' : 'Blog')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'blog'))
                ->badge(PageSection::where('page', 'blog')->count())
                ->badgeColor('secondary'),
            'privacy' => Tab::make($isAr ? 'الخصوصية' : 'Privacy')
                ->modifyQueryUsing(fn ($q) => $q->where('page', 'privacy'))
                ->badge(PageSection::where('page', 'privacy')->count())
                ->badgeColor('gray'),
        ];
    }
}
