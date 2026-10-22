<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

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
            'image' => $this->image,
            'published_at' => $this->published_at?->toIso8601String(),
        ];
    }
}
