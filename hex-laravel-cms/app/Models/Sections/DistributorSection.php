<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class DistributorSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('distributor', function (Builder $query) {
            $query->where('page', 'distributor');
        });

        static::creating(function ($model) {
            $model->page = 'distributor';
        });
    }
}
