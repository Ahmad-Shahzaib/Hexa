<?php

namespace App\Filament\Widgets;

use Filament\Widgets\Widget;

class CmsDashboardHeroWidget extends Widget
{
    protected static ?int $sort = 0;

    protected int | string | array $columnSpan = 'full';

    public function getColumnSpan(): int | string | array
    {
        return 'full';
    }

    protected static string $view = 'filament.widgets.cms-dashboard-hero';
}
