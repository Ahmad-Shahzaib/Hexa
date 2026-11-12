<?php

namespace App\Providers\Filament;

use App\Http\Middleware\SetLocale;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Navigation\NavigationGroup;
use Filament\Navigation\NavigationItem;
use App\Filament\Resources\PageSectionResource;
use Filament\Pages;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\SpatieLaravelTranslatablePlugin;
use Filament\Support\Colors\Color;
use Filament\View\PanelsRenderHook;
use Filament\Widgets;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\AuthenticateSession;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            ->login(\App\Filament\Pages\Auth\Login::class)
            ->profile(\App\Filament\Pages\Auth\EditProfile::class)
            ->brandName(fn () => app()->getLocale() === 'ar' ? 'مصنع هيكسا الصناعي' : 'HEX Industrial KSA')
            ->brandLogo(fn () => asset('assets/hex-logo.png'))
            ->brandLogoHeight('2.5rem')
            ->favicon(fn () => asset('assets/hex-logo.png'))
            ->colors([
                'primary' => Color::hex('#e51924'),
                'secondary' => Color::hex('#ffb955'),
                'gray' => Color::Zinc,
            ])
            ->plugin(
                SpatieLaravelTranslatablePlugin::make()
                    ->defaultLocales(['ar', 'en']),
            )
            ->darkMode(true)
            ->sidebarCollapsibleOnDesktop()
            ->navigationGroups([
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'إدارة العملاء (CRM)' : 'CRM')
                    ->icon('heroicon-o-funnel'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page')
                    ->icon('heroicon-o-home'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'من نحن' : 'About Us')
                    ->icon('heroicon-o-user-group'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'المنتجات والكتالوج' : 'Products & Catalog')
                    ->icon('heroicon-o-cube'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'المشاريع والاعتمادات' : 'Projects & Accreditations')
                    ->icon('heroicon-o-building-office-2'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'برنامج الموزعين' : 'Distributor Program')
                    ->icon('heroicon-o-truck'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'حاسبة تدفق الهواء (CFM)' : 'CFM Calculator')
                    ->icon('heroicon-o-calculator'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'أقسام صفحة اتصل بنا' : 'Contact Page Sections')
                    ->icon('heroicon-o-chat-bubble-left-right'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'النشرة الهندسية' : 'Engineering Bulletin')
                    ->icon('heroicon-o-newspaper'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'إدارة المستخدمين' : 'User Management')
                    ->icon('heroicon-o-users'),
                NavigationGroup::make(fn () => app()->getLocale() === 'ar' ? 'النظام والإعدادات' : 'System & Settings')
                    ->icon('heroicon-o-cog-6-tooth'),
            ])
            ->navigationItems([
                NavigationItem::make('home_sections')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'أقسام الصفحة الرئيسية' : 'Home Page Sections')
                    ->icon('heroicon-o-home')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'home'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'home')
                    ->visible(fn () => auth()->user()?->hasPermission('view_pages') || auth()->user()?->hasPermission('edit_home_sections'))
                    ->sort(1),
                NavigationItem::make('about_sections')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'أقسام صفحة من نحن' : 'About Us Sections')
                    ->icon('heroicon-o-user-group')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'من نحن' : 'About Us')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'about'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'about')
                    ->visible(fn () => auth()->user()?->hasPermission('view_pages') || auth()->user()?->hasPermission('edit_about_sections'))
                    ->sort(1),
                NavigationItem::make('catalogue_header')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'ترويسة صفحة الكتالوج' : 'Catalogue Page Header')
                    ->icon('heroicon-o-document-text')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'المنتجات والكتالوج' : 'Products & Catalog')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'catalogue'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'catalogue')
                    ->visible(fn () => (bool) auth()->user()?->hasAnyPermission(['view_pages', 'edit_home_sections']))
                    ->sort(3),
                NavigationItem::make('distributor_sections')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'أقسام برنامج الموزعين' : 'Distributor Sections')
                    ->icon('heroicon-o-truck')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'برنامج الموزعين' : 'Distributor Program')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'distributor'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'distributor')
                    ->visible(fn () => auth()->user()?->hasPermission('view_pages') || auth()->user()?->hasPermission('edit_distributor_sections'))
                    ->sort(1),
                NavigationItem::make('calculator_sections')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'إعدادات وأقسام الحاسبة' : 'Calculator Sections & Config')
                    ->icon('heroicon-o-calculator')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'حاسبة تدفق الهواء (CFM)' : 'CFM Calculator')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'calculator'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'calculator')
                    ->visible(fn () => auth()->user()?->hasPermission('manage_calculator_config') || auth()->user()?->hasPermission('view_pages'))
                    ->sort(1),
                NavigationItem::make('contact_sections')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'أقسام صفحة اتصل بنا' : 'Contact Page Sections')
                    ->icon('heroicon-o-chat-bubble-left-right')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'أقسام صفحة اتصل بنا' : 'Contact Page Sections')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'contact'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'contact')
                    ->visible(fn () => auth()->user()?->hasPermission('view_pages') || auth()->user()?->hasPermission('edit_contact_sections'))
                    ->sort(1),
                NavigationItem::make('blog_sections')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'أقسام النشرة الهندسية' : 'Bulletin Page Sections')
                    ->icon('heroicon-o-newspaper')
                    ->group(fn () => app()->getLocale() === 'ar' ? 'النشرة الهندسية' : 'Engineering Bulletin')
                    ->url(fn () => PageSectionResource::getUrl('index', ['activeTab' => 'blog'], panel: 'admin'))
                    ->isActiveWhen(fn () => request()->routeIs('filament.admin.resources.page-sections.index') && request()->query('activeTab') === 'blog')
                    ->visible(fn () => (bool) auth()->user()?->hasAnyPermission(['view_pages', 'edit_home_sections']))
                    ->sort(2),
            ])
            ->renderHook(
                PanelsRenderHook::HEAD_END,
                fn () => view('filament.cms-compact-sidebar')
            )
            ->renderHook(
                PanelsRenderHook::USER_MENU_BEFORE,
                fn () => view('filament.language-switch')
            )
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\\Filament\\Resources')
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\\Filament\\Pages')
            ->pages([
                Pages\Dashboard::class,
            ])
            ->discoverWidgets(in: app_path('Filament/Widgets'), for: 'App\\Filament\\Widgets')
            ->widgets([
                \App\Filament\Widgets\CmsDashboardHeroWidget::class,
                \App\Filament\Widgets\CmsDashboardStatsWidget::class,
                \App\Filament\Widgets\RecentQuotesTableWidget::class,
            ])
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                SetLocale::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                VerifyCsrfToken::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                \App\Http\Middleware\AuthenticateFilamentAdmin::class,
            ]);
    }
}
