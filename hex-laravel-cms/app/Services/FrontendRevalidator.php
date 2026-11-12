<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class FrontendRevalidator
{
    /**
     * Avoid stalling multi-row saves within a single request if frontend is unreachable.
     */
    protected static bool $connectionFailed = false;

    /**
     * Notify Next.js frontend to revalidate cached data/routes immediately.
     *
     * @param  array<int, string>  $paths
     * @param  array<int, string>  $tags
     */
    public static function revalidate(array $paths = ['/'], array $tags = ['cms-data'], ?string $source = null): void
    {
        if (static::$connectionFailed) {
            return;
        }

        $frontendUrl = rtrim((string) config('frontend.url', env('FRONTEND_URL', '')), '/');
        if ($frontendUrl === '') {
            return;
        }

        $secret = (string) config('frontend.revalidate_secret', env('FRONTEND_REVALIDATE_SECRET', ''));
        $timeout = (float) config('frontend.timeout', 2.0);
        $endpoint = "{$frontendUrl}/api/revalidate";

        $cleanPaths = array_values(array_unique(array_filter(array_map(
            static fn ($path) => '/' . ltrim((string) $path, '/'),
            $paths
        ))));

        if (empty($cleanPaths)) {
            $cleanPaths = ['/'];
        }

        try {
            $request = Http::connectTimeout(1)
                ->timeout($timeout)
                ->acceptJson();

            if ($secret !== '') {
                $request = $request->withHeaders([
                    'x-revalidate-secret' => $secret,
                ]);
            }

            $response = $request->post($endpoint, [
                'paths' => $cleanPaths,
                'tags' => array_values(array_unique($tags)),
                'revalidateLayout' => true,
                'source' => $source,
                'timestamp' => now()->toIso8601String(),
            ]);

            if ($response->failed()) {
                Log::warning('Frontend revalidation responded with non-2xx status', [
                    'endpoint' => $endpoint,
                    'status' => $response->status(),
                    'source' => $source,
                ]);
            }
        } catch (\Throwable $e) {
            static::$connectionFailed = true;
            Log::warning('Frontend revalidation request failed', [
                'endpoint' => $endpoint,
                'source' => $source,
                'error' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Map a CMS page identifier to one or more frontend routes.
     *
     * @return array<int, string>
     */
    public static function pathsForPage(string $page): array
    {
        $normalized = str_replace('_', '-', strtolower(trim($page)));

        return match ($normalized) {
            'home' => ['/'],
            'about' => ['/about'],
            'projects' => ['/projects'],
            'catalogue', 'products' => ['/products'],
            'blog', 'articles', 'bulletin' => ['/blog'],
            'cfm-calculator' => ['/cfm-calculator'],
            'contact' => ['/contact'],
            'distributor' => ['/distributor', '/become-a-distributor'],
            'privacy' => ['/privacy'],
            default => ['/'],
        };
    }
}
