<?php

namespace App\Models\Sections;

use App\Models\PageSection;
use Illuminate\Database\Eloquent\Builder;

class PrivacySection extends PageSection
{
    protected $table = 'page_sections';

    protected static function booted(): void
    {
        static::addGlobalScope('privacy', function (Builder $query) {
            $query->where('page', 'privacy');
        });

        static::creating(function ($model) {
            $model->page = 'privacy';
        });
    }
}
