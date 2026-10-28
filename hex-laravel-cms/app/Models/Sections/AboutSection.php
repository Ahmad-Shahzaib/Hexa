<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class AboutSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('about', function (Builder $query) {
            $query->where('page', 'about');
        });

        static::creating(function ($model) {
            $model->page = 'about';
        });
    }
}
