<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $locale = $request->query('locale', app()->getLocale());

        // Resolve Image URL: support both uploaded storage files and existing local/external URLs
        $resolvedImage = $this->image;
        if ($resolvedImage) {
            if (!str_starts_with($resolvedImage, 'http://') && !str_starts_with($resolvedImage, 'https://') && !str_starts_with($resolvedImage, '/')) {
                $resolvedImage = asset('storage/' . $resolvedImage);
            }
        }

        // Resolve Gallery Images
        $resolvedGallery = [];
        if (is_array($this->gallery)) {
            foreach ($this->gallery as $gImg) {
                if ($gImg) {
                    if (!str_starts_with($gImg, 'http://') && !str_starts_with($gImg, 'https://') && !str_starts_with($gImg, '/')) {
                        $resolvedGallery[] = asset('storage/' . $gImg);
                    } else {
                        $resolvedGallery[] = $gImg;
                    }
                }
            }
        }

        // Resolve Video URL: check if a direct video file was uploaded or external link provided
        $resolvedVideoUrl = $this->video_url;
        if ($this->video_file) {
            $resolvedVideoUrl = asset('storage/' . $this->video_file);
        }

        // Resolve Additional Videos
        $resolvedVideos = [];
        if (is_array($this->videos)) {
            foreach ($this->videos as $v) {
                $vUrl = $v['url'] ?? '';
                if (!empty($v['file'])) {
                    $vUrl = asset('storage/' . $v['file']);
                }
                $resolvedVideos[] = [
                    'title' => $v['title_' . $locale] ?? $v['title_en'] ?? $v['title_ar'] ?? ($v['title'] ?? ''),
                    'title_ar' => $v['title_ar'] ?? ($v['title'] ?? ''),
                    'title_en' => $v['title_en'] ?? ($v['title'] ?? ''),
                    'description' => $v['description_' . $locale] ?? $v['description_en'] ?? $v['description_ar'] ?? ($v['description'] ?? ''),
                    'description_ar' => $v['description_ar'] ?? ($v['description'] ?? ''),
                    'description_en' => $v['description_en'] ?? ($v['description'] ?? ''),
                    'url' => $vUrl,
                    'duration' => $v['duration'] ?? '2:45',
                ];
            }
        }

        // Resolve Downloadable Resources: support uploaded files (PDF, DOCX, ZIP, CAD, etc.) and direct URLs
        $resolvedResources = [];
        if (is_array($this->downloadable_resources)) {
            foreach ($this->downloadable_resources as $r) {
                $fUrl = $r['file_url'] ?? '';
                if (!empty($r['file_upload'])) {
                    $fUrl = asset('storage/' . $r['file_upload']);
                }

                // Detect file type if docx/pdf/cad/zip
                $fileType = $r['file_type'] ?? 'PDF';
                if (!empty($r['file_upload'])) {
                    $ext = strtolower(pathinfo($r['file_upload'], PATHINFO_EXTENSION));
                    if (in_array($ext, ['docx', 'doc'])) $fileType = 'DOC';
                    elseif ($ext === 'pdf') $fileType = 'PDF';
                    elseif (in_array($ext, ['zip', 'rar', '7z'])) $fileType = 'ZIP';
                    elseif (in_array($ext, ['dwg', 'dxf', 'rvt'])) $fileType = 'CAD';
                    elseif (in_array($ext, ['xlsx', 'xls'])) $fileType = 'XLS';
                }

                $resolvedResources[] = [
                    'id' => $r['id'] ?? strtolower($fileType) . '-' . uniqid(),
                    'title' => $r['title_' . $locale] ?? $r['title_en'] ?? $r['title_ar'] ?? ($r['title'] ?? ''),
                    'title_ar' => $r['title_ar'] ?? ($r['title'] ?? ''),
                    'title_en' => $r['title_en'] ?? ($r['title'] ?? ''),
                    'file_url' => $fUrl,
                    'file_type' => $fileType,
                    'file_size' => $r['file_size'] ?? '2.5 MB',
                    'category' => $r['category'] ?? 'datasheet',
                    'badge' => $r['badge_' . $locale] ?? $r['badge_en'] ?? $r['badge_ar'] ?? ($r['badge'] ?? 'مطابق لكود SBC 501'),
                    'badge_ar' => $r['badge_ar'] ?? ($r['badge'] ?? 'مطابق لكود SBC 501'),
                    'badge_en' => $r['badge_en'] ?? ($r['badge'] ?? 'SBC 501 Compliant'),
                ];
            }
        }

        // Resolve Features in both languages
        $featuresAr = [];
        $featuresEn = [];
        if (is_array($this->features)) {
            if (isset($this->features['ar']) && is_array($this->features['ar'])) {
                $featuresAr = $this->features['ar'];
            }
            if (isset($this->features['en']) && is_array($this->features['en'])) {
                $featuresEn = $this->features['en'];
            }
            if (empty($featuresAr) && empty($featuresEn)) {
                $featuresAr = $this->features;
                $featuresEn = $this->features;
            }
        }

        // Resolve Models
        $resolvedModels = [];
        if (is_array($this->models)) {
            foreach ($this->models as $m) {
                $mSpecs = [];
                if (!empty($m['specs']) && is_array($m['specs'])) {
                    foreach ($m['specs'] as $k => $v) {
                        $mSpecs[] = [
                            'label' => (string) $k,
                            'value' => (string) $v,
                        ];
                    }
                }
                $resolvedModels[] = [
                    'id' => $m['id'] ?? strtolower($m['model_code'] ?? ($m['modelCode'] ?? uniqid())),
                    'modelCode' => $m['model_code'] ?? ($m['modelCode'] ?? ''),
                    'name' => $m['name_' . $locale] ?? $m['name_en'] ?? $m['name_ar'] ?? ($m['name'] ?? ''),
                    'nameAr' => $m['name_ar'] ?? ($m['name'] ?? ''),
                    'nameEn' => $m['name_en'] ?? ($m['name'] ?? ''),
                    'capacity' => $m['capacity'] ?? '',
                    'idealForAr' => $m['ideal_for_ar'] ?? ($m['idealForAr'] ?? ''),
                    'idealForEn' => $m['ideal_for_en'] ?? ($m['idealForEn'] ?? ''),
                    'specs' => $mSpecs,
                ];
            }
        }

        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'tag' => $this->tag,
            'category_id' => $this->category_id,
            'category_slug' => $this->category?->slug,
            'category_name' => $this->category?->getTranslation('name', $locale, false),
            'category_name_ar' => $this->category?->getTranslation('name', 'ar', false),
            'category_name_en' => $this->category?->getTranslation('name', 'en', false),
            'name' => $this->getTranslation('name', $locale, false) ?: $this->getTranslations('name'),
            'name_ar' => $this->getTranslation('name', 'ar', false),
            'name_en' => $this->getTranslation('name', 'en', false),
            'image' => $resolvedImage,
            'gallery' => $resolvedGallery,
            'intro' => $this->getTranslation('intro', $locale, false) ?: $this->getTranslations('intro'),
            'intro_ar' => $this->getTranslation('intro', 'ar', false),
            'intro_en' => $this->getTranslation('intro', 'en', false),
            'description' => $this->getTranslation('description', $locale, false) ?: $this->getTranslations('description'),
            'description_ar' => $this->getTranslation('description', 'ar', false),
            'description_en' => $this->getTranslation('description', 'en', false),
            'features' => $locale === 'ar' ? $featuresAr : $featuresEn,
            'features_ar' => $featuresAr,
            'features_en' => $featuresEn,
            'specs' => $this->specs ?? [],
            'models' => $resolvedModels,
            'verified' => (bool) $this->verified,
            'source_url' => $this->source_url,
            'sort_order' => $this->sort_order,
            'video_url' => $resolvedVideoUrl,
            'video_file' => $this->video_file ? asset('storage/' . $this->video_file) : null,
            'video_title' => $this->getTranslation('video_title', $locale, false) ?: $this->getTranslations('video_title'),
            'video_title_ar' => $this->getTranslation('video_title', 'ar', false),
            'video_title_en' => $this->getTranslation('video_title', 'en', false),
            'videos' => $resolvedVideos,
            'downloadable_resources' => $resolvedResources,
        ];
    }
}
