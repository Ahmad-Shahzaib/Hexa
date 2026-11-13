<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect('/admin');
});

// Generic login route name fallback to prevent RouteNotFoundException
Route::get('/login', function () {
    return redirect('/admin/login');
})->name('login');

// Fallback POST route for admin login to gracefully handle direct/native browser submissions
Route::post('/admin/login', function (Request $request) {
    $credentials = $request->only(['email', 'password']);

    // Check if form fields were serialized under Filament's data array
    if (!empty($request->input('data.email'))) {
        $credentials = [
            'email' => $request->input('data.email'),
            'password' => $request->input('data.password'),
        ];
    }

    if (!empty($credentials['email']) && !empty($credentials['password'])) {
        $user = \App\Models\User::where('email', strtolower(trim($credentials['email'])))->first();

        // 1. Check if user is an external customer
        if ($user && $user->user_type === \App\Models\User::TYPE_EXTERNAL) {
            $msg = app()->getLocale() === 'ar'
                ? 'حسابات العملاء مخصصة لبوابة الموقع العام. يرجى تسجيل الدخول عبر بوابة العملاء على الموقع الإلكتروني.'
                : 'Customer accounts cannot access the staff admin panel. Please sign in via the customer portal on the website.';

            return redirect('/admin/login')
                ->with('auth_error', $msg)
                ->withErrors(['email' => $msg]);
        }

        // 2. Check if user is deactivated
        if ($user && ! $user->is_active) {
            $msg = app()->getLocale() === 'ar'
                ? 'تم تعطيل هذا الحساب. يرجى التواصل مع إدارة النظام.'
                : 'This account has been deactivated. Please contact the administrator.';

            return redirect('/admin/login')
                ->with('auth_error', $msg)
                ->withErrors(['email' => $msg]);
        }

        if (Auth::attempt($credentials, $request->boolean('remember', (bool) $request->input('data.remember', false)))) {
            $authenticatedUser = Auth::user();

            if (! $authenticatedUser || ! $authenticatedUser->is_active || $authenticatedUser->user_type !== \App\Models\User::TYPE_INTERNAL) {
                Auth::logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();

                $msg = 'غير مصرح لهذا الحساب بالدخول إلى لوحة تحكم الموظفين.';
                return redirect('/admin/login')
                    ->with('auth_error', $msg)
                    ->withErrors(['email' => $msg]);
            }

            $request->session()->regenerate();
            $request->session()->forget('url.intended');
            return redirect('/admin');
        }
    }

    return redirect('/admin/login')->withErrors([
        'email' => __('filament-panels::pages/auth/login.messages.failed'),
    ]);
});

// Locale switcher route for admin panel
Route::get('/switch-locale/{locale}', function (Request $request, string $locale) {
    if (in_array($locale, ['ar', 'en'])) {
        $request->session()->put('locale', $locale);
    }
    return redirect()->back();
})->name('switch.locale');

// Authenticated in-editor live preview payload transformer (does not mutate DB)
Route::post('/admin/cms-preview/transform', function (Request $request) {
    $user = $request->user();
    if (!$user || !$user->is_active || $user->user_type !== \App\Models\User::TYPE_INTERNAL) {
        return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
    }

    $sourceKey = (string) $request->input('source_key', 'page_section');
    $rawData = $request->input('data', []);
    $recordId = $request->input('record_id');

    $payload = \App\Support\CmsPreviewMapper::transformDraft(
        $sourceKey,
        is_array($rawData) ? $rawData : [],
        is_numeric($recordId) ? (int) $recordId : null
    );

    return response()->json([
        'success' => true,
        'payload' => $payload,
    ]);
})->middleware(['web'])->name('cms.preview.transform');
