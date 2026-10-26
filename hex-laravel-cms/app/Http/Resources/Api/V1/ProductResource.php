<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'tag' => $this->tag,
            'category_id' => $this->category_id,
            'category_slug' => $this->category?->slug,
            'category_name' => $this->category?->getTranslation('name', $locale, false),
            'name' => $this->getTranslation('name', $locale, false) ?: $this->getTranslations('name'),
            'name_ar' => $this->getTranslation('name', 'ar', false),
            'name_en' => $this->getTranslation('name', 'en', false),
            'image' => $this->image,
            'intro' => $this->getTranslation('intro', $locale, false) ?: $this->getTranslations('intro'),
            'intro_ar' => $this->getTranslation('intro', 'ar', false),
            'intro_en' => $this->getTranslation('intro', 'en', false),
            'features' => $this->getTranslation('features', $locale, false) ?: $this->getTranslations('features'),
            'features_ar' => $this->getTranslation('features', 'ar', false),
            'features_en' => $this->getTranslation('features', 'en', false),
            'specs' => $this->specs ?? [],
            'verified' => (bool) $this->verified,
            'source_url' => $this->source_url,
            'sort_order' => $this->sort_order,
            'video_url' => $this->video_url,
            'video_title' => $this->getTranslation('video_title', $locale, false) ?: $this->getTranslations('video_title'),
            'video_title_ar' => $this->getTranslation('video_title', 'ar', false),
            'video_title_en' => $this->getTranslation('video_title', 'en', false),
            'videos' => $this->videos ?? [],
            'downloadable_resources' => $this->downloadable_resources ?? [],
        ];
    }
}
