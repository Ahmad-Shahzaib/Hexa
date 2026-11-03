<?php

namespace App\Filament\Widgets;

use App\Models\ConsultationQuote;
use App\Models\DealerApplication;
use Filament\Widgets\Widget;

class ResourceListOverviewWidget extends Widget
{
    protected static bool $isDiscovered = false;

    protected static string $view = 'filament.widgets.resource-list-overview';

    protected int | string | array $columnSpan = 'full';

    public string $kind = 'leads';

    protected function getViewData(): array
    {
        $isArabic = app()->getLocale() === 'ar';

        if ($this->kind === 'dealers') {
            $total = DealerApplication::count();

            return [
                'title' => $isArabic ? 'طلبات اعتماد الموزعين' : 'Distributor Applications',
                'description' => $isArabic
                    ? 'راجع طلبات الموزعين وأدر اعتماد الشركاء.'
                    : 'Review distributor applications and manage partner approvals.',
                'heroIcon' => 'heroicon-o-building-storefront',
                'cards' => [
                    [
                        'label' => $isArabic ? 'إجمالي الطلبات' : 'Total Applications',
                        'value' => $total,
                        'caption' => $isArabic ? 'طلبات الشراكة المستلمة' : 'All partnership applications',
                        'icon' => 'heroicon-o-building-storefront',
                        'tone' => 'red',
                    ],
                    [
                        'label' => $isArabic ? 'طلبات جديدة' : 'New Applications',
                        'value' => DealerApplication::where('status', 'new')->count(),
                        'caption' => $isArabic ? 'بانتظار المراجعة' : 'Waiting for review',
                        'icon' => 'heroicon-o-sparkles',
                        'tone' => 'red',
                    ],
                    [
                        'label' => $isArabic ? 'قيد المراجعة' : 'Under Review',
                        'value' => DealerApplication::where('status', 'under_review')->count(),
                        'caption' => $isArabic ? 'تحت التقييم التجاري' : 'In commercial evaluation',
                        'icon' => 'heroicon-o-clock',
                        'tone' => 'amber',
                    ],
                    [
                        'label' => $isArabic ? 'معتمدون' : 'Approved',
                        'value' => DealerApplication::where('status', 'approved')->count(),
                        'caption' => $isArabic ? 'شركاء موزعون معتمدون' : 'Authorized distributor partners',
                        'icon' => 'heroicon-o-check-circle',
                        'tone' => 'blue',
                    ],
                ],
            ];
        }

        return [
            'title' => $isArabic ? 'العملاء والاستفسارات' : 'Leads & Inquiries',
            'description' => $isArabic
                ? 'تابع وراجع وأدر جميع استفسارات العملاء وطلبات الاستشارة.'
                : 'Track, review and manage all incoming customer requests.',
            'heroIcon' => 'heroicon-o-users',
            'cards' => [
                [
                    'label' => $isArabic ? 'إجمالي الاستفسارات' : 'Total Inquiries',
                    'value' => ConsultationQuote::count(),
                    'caption' => $isArabic ? 'جميع طلبات العملاء' : 'All customer inquiries',
                    'icon' => 'heroicon-o-envelope',
                    'tone' => 'red',
                ],
                [
                    'label' => $isArabic ? 'طلبات جديدة' : 'New Leads',
                    'value' => ConsultationQuote::where('status', 'new')->count(),
                    'caption' => $isArabic ? 'تحتاج إلى متابعة' : 'Ready for follow-up',
                    'icon' => 'heroicon-o-user-plus',
                    'tone' => 'red',
                ],
                [
                    'label' => $isArabic ? 'طلبات الموزعين' : 'Distributor Applications',
                    'value' => DealerApplication::count(),
                    'caption' => $isArabic ? 'طلبات شراكة تجارية' : 'Potential business partners',
                    'icon' => 'heroicon-o-user-group',
                    'tone' => 'amber',
                ],
                [
                    'label' => $isArabic ? 'مغلق / فائز' : 'Closed / Won',
                    'value' => ConsultationQuote::where('status', 'closed')->count(),
                    'caption' => $isArabic ? 'طلبات مكتملة بنجاح' : 'Successfully completed inquiries',
                    'icon' => 'heroicon-o-check-circle',
                    'tone' => 'blue',
                ],
            ],
        ];
    }
}
