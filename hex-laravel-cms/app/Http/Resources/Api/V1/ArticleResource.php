<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

        $fallbackBySlugAsset = [
            '/assets/blog-cfd.webp' => '/assets/ventilation.webp',
            '/assets/blog-acoustic.webp' => '/assets/about-lab.webp',
            '/assets/blog-sbc.webp' => '/assets/about-engineering.webp',
            '/assets/blog-hydraulic.webp' => '/assets/filter.webp',
            '/assets/blog-hero.webp' => '/assets/about-engineering.webp',
        ];

        $resolvedImage = $this->image;
        if ($resolvedImage) {
            if (isset($fallbackBySlugAsset[$resolvedImage]) && !file_exists(public_path(ltrim($resolvedImage, '/')))) {
                $resolvedImage = $fallbackBySlugAsset[$resolvedImage];
            } elseif (!str_starts_with($resolvedImage, 'http://') && !str_starts_with($resolvedImage, 'https://') && !str_starts_with($resolvedImage, '/')) {
                $resolvedImage = asset('storage/' . ltrim($resolvedImage, '/'));
            }
        } else {
            $resolvedImage = '/assets/about-engineering.webp';
        }

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'category' => $this->category,
            'title' => $this->getTranslation('title', $locale, false) ?: $this->getTranslations('title'),
            'title_ar' => $this->getTranslation('title', 'ar', false),
            'title_en' => $this->getTranslation('title', 'en', false),
            'excerpt' => $this->getTranslation('excerpt', $locale, false) ?: $this->getTranslations('excerpt'),
            'excerpt_ar' => $this->getTranslation('excerpt', 'ar', false),
            'excerpt_en' => $this->getTranslation('excerpt', 'en', false),
            'content' => $this->getTranslation('content', $locale, false) ?: $this->getTranslations('content'),
            'content_ar' => $this->getTranslation('content', 'ar', false),
            'content_en' => $this->getTranslation('content', 'en', false),
            'read_time' => $this->getTranslation('read_time', $locale, false) ?: $this->getTranslations('read_time'),
            'read_time_ar' => $this->getTranslation('read_time', 'ar', false),
            'read_time_en' => $this->getTranslation('read_time', 'en', false),
            'image' => $resolvedImage,
            'is_published' => (bool) $this->is_published,
            'published_at' => $this->published_at?->toIso8601String(),
        ];
    }
}
