<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\CategoryResource;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class CategoryController extends Controller
{
    /**
     * Display a listing of active categories with product counts.
     */
    public function index(Request $request): JsonResponse
    {
        $data = Cache::remember('api_categories_active', 3600, function () {
            $categories = Category::where('is_active', true)
                ->withCount(['products' => function ($query) {
                    $query->where('verified', true);
                }])
                ->orderBy('sort_order', 'asc')
                ->get();

            return [
                'success' => true,
                'data' => CategoryResource::collection($categories)->resolve(),
            ];
        });

        return response()->json($data);
    }

    /**
     * Display the specified category with its products.
     */
    public function show(Request $request, string $slug): JsonResponse
    {
        $category = Category::where('slug', $slug)
            ->where('is_active', true)
            ->with(['products' => function ($query) {
                $query->orderBy('sort_order', 'asc');
            }])
            ->withCount('products')
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => new CategoryResource($category),
        ]);
    }
}
