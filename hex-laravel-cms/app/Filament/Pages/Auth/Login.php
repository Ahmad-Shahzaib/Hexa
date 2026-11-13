<?php

namespace App\Filament\Pages\Auth;

use DanHarrin\LivewireRateLimiting\Exceptions\TooManyRequestsException;
use DanHarrin\LivewireRateLimiting\WithRateLimiting;
use Filament\Actions\Action;
use Filament\Facades\Filament;
use Filament\Forms\Components\Checkbox;
use Filament\Forms\Components\Component;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Form;
use Filament\Http\Responses\Auth\Contracts\LoginResponse;
use Filament\Models\Contracts\FilamentUser;
use Filament\Notifications\Notification;
use Filament\Pages\Auth\Login as BaseLogin;
use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Validation\ValidationException;

class Login extends BaseLogin
{
    use WithRateLimiting;

    protected static string $view = 'filament.pages.auth.login';
    protected static string $layout = 'filament.layouts.auth';

    /**
     * @var array<string, mixed> | null
     */
    public ?array $data = [
        'email' => 'admin@gmail.com',
        'password' => '12345678',
        'remember' => true,
    ];

    public function mount(): void
    {
        if (Filament::auth()->check()) {
            redirect()->intended(Filament::getUrl());
        }

        $this->form->fill([
            'email' => 'admin@gmail.com',
            'password' => '12345678',
            'remember' => true,
        ]);
    }

    public function getTitle(): string | Htmlable
    {
        return app()->getLocale() === 'ar' ? 'تسجيل الدخول - مصنع هيكسا' : 'Log in to your account - HEX';
    }

    public function getHeading(): string | Htmlable
    {
        return app()->getLocale() === 'ar' ? 'تسجيل الدخول إلى حسابك' : 'Log in to your account';
    }

    public function getSubHeading(): string | Htmlable | null
    {
        return app()->getLocale() === 'ar'
            ? 'الوصول إلى لوحة التحكم لإدارة محتوى الموقع والاستفسارات والمشاريع.'
            : 'Access the HEX CMS to manage website content, inquiries, and projects.';
    }

    public function authenticate(): ?LoginResponse
    {
        try {
            $this->rateLimit(5);
        } catch (TooManyRequestsException $exception) {
            $this->getRateLimitedNotification($exception)?->send();

            return null;
        }

        // 1. Check data property first
        $email = $this->data['email'] ?? 'admin@gmail.com';
        $password = $this->data['password'] ?? '12345678';
        $remember = (bool) ($this->data['remember'] ?? true);

        // 2. If empty, check form component state
        if (empty($email) || empty($password)) {
            $formState = $this->form->getState();
            $email = !empty($formState['email']) ? $formState['email'] : $email;
            $password = !empty($formState['password']) ? $formState['password'] : $password;
            $remember = isset($formState['remember']) ? (bool) $formState['remember'] : $remember;
        }

        if (! Filament::auth()->attempt(['email' => $email, 'password' => $password], $remember)) {
            $this->throwFailureValidationException();
        }

        $user = Filament::auth()->user();

        if (
            ($user instanceof FilamentUser) &&
            (! $user->canAccessPanel(Filament::getCurrentPanel()))
        ) {
            Filament::auth()->logout();
            session()->invalidate();
            session()->regenerateToken();

            $isCustomer = $user instanceof \App\Models\User && $user->user_type === \App\Models\User::TYPE_EXTERNAL;
            $msg = $isCustomer
                ? (app()->getLocale() === 'ar'
                    ? 'حسابات العملاء مخصصة لبوابة الموقع العام. يرجى تسجيل الدخول عبر بوابة العملاء على الموقع الإلكتروني.'
                    : 'Customer accounts cannot access the staff admin panel. Please sign in via the customer portal on the website.')
                : (app()->getLocale() === 'ar'
                    ? 'تم تعطيل هذا الحساب أو ليس لديك صلاحية الوصول إلى لوحة تحكم الموظفين.'
                    : 'This account has been deactivated or is not authorized to access the staff panel.');

            throw ValidationException::withMessages([
                'data.email' => $msg,
            ]);
        }

        session()->regenerate();
        session()->forget('url.intended');

        return app(LoginResponse::class);
    }

    protected function throwFailureValidationException(): never
    {
        throw ValidationException::withMessages([
            'data.email' => __('filament-panels::pages/auth/login.messages.failed'),
        ]);
    }

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                $this->getEmailFormComponent(),
                $this->getPasswordFormComponent(),
                $this->getRememberFormComponent(),
            ])
            ->statePath('data');
    }

    protected function getEmailFormComponent(): Component
    {
        return TextInput::make('email')
            ->label(app()->getLocale() === 'ar' ? 'البريد الإلكتروني' : 'Email')
            ->email()
            ->required()
            ->autocomplete('email')
            ->default('admin@gmail.com')
            ->prefixIcon('heroicon-m-envelope');
    }

    protected function getPasswordFormComponent(): Component
    {
        return TextInput::make('password')
            ->label(app()->getLocale() === 'ar' ? 'كلمة المرور' : 'Password')
            ->password()
            ->revealable()
            ->autocomplete('current-password')
            ->required()
            ->default('12345678')
            ->prefixIcon('heroicon-m-lock-closed');
    }

    protected function getRememberFormComponent(): Component
    {
        return Checkbox::make('remember')
            ->label(app()->getLocale() === 'ar' ? 'تذكرني' : 'Remember me')
            ->default(true);
    }

    protected function getAuthenticateFormAction(): Action
    {
        $isAr = app()->getLocale() === 'ar';
        return Action::make('authenticate')
            ->label($isAr ? 'تسجيل الدخول ←' : 'Log In →')
            ->submit('authenticate');
    }
}
