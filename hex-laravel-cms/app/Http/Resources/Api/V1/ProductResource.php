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
            'name' => $this->getTranslation('name', $locale, false) ?: $this->getTranslations('name'),
            'name_ar' => $this->getTranslation('name', 'ar', false),
            'name_en' => $this->getTranslation('name', 'en', false),
            'image' => $resolvedImage,
            'gallery' => $resolvedGallery,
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
