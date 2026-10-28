<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PageSectionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

        return [
            'id' => $this->id,
            'page' => $this->page,
            'section_key' => $this->section_key,
            'title' => $this->getTranslation('title', $locale, false) ?: $this->getTranslations('title'),
            'title_ar' => $this->getTranslation('title', 'ar', false),
            'title_en' => $this->getTranslation('title', 'en', false),
            'subtitle' => $this->getTranslation('subtitle', $locale, false) ?: $this->getTranslations('subtitle'),
            'subtitle_ar' => $this->getTranslation('subtitle', 'ar', false),
            'subtitle_en' => $this->getTranslation('subtitle', 'en', false),
            'content' => $this->getTranslation('content', $locale, false) ?: $this->getTranslations('content'),
            'content_ar' => $this->getTranslation('content', 'ar', false),
            'content_en' => $this->getTranslation('content', 'en', false),
            'media_url' => $this->formatMediaUrl($this->media_url),
            'meta' => $this->meta ?? [],
            'sort_order' => $this->sort_order,
        ];
    }

    protected function formatMediaUrl(?string $url): ?string
    {
        if (!$url) return null;
        if (str_starts_with($url, 'http://') || str_starts_with($url, 'https://')) {
            return $url;
        }
        if (str_starts_with($url, '/assets/')) {
            return $url;
        }
        if (str_starts_with($url, '/storage/')) {
            return asset(ltrim($url, '/'));
        }
        if (str_starts_with($url, 'storage/')) {
            return asset($url);
        }
        return asset('storage/' . $url);
    }
}
