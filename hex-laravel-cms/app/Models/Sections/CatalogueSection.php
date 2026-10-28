<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class CatalogueSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('catalogue', function (Builder $query) {
            $query->whereIn('page', ['catalogue', 'products']);
        });

        static::creating(function ($model) {
            $model->page = 'catalogue';
        });
    }
}
