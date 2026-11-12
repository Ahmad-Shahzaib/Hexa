<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class PageSection extends Model
{
    use HasFactory, HasTranslations;

    protected $fillable = [
        'page',
        'section_key',
        'title',
        'subtitle',
        'content',
        'media_url',
        'meta',
        'sort_order',
        'is_active',
    ];

    public array $translatable = ['title', 'subtitle', 'content'];

    protected $casts = [
        'meta' => 'array',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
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

    public function getSubtitleArAttribute(): ?string
    {
        return $this->getTranslation('subtitle', 'ar', false) ?: '';
    }

    public function setSubtitleArAttribute($value): void
    {
        $this->setTranslation('subtitle', 'ar', $value);
    }

    public function getSubtitleEnAttribute(): ?string
    {
        return $this->getTranslation('subtitle', 'en', false) ?: '';
    }

    public function setSubtitleEnAttribute($value): void
    {
        $this->setTranslation('subtitle', 'en', $value);
    }

    public function getContentArAttribute(): ?string
    {
        return $this->getTranslation('content', 'ar', false) ?: '';
    }

    public function setContentArAttribute($value): void
    {
        $this->setTranslation('content', 'ar', $value);
    }

    public function getContentEnAttribute(): ?string
    {
        return $this->getTranslation('content', 'en', false) ?: '';
    }

    public function setContentEnAttribute($value): void
    {
        $this->setTranslation('content', 'en', $value);
    }

    /**
     * Scope for active sections ordered by sort_order.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('sort_order', 'asc');
    }

    protected static function booted(): void
    {
        $flushCache = function ($section) {
            $pages = array_filter([
                $section->page,
                $section->getOriginal('page'),
            ]);

            foreach ($pages as $page) {
                \Illuminate\Support\Facades\Cache::forget("api_page_sections_{$page}");
                \Illuminate\Support\Facades\Cache::forget("api_page_sections_" . str_replace('-', '_', $page));
                \Illuminate\Support\Facades\Cache::forget("api_page_sections_" . str_replace('_', '-', $page));
            }

            $keys = array_filter([
                $section->section_key,
                $section->getOriginal('section_key'),
            ]);
            foreach ($keys as $key) {
                \Illuminate\Support\Facades\Cache::forget("api_section_key_{$key}");
            }

            $paths = ['/'];
            foreach ($pages as $page) {
                $paths = array_merge($paths, \App\Services\FrontendRevalidator::pathsForPage((string) $page));
            }

            \App\Services\FrontendRevalidator::revalidate(
                $paths,
                ['cms-data'],
                'page_section:' . $section->section_key
            );
        };

        static::saved($flushCache);
        static::deleted($flushCache);
    }
}
