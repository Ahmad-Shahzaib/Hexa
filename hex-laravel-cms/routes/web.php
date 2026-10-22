<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect('/admin');
});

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
        if (Auth::attempt($credentials, $request->boolean('remember', (bool) $request->input('data.remember', false)))) {
            $request->session()->regenerate();
            return redirect()->intended('/admin');
        }
    }

    return redirect('/admin/login');
});

// Locale switcher route for admin panel
Route::get('/switch-locale/{locale}', function (Request $request, string $locale) {
    if (in_array($locale, ['ar', 'en'])) {
        $request->session()->put('locale', $locale);
    }
    return redirect()->back();
})->name('switch.locale');
