<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'sector_tag' => $this->sector_tag,
            'client_name' => $this->client_name,
            'title' => $this->getTranslation('title', $locale, false) ?: $this->getTranslations('title'),
            'title_ar' => $this->getTranslation('title', 'ar', false),
            'title_en' => $this->getTranslation('title', 'en', false),
            'description' => $this->getTranslation('description', $locale, false) ?: $this->getTranslations('description'),
            'description_ar' => $this->getTranslation('description', 'ar', false),
            'description_en' => $this->getTranslation('description', 'en', false),
            'image' => $this->image,
            'is_featured' => (bool) $this->is_featured,
            'sort_order' => $this->sort_order,
        ];
    }
}
