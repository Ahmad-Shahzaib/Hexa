<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ProductResource;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a paginated listing of products with category and search filters.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Product::with('category');

        // Filter by Category slug
        if ($categorySlug = $request->query('category')) {
            $query->whereHas('category', function ($q) use ($categorySlug) {
                $q->where('slug', $categorySlug);
            });
        }

        // Filter by Search term
        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('tag', 'like', "%{$search}%")
                  ->orWhere('intro', 'like', "%{$search}%");
            });
        }

        // Filter by verified only by default
        if ($request->boolean('verified_only', true)) {
            $query->where('verified', true);
        }

        $perPage = (int) $request->query('per_page', 12);
        $products = $query->orderBy('sort_order', 'asc')
            ->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => ProductResource::collection($products),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
        ]);
    }

    /**
     * Display the specified product with related products in same category.
     */
    public function show(Request $request, string $slug): JsonResponse
    {
        $product = Product::with('category')
            ->where('slug', $slug)
            ->firstOrFail();

        // Dynamically pull 3 related products in same category
        $relatedProducts = Product::with('category')
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->orderBy('sort_order', 'asc')
            ->take(3)
            ->get();

        return response()->json([
            'success' => true,
            'data' => new ProductResource($product),
            'related_products' => ProductResource::collection($relatedProducts),
        ]);
    }
}
