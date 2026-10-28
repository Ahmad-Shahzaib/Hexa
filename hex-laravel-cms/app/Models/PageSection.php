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

    /**
     * Scope for active sections ordered by sort_order.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('sort_order', 'asc');
    }
}
