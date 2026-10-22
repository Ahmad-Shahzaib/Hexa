<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'name' => $this->getTranslation('name', $locale, false) ?: $this->getTranslations('name'),
            'name_ar' => $this->getTranslation('name', 'ar', false),
            'name_en' => $this->getTranslation('name', 'en', false),
            'icon' => $this->icon,
            'sort_order' => $this->sort_order,
            'products_count' => $this->whenCounted('products'),
            'products' => ProductResource::collection($this->whenLoaded('products')),
        ];
    }
}
