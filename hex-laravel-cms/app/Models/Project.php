<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Project extends Model
{
    use HasFactory, HasTranslations;

    protected $fillable = [
        'slug',
        'title',
        'sector_tag',
        'description',
        'client_name',
        'image',
        'sort_order',
        'is_featured',
    ];

    public array $translatable = ['title', 'description'];

    protected $casts = [
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = [
        'title_ar',
        'title_en',
        'description_ar',
        'description_en',
    ];

    public function getTitleArAttribute(): ?string
    {
        return $this->getTranslation('title', 'ar', false) ?: '';
    }

    public function setTitleArAttribute($value): void
    {
        $this->setTranslation('title', 'ar', $value);
    }

    public function getTitleEnAttribute(): ?string
    {
        return $this->getTranslation('title', 'en', false) ?: '';
    }

    public function setTitleEnAttribute($value): void
    {
        $this->setTranslation('title', 'en', $value);
    }

    public function getDescriptionArAttribute(): ?string
    {
        return $this->getTranslation('description', 'ar', false) ?: '';
    }

    public function setDescriptionArAttribute($value): void
    {
        $this->setTranslation('description', 'ar', $value);
    }

    public function getDescriptionEnAttribute(): ?string
    {
        return $this->getTranslation('description', 'en', false) ?: '';
    }

    public function setDescriptionEnAttribute($value): void
    {
        $this->setTranslation('description', 'en', $value);
    }

    protected static function booted(): void
    {
        $flushCache = function ($project) {
            \App\Services\FrontendRevalidator::revalidate(
                ['/', '/projects'],
                ['cms-data'],
                'project:' . ($project->slug ?? $project->id)
            );
        };

        static::saved($flushCache);
        static::deleted($flushCache);
    }
}
