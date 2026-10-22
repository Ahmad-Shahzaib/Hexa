<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ProjectResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    /**
     * Display a listing of projects categorized by sector.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Project::query();

        if ($sector = $request->query('sector')) {
            $query->where('sector_tag', strtoupper($sector));
        }

        if ($request->boolean('featured_only')) {
            $query->where('is_featured', true);
        }

        $projects = $query->orderBy('sort_order', 'asc')->get();

        // Also group by sector for direct Next.js grid rendering
        $bySector = [
            'RESIDENTIAL' => [],
            'COMMERCIAL' => [],
            'HEAVY INDUSTRIAL' => [],
            'HOSPITALITY' => [],
        ];

        foreach ($projects as $project) {
            $bySector[$project->sector_tag][] = (new ProjectResource($project))->toArray($request);
        }

        return response()->json([
            'success' => true,
            'total' => $projects->count(),
            'data' => ProjectResource::collection($projects),
            'by_sector' => $bySector,
        ]);
    }

    /**
     * Display the specified project.
     */
    public function show(Request $request, string $slug): JsonResponse
    {
        $project = Project::where('slug', $slug)->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => new ProjectResource($project),
        ]);
    }
}
