<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->api(append: [
            \App\Http\Middleware\NoStoreCacheHeaders::class,
        ]);
        $middleware->validateCsrfTokens(except: [
            'api/*',
            'api/v1/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        $exceptions->render(function (\Symfony\Component\HttpKernel\Exception\HttpException $e, \Illuminate\Http\Request $request) {
            if ($e->getStatusCode() === 403 && $request->is('admin*') && ! $request->is('admin/login')) {
                $user = auth()->user();
                if ($user && method_exists($user, 'isInternal') && $user->isInternal() && $user->is_active) {
                    $currentPath = trim($request->path(), '/');

                    if ($currentPath !== 'admin') {
                        $isAr = app()->getLocale() === 'ar';
                        $msg = $isAr
                            ? 'ليس لديك الصلاحية الكافية للوصول إلى هذا القسم. تم توجيهك إلى لوحة التحكم الرئيسية.'
                            : 'You do not have permission to access that section; redirected to your main dashboard.';

                        try {
                            \Filament\Notifications\Notification::make()
                                ->title($isAr ? 'تنبيه الصلاحيات' : 'Access Restricted')
                                ->body($msg)
                                ->warning()
                                ->send();
                        } catch (\Throwable $ignored) {}

                        return new \Illuminate\Http\RedirectResponse(url('/admin'));
                    }
                }
            }
        });
    })->create();
