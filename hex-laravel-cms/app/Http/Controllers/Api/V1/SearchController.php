<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use App\Models\PageSection;
use App\Models\Product;
use App\Models\Project;
use App\Services\FrontendRevalidator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    /**
     * Global bilingual site search across products, categories, bulletin articles,
     * reference projects, and CMS page sections.
     */
    public function index(Request $request): JsonResponse
    {
        $query = trim((string) $request->query('q', ''));
        $limit = min(50, max(1, (int) $request->query('limit', 24)));

        if (mb_strlen($query) < 1) {
            return response()->json([
                'success' => true,
                'query' => '',
                'total' => 0,
                'groups' => [
                    'products' => [],
                    'categories' => [],
                    'articles' => [],
                    'projects' => [],
                    'pages' => [],
                ],
                'results' => [],
            ]);
        }

        $needle = mb_strtolower($query, 'UTF-8');
        $tokens = preg_split('/\s+/u', $needle, -1, PREG_SPLIT_NO_EMPTY) ?: [];

        $matches = static function (array $fields) use ($needle, $tokens): bool {
            $combined = '';
            foreach ($fields as $field) {
                if (is_array($field)) {
                    $flat = json_encode($field, JSON_UNESCAPED_UNICODE) ?: '';
                } else {
                    $flat = strip_tags((string) $field);
                }
                if ($flat !== '') {
                    $combined .= ' ' . $flat;
                }
            }
            if ($combined === '') {
                return false;
            }
            if (mb_stripos($combined, $needle, 0, 'UTF-8') !== false) {
                return true;
            }
            if (count($tokens) > 1) {
                foreach ($tokens as $token) {
                    if (mb_stripos($combined, $token, 0, 'UTF-8') === false) {
                        return false;
                    }
                }
                return true;
            }
            return false;
        };

        $resolveMedia = static function (?string $path): ?string {
            if (!$path) {
                return null;
            }
            if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
                return $path;
            }
            return asset('storage/' . ltrim($path, '/'));
        };

        // 1. Products (including model codes & specs)
        $productResults = [];
        foreach (Product::with('category')->orderBy('sort_order', 'asc')->get() as $product) {
            $nameAr = (string) ($product->getTranslation('name', 'ar', false) ?: $product->slug);
            $nameEn = (string) ($product->getTranslation('name', 'en', false) ?: $product->slug);
            $introAr = (string) $product->getTranslation('intro', 'ar', false);
            $introEn = (string) $product->getTranslation('intro', 'en', false);
            $descAr = (string) $product->getTranslation('description', 'ar', false);
            $descEn = (string) $product->getTranslation('description', 'en', false);
            $catAr = (string) ($product->category?->getTranslation('name', 'ar', false) ?? '');
            $catEn = (string) ($product->category?->getTranslation('name', 'en', false) ?? '');

            if ($matches([
                $nameAr, $nameEn, $product->slug, $product->tag,
                $introAr, $introEn, $descAr, $descEn,
                $catAr, $catEn,
                $product->models, $product->specs, $product->features,
            ])) {
                $productResults[] = [
                    'id' => 'product-' . $product->id,
                    'type' => 'product',
                    'title_ar' => $nameAr,
                    'title_en' => $nameEn,
                    'subtitle_ar' => $introAr ?: mb_substr(strip_tags($descAr), 0, 120),
                    'subtitle_en' => $introEn ?: mb_substr(strip_tags($descEn), 0, 120),
                    'badge_ar' => $catAr ?: ($product->tag ?: 'منتج معتمد'),
                    'badge_en' => $catEn ?: ($product->tag ?: 'Product'),
                    'url' => '/products/' . $product->slug,
                    'image' => $resolveMedia($product->image),
                ];
            }
        }
        $productResults = array_slice($productResults, 0, $limit);

        // 2. Categories
        $categoryResults = [];
        foreach (Category::where('is_active', true)->orderBy('sort_order', 'asc')->get() as $category) {
            $nameAr = (string) ($category->getTranslation('name', 'ar', false) ?: $category->slug);
            $nameEn = (string) ($category->getTranslation('name', 'en', false) ?: $category->slug);
            if ($matches([$nameAr, $nameEn, $category->slug])) {
                $categoryResults[] = [
                    'id' => 'category-' . $category->id,
                    'type' => 'category',
                    'title_ar' => $nameAr,
                    'title_en' => $nameEn,
                    'subtitle_ar' => 'تصفح جميع المنتجات ضمن قسم ' . $nameAr,
                    'subtitle_en' => 'Browse all systems in ' . $nameEn,
                    'badge_ar' => 'تصنيف منتجات',
                    'badge_en' => 'Category',
                    'url' => '/products/category/' . $category->slug,
                    'image' => null,
                ];
            }
        }
        $categoryResults = array_slice($categoryResults, 0, $limit);

        // 3. Engineering Bulletin Articles
        $articleResults = [];
        foreach (Article::published()->orderByDesc('published_at')->get() as $article) {
            $titleAr = (string) ($article->getTranslation('title', 'ar', false) ?: $article->slug);
            $titleEn = (string) ($article->getTranslation('title', 'en', false) ?: $article->slug);
            $excerptAr = (string) $article->getTranslation('excerpt', 'ar', false);
            $excerptEn = (string) $article->getTranslation('excerpt', 'en', false);
            $contentAr = (string) $article->getTranslation('content', 'ar', false);
            $contentEn = (string) $article->getTranslation('content', 'en', false);

            if ($matches([$titleAr, $titleEn, $excerptAr, $excerptEn, $contentAr, $contentEn, $article->category, $article->slug])) {
                $articleResults[] = [
                    'id' => 'article-' . $article->id,
                    'type' => 'article',
                    'title_ar' => $titleAr,
                    'title_en' => $titleEn,
                    'subtitle_ar' => $excerptAr ?: mb_substr(strip_tags($contentAr), 0, 120),
                    'subtitle_en' => $excerptEn ?: mb_substr(strip_tags($contentEn), 0, 120),
                    'badge_ar' => $article->category ?: 'النشرة الهندسية',
                    'badge_en' => $article->category ?: 'Engineering Bulletin',
                    'url' => '/blog/' . $article->slug,
                    'image' => $resolveMedia($article->image),
                ];
            }
        }
        $articleResults = array_slice($articleResults, 0, $limit);

        // 4. Reference Projects
        $projectResults = [];
        foreach (Project::orderBy('sort_order', 'asc')->get() as $project) {
            $titleAr = (string) ($project->getTranslation('title', 'ar', false) ?: $project->slug);
            $titleEn = (string) ($project->getTranslation('title', 'en', false) ?: $project->slug);
            $descAr = (string) $project->getTranslation('description', 'ar', false);
            $descEn = (string) $project->getTranslation('description', 'en', false);

            if ($matches([$titleAr, $titleEn, $descAr, $descEn, $project->client_name, $project->sector_tag, $project->slug])) {
                $projectResults[] = [
                    'id' => 'project-' . $project->id,
                    'type' => 'project',
                    'title_ar' => $titleAr,
                    'title_en' => $titleEn,
                    'subtitle_ar' => mb_substr(strip_tags($descAr), 0, 140),
                    'subtitle_en' => mb_substr(strip_tags($descEn), 0, 140),
                    'badge_ar' => $project->sector_tag ?: 'مشروع معتمد',
                    'badge_en' => $project->sector_tag ?: 'Project',
                    'url' => '/projects',
                    'image' => $resolveMedia($project->image),
                ];
            }
        }
        $projectResults = array_slice($projectResults, 0, $limit);

        // 5. CMS Page Sections + Core Site Directory
        $pageResultsByUrl = [];
        $pageMetaLabels = [
            '/' => ['ar' => 'الصفحة الرئيسية', 'en' => 'Home Page'],
            '/about' => ['ar' => 'حول HEX للصناعات الدولية', 'en' => 'About HEX Industrial'],
            '/products' => ['ar' => 'كتالوج المنتجات والأنظمة', 'en' => 'Certified Products Catalogue'],
            '/projects' => ['ar' => 'المشاريع والاعتمادات الهندسية', 'en' => 'Projects & Accreditations'],
            '/cfm-calculator' => ['ar' => 'حاسبة تدفق الهواء CFM', 'en' => 'CFM Airflow Calculator'],
            '/blog' => ['ar' => 'النشرة الهندسية والمقالات', 'en' => 'Engineering Bulletin'],
            '/distributor' => ['ar' => 'برنامج الموزعين المعتمدين', 'en' => 'Become an Authorized Distributor'],
            '/contact' => ['ar' => 'اتصل بنا وحجز استشارة', 'en' => 'Contact Us & Engineering Consultation'],
            '/privacy' => ['ar' => 'سياسة الخصوصية والضمان', 'en' => 'Privacy & Warranty Policy'],
        ];

        foreach (PageSection::active()->orderBy('sort_order', 'asc')->get() as $section) {
            $titleAr = (string) $section->getTranslation('title', 'ar', false);
            $titleEn = (string) $section->getTranslation('title', 'en', false);
            $subAr = (string) $section->getTranslation('subtitle', 'ar', false);
            $subEn = (string) $section->getTranslation('subtitle', 'en', false);
            $descAr = (string) $section->getTranslation('content', 'ar', false);
            $descEn = (string) $section->getTranslation('content', 'en', false);

            if ($matches([$titleAr, $titleEn, $subAr, $subEn, $descAr, $descEn, $section->meta, $section->page])) {
                $targetUrl = FrontendRevalidator::pathsForPage((string) $section->page)[0] ?? '/';
                if (!isset($pageResultsByUrl[$targetUrl])) {
                    $label = $pageMetaLabels[$targetUrl] ?? ['ar' => $section->page, 'en' => ucfirst($section->page)];
                    $pageResultsByUrl[$targetUrl] = [
                        'id' => 'page-' . md5($targetUrl),
                        'type' => 'page',
                        'title_ar' => $titleAr ?: $label['ar'],
                        'title_en' => $titleEn ?: $label['en'],
                        'subtitle_ar' => mb_substr(strip_tags($descAr ?: ($subAr ?: $label['ar'])), 0, 140),
                        'subtitle_en' => mb_substr(strip_tags($descEn ?: ($subEn ?: $label['en'])), 0, 140),
                        'badge_ar' => $label['ar'],
                        'badge_en' => $label['en'],
                        'url' => $targetUrl,
                        'image' => $resolveMedia($section->media_url),
                    ];
                }
            }
        }

        // Also match core directory names directly (e.g. searching "calculator", "contact", "distributor")
        foreach ($pageMetaLabels as $url => $label) {
            if (!isset($pageResultsByUrl[$url]) && $matches([$label['ar'], $label['en'], $url])) {
                $pageResultsByUrl[$url] = [
                    'id' => 'page-' . md5($url),
                    'type' => 'page',
                    'title_ar' => $label['ar'],
                    'title_en' => $label['en'],
                    'subtitle_ar' => 'الانتقال مباشرة إلى ' . $label['ar'],
                    'subtitle_en' => 'Go directly to ' . $label['en'],
                    'badge_ar' => 'صفحة رئيسية',
                    'badge_en' => 'Page',
                    'url' => $url,
                    'image' => null,
                ];
            }
        }

        $pageResults = array_slice(array_values($pageResultsByUrl), 0, $limit);
        $combined = array_merge($productResults, $categoryResults, $articleResults, $projectResults, $pageResults);

        return response()->json([
            'success' => true,
            'query' => $query,
            'total' => count($combined),
            'counts' => [
                'products' => count($productResults),
                'categories' => count($categoryResults),
                'articles' => count($articleResults),
                'projects' => count($projectResults),
                'pages' => count($pageResults),
            ],
            'groups' => [
                'products' => $productResults,
                'categories' => $categoryResults,
                'articles' => $articleResults,
                'projects' => $projectResults,
                'pages' => $pageResults,
            ],
            'results' => $combined,
        ]);
    }
}
