<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Translatable\HasTranslations;

class Category extends Model
{
    use HasFactory, HasTranslations;

    protected $fillable = [
        'slug',
        'name',
        'icon',
        'sort_order',
        'is_active',
    ];

    public array $translatable = ['name'];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    /**
     * Get the products in this category.
     */
    public function products(): HasMany
    {
        return $this->hasMany(Product::class)->orderBy('sort_order', 'asc');
    }

    protected static function booted(): void
    {
        $flushCache = function ($category) {
            \Illuminate\Support\Facades\Cache::forget('api_categories_active');

            $paths = ['/', '/products'];
            if (!empty($category->slug)) {
                $paths[] = "/products/category/{$category->slug}";
            }
            $originalSlug = $category->getOriginal('slug');
            if (!empty($originalSlug) && $originalSlug !== $category->slug) {
                $paths[] = "/products/category/{$originalSlug}";
            }

            \App\Services\FrontendRevalidator::revalidate(
                $paths,
                ['cms-data'],
                'category:' . ($category->slug ?? $category->id)
            );
        };

        static::saved($flushCache);
        static::deleted($flushCache);
    }
}
