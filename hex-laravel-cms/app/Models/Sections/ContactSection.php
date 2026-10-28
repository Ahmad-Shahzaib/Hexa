<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class ContactSection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('contact', function (Builder $query) {
            $query->where('page', 'contact');
        });

        static::creating(function ($model) {
            $model->page = 'contact';
        });
    }
}
