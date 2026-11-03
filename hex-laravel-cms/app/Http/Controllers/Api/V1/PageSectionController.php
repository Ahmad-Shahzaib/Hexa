<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\PageSectionResource;
use App\Models\PageSection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class PageSectionController extends Controller
{
    /**
     * Get all active sections for a specific page.
     */
    public function index(Request $request, string $page): JsonResponse
    {
        $cacheKey = "api_page_sections_{$page}";

        $data = Cache::remember($cacheKey, 3600, function () use ($page) {
            $normalizedUnderscore = str_replace('-', '_', $page);
            $normalizedDash = str_replace('_', '-', $page);

            $sections = PageSection::whereIn('page', [$page, $normalizedUnderscore, $normalizedDash])
                ->active()
                ->orderBy('sort_order', 'asc')
                ->get();

            $byKey = [];
            foreach ($sections as $section) {
                $byKey[$section->section_key] = (new PageSectionResource($section))->resolve();
            }

            return [
                'success' => true,
                'page' => $page,
                'count' => $sections->count(),
                'sections' => array_values($byKey),
                'by_key' => $byKey,
                'data' => $byKey,
            ];
        });

        return response()->json($data);
    }

    /**
     * Get a specific section by section_key.
     */
    public function show(Request $request, string $sectionKey): JsonResponse
    {
        $cacheKey = "api_section_key_{$sectionKey}";

        $data = Cache::remember($cacheKey, 3600, function () use ($sectionKey) {
            $section = PageSection::where('section_key', $sectionKey)
                ->where('is_active', true)
                ->firstOrFail();

            return [
                'success' => true,
                'data' => (new PageSectionResource($section))->resolve(),
            ];
        });

        return response()->json($data);
    }
}
