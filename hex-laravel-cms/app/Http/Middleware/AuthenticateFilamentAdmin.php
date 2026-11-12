<?php

namespace App\Http\Middleware;

use Filament\Facades\Filament;
use Filament\Http\Middleware\Authenticate as BaseAuthenticate;
use Filament\Models\Contracts\FilamentUser;
use Illuminate\Http\RedirectResponse;

class AuthenticateFilamentAdmin extends BaseAuthenticate
{
    /**
     * Handle an incoming request.
     * Intercept customer accounts and deactivated staff BEFORE they hit any 403 abort,
     * cleanly logging them out, invalidating the session, and returning a graceful 302 redirect
     * to the admin login page with an informative flash message.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @param  string  ...$guards
     * @return mixed
     */
    public function handle($request, \Closure $next, ...$guards)
    {
        $guard = Filament::auth();

        if ($guard->check()) {
            $user = $guard->user();
            $panel = Filament::getCurrentPanel();

            $canAccess = $user instanceof FilamentUser
                ? $user->canAccessPanel($panel)
                : (config('app.env') === 'local');

            if (! $canAccess) {
                $isCustomer = ($user instanceof \App\Models\User) && $user->isCustomer();
                $isInactive = ($user instanceof \App\Models\User) && ! $user->is_active;

                $guard->logout();
                $request->session()->invalidate();
                $request->session()->regenerateToken();

                $msg = $isCustomer
                    ? (app()->getLocale() === 'ar'
                        ? 'حسابات العملاء مخصصة لبوابة الموقع العام. يرجى تسجيل الدخول عبر بوابة العملاء على الموقع الإلكتروني.'
                        : 'Customer accounts cannot access the staff admin panel. Please sign in via the customer portal on the website.')
                    : ($isInactive
                        ? (app()->getLocale() === 'ar'
                            ? 'تم تعطيل هذا الحساب. يرجى التواصل مع إدارة النظام.'
                            : 'This account has been deactivated. Please contact the administrator.')
                        : (app()->getLocale() === 'ar'
                            ? 'غير مصرح لهذا الحساب بالدخول إلى لوحة تحكم الموظفين.'
                            : 'This account is not authorized to access the staff panel.'));

                $request->session()->flash('auth_error', $msg);

                return new RedirectResponse(Filament::getLoginUrl());
            }
        }

        return parent::handle($request, $next, ...$guards);
    }

    /**
     * Secondary fallback for panel authenticate call.
     */
    protected function authenticate($request, array $guards): void
    {
        $guard = Filament::auth();

        if (! $guard->check()) {
            $this->unauthenticated($request, $guards);

            return;
        }

        $this->auth->shouldUse(Filament::getAuthGuard());

        $user = $guard->user();
        $panel = Filament::getCurrentPanel();

        $canAccess = $user instanceof FilamentUser
            ? $user->canAccessPanel($panel)
            : (config('app.env') === 'local');

        if (! $canAccess) {
            $guard->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            $isCustomer = ($user instanceof \App\Models\User) && $user->isCustomer();
            $msg = $isCustomer
                ? 'حسابات العملاء مخصصة لبوابة الموقع العام. يرجى تسجيل الدخول عبر بوابة العملاء على الموقع الإلكتروني.'
                : 'تم تعطيل هذا الحساب أو ليس لديك صلاحية الوصول إلى لوحة تحكم الموظفين.';

            $request->session()->flash('auth_error', $msg);
            $this->unauthenticated($request, $guards);
        }
    }
}
