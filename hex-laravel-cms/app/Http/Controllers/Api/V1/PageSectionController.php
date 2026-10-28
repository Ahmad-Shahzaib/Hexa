<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\PageSectionResource;
use App\Models\PageSection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PageSectionController extends Controller
{
    /**
     * Get all active sections for a specific page.
     */
    public function index(Request $request, string $page): JsonResponse
    {
        $normalizedUnderscore = str_replace('-', '_', $page);
        $normalizedDash = str_replace('_', '-', $page);

        $sections = PageSection::whereIn('page', [$page, $normalizedUnderscore, $normalizedDash])
            ->active()
            ->orderBy('sort_order', 'asc')
            ->get();

        $byKey = [];
        foreach ($sections as $section) {
            $byKey[$section->section_key] = (new PageSectionResource($section))->toArray($request);
        }

        return response()->json([
            'success' => true,
            'page' => $page,
            'count' => $sections->count(),
            'sections' => PageSectionResource::collection($sections),
            'by_key' => $byKey,
            'data' => $byKey,
        ]);
    }

    /**
     * Get a specific section by section_key.
     */
    public function show(Request $request, string $sectionKey): JsonResponse
    {
        $section = PageSection::where('section_key', $sectionKey)
            ->where('is_active', true)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => new PageSectionResource($section),
        ]);
    }
}
