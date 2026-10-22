<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class BlogSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('blog', function (Builder $query) {
            $query->where('page', 'blog');
        });

        static::creating(function ($model) {
            $model->page = 'blog';
        });
    }
}
