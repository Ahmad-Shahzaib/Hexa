<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class CalculatorSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('calculator', function (Builder $query) {
            $query->whereIn('page', ['cfm_calculator', 'cfm-calculator']);
        });

        static::creating(function ($model) {
            $model->page = 'cfm_calculator';
        });
    }
}
