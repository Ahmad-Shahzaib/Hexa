<?php

namespace App\Filament\Widgets;

use App\Models\Article;
use App\Models\Category;
use App\Models\ConsultationQuote;
use App\Models\DealerApplication;
use App\Models\PageSection;
use App\Models\Product;
use App\Models\Project;
use App\Models\User;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class CmsDashboardStatsWidget extends BaseWidget
{
    protected static ?int $sort = 1;

    public static function canView(): bool
    {
        $user = auth()->user();

        if (! $user) {
            return false;
        }

        if ($user->isAdmin()) {
            return true;
        }

        return $user->hasAnyPermission([
            'view_products',
            'create_products',
            'edit_products',
            'delete_products',
            'manage_categories',
            'view_projects',
            'manage_projects',
            'view_quotes',
            'manage_quotes',
            'manage_dealers',
            'view_articles',
            'create_articles',
            'edit_articles',
            'publish_articles',
            'delete_articles',
            'view_pages',
            'edit_home_sections',
            'view_internal_users',
            'manage_internal_users',
            'view_external_users',
            'manage_external_users',
        ]);
    }

    protected function getStats(): array
    {
        $isAr = app()->getLocale() === 'ar';
        $user = auth()->user();

        if (! $user) {
            return [];
        }

        if ($user->isAdmin()) {
            $totalProducts = Product::count();
            $totalLeads = ConsultationQuote::count();
            $newLeads = ConsultationQuote::where('status', 'new')->count();
            $totalStaff = User::where('user_type', User::TYPE_INTERNAL)->count();
            $totalCustomers = User::where('user_type', User::TYPE_EXTERNAL)->count();

            return [
                Stat::make($isAr ? 'فريق العمل (المستخدمون الداخليون)' : 'Internal Staff Users', (string) $totalStaff)
                    ->icon('heroicon-m-user-group')
                    ->description($isAr ? 'أعضاء الإدارة والمحررين والمبيعات' : 'Admin, Editors, Sales, Authors')
                    ->color('danger')
                    ->chart([2, 2, 3, max(1, $totalStaff)]),

                Stat::make($isAr ? 'العملاء المسجلون (المستخدمون الخارجيون)' : 'Registered Customers', (string) $totalCustomers)
                    ->icon('heroicon-m-identification')
                    ->description($isAr ? 'حسابات العملاء بالموقع العام' : 'Public site registered users')
                    ->color('success')
                    ->chart([1, 2, 4, max(1, $totalCustomers)]),

                Stat::make($isAr ? 'استشارات التسعير (CRM)' : 'Total Inquiries (CRM)', (string) $totalLeads)
                    ->icon('heroicon-m-envelope')
                    ->description($newLeads > 0 ? ($isAr ? "{$newLeads} طلبات جديدة تتطلب مراجعة" : "{$newLeads} new leads pending") : ($isAr ? 'مراجعة دورية' : 'Up to date'))
                    ->color('primary')
                    ->chart([3, 5, 4, 7, 6, 8, max(2, $totalLeads)]),

                Stat::make($isAr ? 'المنتجات في الكتالوج' : 'Catalog Products', (string) $totalProducts)
                    ->icon('heroicon-m-cube')
                    ->description($isAr ? 'معدات التهوية والشفط المعتمدة' : 'Certified ventilation equipment')
                    ->color('warning')
                    ->chart([4, 6, 7, 8, max(1, $totalProducts)]),
            ];
        }

        return $this->getPermissionScopedStats($user, $isAr);
    }

    protected function getPermissionScopedStats(User $user, bool $isAr): array
    {
        $stats = [];

        if ($user->hasAnyPermission(['view_quotes', 'manage_quotes'])) {
            $totalLeads = ConsultationQuote::count();
            $newLeads = ConsultationQuote::where('status', 'new')->count();

            $stats[] = Stat::make($isAr ? 'استشارات التسعير (CRM)' : 'Total Inquiries (CRM)', (string) $totalLeads)
                ->icon('heroicon-m-envelope')
                ->description($newLeads > 0 ? ($isAr ? "{$newLeads} طلبات جديدة تتطلب مراجعة" : "{$newLeads} new leads pending") : ($isAr ? 'تمت مراجعة الطلبات' : 'All up to date'))
                ->color($newLeads > 0 ? 'primary' : 'success')
                ->chart([3, 5, 4, 7, 6, 8, max(2, $totalLeads)]);
        }

        if ($user->hasPermission('manage_dealers')) {
            $dealerApps = DealerApplication::count();

            $stats[] = Stat::make($isAr ? 'اعتماد الموزعين (B2B)' : 'Distributor Applications', (string) $dealerApps)
                ->icon('heroicon-m-building-storefront')
                ->description($isAr ? 'طلبات شبكة التوزيع' : 'Dealer network applications')
                ->color('warning')
                ->chart([1, 1, 2, 2, 3, max(1, $dealerApps)]);
        }

        if ($user->hasAnyPermission(['view_products', 'create_products', 'edit_products', 'delete_products'])) {
            $totalProducts = Product::count();

            $stats[] = Stat::make($isAr ? 'المنتجات في الكتالوج' : 'Catalog Products', (string) $totalProducts)
                ->icon('heroicon-m-cube')
                ->description($isAr ? 'معدات التهوية والشفط المعتمدة' : 'Certified ventilation equipment')
                ->color('primary')
                ->chart([4, 6, 7, 8, 9, max(1, $totalProducts)]);
        }

        if ($user->hasPermission('manage_categories')) {
            $totalCategories = Category::count();

            $stats[] = Stat::make($isAr ? 'تصنيفات المنتجات' : 'Categories', (string) $totalCategories)
                ->icon('heroicon-m-rectangle-stack')
                ->description($isAr ? 'فئات المنتجات المعتمدة' : 'Active product categories')
                ->color('warning')
                ->chart([1, 2, 3, max(1, $totalCategories)]);
        }

        if ($user->hasAnyPermission(['view_projects', 'manage_projects'])) {
            $totalProjects = Project::count();

            $stats[] = Stat::make($isAr ? 'المشاريع المنفذة' : 'Projects', (string) $totalProjects)
                ->icon('heroicon-m-building-office-2')
                ->description($isAr ? 'مشاريع معتمدة وموثقة بالمعرض' : 'Verified project case studies')
                ->color('success')
                ->chart([2, 3, 3, 4, max(1, $totalProjects)]);
        }

        if ($user->hasAnyPermission(['view_articles', 'create_articles', 'edit_articles', 'publish_articles', 'delete_articles'])) {
            $totalArticles = Article::count();
            $published = Article::where('is_published', true)->count();

            $stats[] = Stat::make($isAr ? 'المقالات المنشورة' : 'Published Articles', "{$published} / {$totalArticles}")
                ->icon('heroicon-m-newspaper')
                ->description($isAr ? 'مقالات النشرة الهندسية' : 'Engineering bulletin articles')
                ->color('info')
                ->chart([1, 2, 3, max(1, $published)]);
        }

        if ($user->hasAnyPermission(['view_pages', 'edit_home_sections'])) {
            $totalPages = PageSection::count();

            $stats[] = Stat::make($isAr ? 'أقسام صفحات الموقع' : 'Page Sections', (string) $totalPages)
                ->icon('heroicon-m-document-text')
                ->description($isAr ? 'محتوى الصفحات الديناميكي' : 'Modular headless sections')
                ->color('info')
                ->chart([5, 8, 12, max(1, $totalPages)]);
        }

        if ($user->hasAnyPermission(['view_internal_users', 'manage_internal_users'])) {
            $totalStaff = User::where('user_type', User::TYPE_INTERNAL)->count();

            $stats[] = Stat::make($isAr ? 'فريق العمل (المستخدمون الداخليون)' : 'Internal Staff Users', (string) $totalStaff)
                ->icon('heroicon-m-user-group')
                ->description($isAr ? 'أعضاء الإدارة والمحررين والمبيعات' : 'Internal staff accounts')
                ->color('danger')
                ->chart([2, 2, 3, max(1, $totalStaff)]);
        }

        if ($user->hasAnyPermission(['view_external_users', 'manage_external_users'])) {
            $totalCustomers = User::where('user_type', User::TYPE_EXTERNAL)->count();

            $stats[] = Stat::make($isAr ? 'العملاء المسجلون' : 'Registered Customers', (string) $totalCustomers)
                ->icon('heroicon-m-identification')
                ->description($isAr ? 'حسابات العملاء بالموقع العام' : 'Public site registered users')
                ->color('success')
                ->chart([1, 2, 4, max(1, $totalCustomers)]);
        }

        return $stats;
    }
}
