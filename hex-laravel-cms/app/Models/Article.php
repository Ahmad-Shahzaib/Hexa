<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Article extends Model
{
    use HasFactory, HasTranslations;

    protected $fillable = [
        'slug',
        'title',
        'category',
        'excerpt',
        'content',
        'read_time',
        'image',
        'published_at',
        'is_published',
    ];

    public array $translatable = ['title', 'excerpt', 'content', 'read_time'];

    protected $casts = [
        'published_at' => 'datetime',
        'is_published' => 'boolean',
    ];

    /**
     * Scope for published articles.
     */
    public function scopePublished($query)
    {
        return $query->where('is_published', true)
            ->where(function ($q) {
                $q->whereNull('published_at')
                    ->orWhere('published_at', '<=', now());
            });
    }

    protected static function booted(): void
    {
        $flushCache = function ($article) {
            $paths = ['/', '/blog'];
            if (!empty($article->slug)) {
                $paths[] = "/blog/{$article->slug}";
            }
            $originalSlug = $article->getOriginal('slug');
            if (!empty($originalSlug) && $originalSlug !== $article->slug) {
                $paths[] = "/blog/{$originalSlug}";
            }

            \App\Services\FrontendRevalidator::revalidate(
                $paths,
                ['cms-data'],
                'article:' . ($article->slug ?? $article->id)
            );
        };

        static::saved($flushCache);
        static::deleted($flushCache);
    }
}
