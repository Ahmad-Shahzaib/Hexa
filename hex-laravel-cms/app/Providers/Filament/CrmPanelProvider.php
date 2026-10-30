<?php

namespace App\Providers\Filament;

use App\Filament\Crm\Widgets\CrmStatsOverviewWidget;
use App\Filament\Crm\Widgets\RecentLeadsWidget;
use App\Http\Middleware\SetLocale;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Navigation\NavigationGroup;
use Filament\Navigation\NavigationItem;
use Filament\Pages;
use Filament\Panel;
use Filament\PanelProvider;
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

class CrmPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->id('crm')
            ->path('crm')
            ->login()
            ->brandName('HEX Sales CRM')
            ->brandLogo(fn () => asset('assets/hex-logo.png'))
            ->brandLogoHeight('2.4rem')
            ->favicon(fn () => asset('favicon.ico'))
            ->sidebarWidth('15.5rem')
            ->sidebarCollapsibleOnDesktop()
            ->colors([
                'primary' => Color::hex('#e51924'), // HEX Signature Red
                'secondary' => Color::Amber,
                'gray' => Color::Zinc,
            ])
            ->darkMode(true)
            ->navigationItems([
                NavigationItem::make('switch_to_cms')
                    ->label('Go to Website CMS')
                    ->icon('heroicon-o-globe-alt')
                    ->url('/admin')
                    ->sort(99),
            ])
            ->renderHook(
                PanelsRenderHook::HEAD_END,
                fn () => view('filament.crm-custom-head')
            )
            ->renderHook(
                PanelsRenderHook::SIDEBAR_FOOTER,
                fn () => view('filament.sidebar-footer')
            )
            ->renderHook(
                PanelsRenderHook::USER_MENU_BEFORE,
                fn () => view()->exists('filament.language-switch') ? view('filament.language-switch') : ''
            )
            ->discoverResources(in: app_path('Filament/Crm/Resources'), for: 'App\\Filament\\Crm\\Resources')
            ->discoverPages(in: app_path('Filament/Crm/Pages'), for: 'App\\Filament\\Crm\\Pages')
            ->pages([
                Pages\Dashboard::class,
            ])
            ->discoverWidgets(in: app_path('Filament/Crm/Widgets'), for: 'App\\Filament\\Crm\\Widgets')
            ->widgets([
                CrmStatsOverviewWidget::class,
                RecentLeadsWidget::class,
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
                Authenticate::class,
            ]);
    }
}
