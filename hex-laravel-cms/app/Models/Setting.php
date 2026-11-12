<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
        'group',
    ];

    protected $casts = [
        'value' => 'array',
    ];

    /**
     * Retrieve a setting value by key.
     */
    public static function get(string $key, mixed $default = null): mixed
    {
        $setting = static::where('key', $key)->first();
        return $setting ? ($setting->value ?? $default) : $default;
    }

    /**
     * Set a setting value by key.
     */
    public static function set(string $key, mixed $value, string $group = 'general'): self
    {
        return static::updateOrCreate(
            ['key' => $key],
            ['value' => $value, 'group' => $group]
        );
    }

    protected static function booted(): void
    {
        $flushCache = function ($setting) {
            \Illuminate\Support\Facades\Cache::forget('api_site_settings');
            \Illuminate\Support\Facades\Cache::forget('api_nav_header');
            \Illuminate\Support\Facades\Cache::forget('api_nav_footer');

            \App\Services\FrontendRevalidator::revalidate(
                ['/', '/contact', '/about', '/products', '/projects', '/cfm-calculator', '/blog', '/distributor', '/privacy'],
                ['cms-data'],
                'setting:' . ($setting->key ?? 'unknown')
            );
        };

        static::saved($flushCache);
        static::deleted($flushCache);
    }
}
