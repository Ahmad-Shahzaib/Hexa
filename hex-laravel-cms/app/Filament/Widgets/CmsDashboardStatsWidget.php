<?php

namespace App\Filament\Widgets;

use App\Models\Article;
use App\Models\Category;
use App\Models\ConsultationQuote;
use App\Models\DealerApplication;
use App\Models\Product;
use App\Models\Project;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class CmsDashboardStatsWidget extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $totalProducts = Product::count();
        $totalCategories = Category::count();
        $totalProjects = Project::count();
        $totalArticles = Article::count();
        $totalLeads = ConsultationQuote::count();
        $newLeads = ConsultationQuote::where('status', 'new')->count();
        $dealerApps = DealerApplication::count();
        $pendingDealers = DealerApplication::where('status', 'new')->count();

        $isAr = app()->getLocale() === 'ar';

        return [
            // CRM metrics lead the dashboard overview, matching the operator workflow.
            Stat::make(
                $isAr ? 'طلبات التسعير (CRM)' : 'Total Inquiries (CRM)',
                (string) $totalLeads
            )
                ->icon('heroicon-m-envelope')
                ->description($isAr ? 'كافة الاستشارات الواردة' : 'All incoming customer RFQs')
                ->descriptionIcon('heroicon-m-inbox-stack')
                ->color('primary')
                ->chart([3, 5, 4, 7, 6, 8, max(2, $totalLeads)]),

            Stat::make(
                $isAr ? 'طلبات جديدة قيد المراجعة' : 'New Leads',
                (string) $newLeads
            )
                ->icon('heroicon-m-user-plus')
                ->description($newLeads > 0
                    ? ($isAr ? 'تتطلب دراسة هندسية فورية' : 'Requires immediate engineering review')
                    : ($isAr ? 'تمت مراجعة كافة الطلبات' : 'All inquiries up to date')
                )
                ->descriptionIcon('heroicon-m-bell-alert')
                ->color($newLeads > 0 ? 'danger' : 'success')
                ->chart([1, 2, 1, 3, 2, 4, max(1, $newLeads)]),

            Stat::make(
                $isAr ? 'اعتماد الموزعين (B2B)' : 'Distributor Applications',
                (string) $dealerApps
            )
                ->icon('heroicon-m-user-group')
                ->description($pendingDealers > 0
                    ? ($isAr ? "{$pendingDealers} طلبات بحاجة للاعتماد" : "{$pendingDealers} pending commercial review")
                    : ($isAr ? 'شبكة الموزعين معتمدة' : 'All applications reviewed')
                )
                ->descriptionIcon('heroicon-m-building-storefront')
                ->color('warning')
                ->chart([1, 1, 2, 2, 3, max(1, $dealerApps)]),

            // CMS metrics occupy the second row.
            Stat::make(
                $isAr ? 'معدات الكتالوج (CMS)' : 'Catalog Products (CMS)',
                (string) $totalProducts
            )
                ->icon('heroicon-m-cube')
                ->description($isAr ? "ضمن {$totalCategories} فئات وتصنيفات نشطة" : "Across {$totalCategories} active categories")
                ->descriptionIcon('heroicon-m-cube')
                ->color('primary')
                ->chart([4, 6, 7, 8, 9, max(1, $totalProducts)]),

            Stat::make(
                $isAr ? 'المشاريع والاعتمادات (CMS)' : 'Engineering Projects (CMS)',
                (string) $totalProjects
            )
                ->icon('heroicon-m-building-office-2')
                ->description($isAr ? 'مشاريع معتمدة وموثقة بالمعرض' : 'Verified project case studies')
                ->descriptionIcon('heroicon-m-building-office-2')
                ->color('success')
                ->chart([2, 3, 3, 4, 4, max(1, $totalProjects)]),

            Stat::make(
                $isAr ? 'النشرة الهندسية (CMS)' : 'Technical Articles (CMS)',
                (string) $totalArticles
            )
                ->icon('heroicon-m-document-text')
                ->description($isAr ? 'مقالات وأبحاث التهوية المنشورة' : 'Published engineering bulletins')
                ->descriptionIcon('heroicon-m-newspaper')
                ->color('info')
                ->chart([1, 2, 2, 3, 3, max(1, $totalArticles)]),

        ];
    }
}
