<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class HomeSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('home', function (Builder $query) {
            $query->where('page', 'home');
        });

        static::creating(function ($model) {
            $model->page = 'home';
        });
    }
}
