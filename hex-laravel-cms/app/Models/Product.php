<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Spatie\Translatable\HasTranslations;

class Product extends Model
{
    use HasFactory, HasTranslations;

    protected $fillable = [
        'category_id',
        'slug',
        'name',
        'tag',
        'image',
        'gallery',
        'intro',
        'description',
        'features',
        'specs',
        'models',
        'verified',
        'source_url',
        'sort_order',
        'video_url',
        'video_file',
        'video_title',
        'videos',
        'downloadable_resources',
    ];

    public array $translatable = ['name', 'intro', 'description', 'video_title'];

    protected $casts = [
        'features' => 'array',
        'specs' => 'array',
        'models' => 'array',
        'verified' => 'boolean',
        'sort_order' => 'integer',
        'gallery' => 'array',
        'videos' => 'array',
        'downloadable_resources' => 'array',
    ];

    /**
     * Get the parent category.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Helper to get Arabic features list.
     */
    public function getFeaturesArAttribute(): array
    {
        $features = $this->features;
        if (is_array($features)) {
            if (isset($features['ar']) && is_array($features['ar'])) {
                return $features['ar'];
            }
            return $features;
        }
        return [];
    }

    /**
     * Helper to get English features list.
     */
    public function getFeaturesEnAttribute(): array
    {
        $features = $this->features;
        if (is_array($features)) {
            if (isset($features['en']) && is_array($features['en'])) {
                return $features['en'];
            }
            return $features;
        }
        return [];
    }

    protected static function booted(): void
    {
        $flushCache = function ($product) {
            \Illuminate\Support\Facades\Cache::forget('api_categories_active');

            $paths = ['/', '/products'];
            if (!empty($product->slug)) {
                $paths[] = "/products/{$product->slug}";
            }
            $originalSlug = $product->getOriginal('slug');
            if (!empty($originalSlug) && $originalSlug !== $product->slug) {
                $paths[] = "/products/{$originalSlug}";
            }

            \App\Services\FrontendRevalidator::revalidate(
                $paths,
                ['cms-data'],
                'product:' . ($product->slug ?? $product->id)
            );
        };

        static::saved($flushCache);
        static::deleted($flushCache);
    }
}
