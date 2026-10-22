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
        'intro',
        'features',
        'specs',
        'verified',
        'source_url',
        'sort_order',
    ];

    public array $translatable = ['name', 'intro', 'features'];

    protected $casts = [
        'features' => 'array',
        'specs' => 'array',
        'verified' => 'boolean',
        'sort_order' => 'integer',
    ];

    /**
     * Get the parent category.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
