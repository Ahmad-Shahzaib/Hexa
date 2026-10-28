<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class ProjectSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('projects', function (Builder $query) {
            $query->where('page', 'projects');
        });

        static::creating(function ($model) {
            $model->page = 'projects';
        });
    }
}
