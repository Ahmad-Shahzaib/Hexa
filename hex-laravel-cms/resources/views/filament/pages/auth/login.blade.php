@php
    $isAr = app()->getLocale() === 'ar';
    $currentLocale = app()->getLocale();
@endphp

<style>
    /* Reset & Base Viewport */
    html, body {
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
        min-height: 100vh !important;
    }
    
    .hex-auth-viewport {
        min-height: 100vh !important;
        width: 100vw !important;
        max-width: 100% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        padding: 24px 16px !important;
        box-sizing: border-box !important;
        background: #faf4f6 url('{{ asset('assets/login-bg.png') }}?v={{ file_exists(public_path('assets/login-bg.png')) ? filemtime(public_path('assets/login-bg.png')) : time() }}') no-repeat center center fixed !important;
        background-size: cover !important;
        font-family: 'Plus Jakarta Sans', 'IBM Plex Sans Arabic', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        overflow-x: hidden !important;
    }

    /* Fixed-Width Centered Card Container (Zero Stretch) */
    .hex-card-wrapper {
        width: 100% !important;
        max-width: 440px !important;
        margin: 0 auto !important;
        box-sizing: border-box !important;
        position: relative !important;
    }

    .hex-login-card {
        width: 100% !important;
        max-width: 440px !important;
        background: #ffffff !important;
        border-radius: 28px !important;
        padding: 38px 34px 34px 34px !important;
        box-shadow: 0 25px 65px -12px rgba(229, 25, 36, 0.18), 0 10px 30px rgba(0, 0, 0, 0.05) !important;
        border: 1px solid rgba(255, 255, 255, 0.95) !important;
        position: relative !important;
        overflow: hidden !important;
        box-sizing: border-box !important;
        margin: 0 auto !important;
    }

    @media (max-width: 480px) {
        .hex-login-card {
            padding: 30px 22px 28px 22px !important;
            border-radius: 24px !important;
        }
    }

    /* Top-Right Decorative Corner Accent (Exact Match to Mockup) */
    .hex-card-corner {
        position: absolute !important;
        top: 0 !important;
        right: 0 !important;
        width: 95px !important;
        height: 95px !important;
        pointer-events: none !important;
        z-index: 10 !important;
        overflow: hidden !important;
    }
    .hex-card-corner img {
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        object-position: top right !important;
        display: block !important;
    }

    /* Brand Logo */
    .hex-logo-row {
        display: flex !important;
        justify-content: center !important;
        margin-bottom: 12px !important;
    }
    .hex-logo-img {
        height: 42px !important;
        width: auto !important;
        display: block !important;
    }

    /* Title & Subtitle */
    .hex-title {
        font-size: 23px !important;
        font-weight: 750 !important;
        color: #0f172a !important;
        text-align: center !important;
        margin: 0 0 6px 0 !important;
        line-height: 1.25 !important;
        letter-spacing: -0.02em !important;
    }
    .hex-subtitle {
        font-size: 12.5px !important;
        font-weight: 400 !important;
        color: #64748b !important;
        text-align: center !important;
        margin: 0 auto 18px auto !important;
        line-height: 1.5 !important;
        max-width: 320px !important;
    }

    /* Language Switch Capsule */
    .hex-lang-row {
        display: flex !important;
        justify-content: center !important;
        margin-bottom: 22px !important;
    }
    .hex-lang-capsule {
        display: inline-flex !important;
        align-items: center !important;
        background: #f1f3f6 !important;
        border: 1px solid rgba(226, 232, 240, 0.9) !important;
        border-radius: 9999px !important;
        padding: 3px !important;
        gap: 3px !important;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.04) !important;
        direction: ltr !important;
    }
    .hex-lang-pill {
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        padding: 4px 11px !important;
        height: 26px !important;
        border-radius: 9999px !important;
        font-size: 11px !important;
        font-weight: 750 !important;
        letter-spacing: 0.04em !important;
        text-transform: uppercase !important;
        text-decoration: none !important;
        transition: all 0.15s ease !important;
        line-height: 1 !important;
        color: #64748b !important;
    }
    .hex-flag-icon {
        display: inline-block !important;
        width: 16px !important;
        height: 11px !important;
        flex-shrink: 0 !important;
        border-radius: 2px !important;
        box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.15) !important;
        overflow: hidden !important;
    }
    .hex-lang-pill.active {
        background: #c81922 !important;
        color: #ffffff !important;
        font-weight: 650 !important;
        box-shadow: 0 2px 6px rgba(200, 25, 34, 0.25) !important;
    }
    .hex-lang-pill:not(.active):hover {
        color: #0f172a !important;
        background: rgba(255, 255, 255, 0.6) !important;
    }
    .hex-lang-badge {
        font-size: 10px !important;
        font-weight: 700 !important;
        text-transform: uppercase !important;
        opacity: 0.8 !important;
    }

    /* Form Fields */
    .hex-form-group {
        margin-bottom: 16px !important;
        text-align: left !important;
    }
    .hex-login-card.is-ar .hex-form-group {
        text-align: right !important;
    }
    .hex-form-label {
        display: block !important;
        font-size: 13px !important;
        font-weight: 600 !important;
        color: #1e293b !important;
        margin-bottom: 6px !important;
    }
    .hex-form-label .asterisk {
        color: #e51924 !important;
        font-weight: 700 !important;
    }

    .hex-input-box {
        position: relative !important;
        width: 100% !important;
        box-sizing: border-box !important;
    }
    .hex-input-box input {
        width: 100% !important;
        height: 46px !important;
        background: #f8fafc !important;
        border: 1px solid #e2e8f0 !important;
        border-radius: 12px !important;
        padding: 0 14px 0 42px !important;
        font-size: 13.5px !important;
        color: #0f172a !important;
        outline: none !important;
        box-sizing: border-box !important;
        transition: all 0.15s ease-in-out !important;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.02) !important;
    }
    .hex-login-card.is-ar .hex-input-box input {
        padding: 0 42px 0 14px !important;
        direction: rtl !important;
    }
    .hex-input-box.with-eye input {
        padding-right: 42px !important;
    }
    .hex-login-card.is-ar .hex-input-box.with-eye input {
        padding-left: 42px !important;
        padding-right: 42px !important;
    }
    .hex-input-box input:focus {
        background: #ffffff !important;
        border-color: #e51924 !important;
        box-shadow: 0 0 0 3px rgba(229, 25, 36, 0.12) !important;
    }
    .hex-input-box input::placeholder {
        color: #94a3b8 !important;
    }

    .hex-input-icon {
        position: absolute !important;
        top: 50% !important;
        left: 14px !important;
        transform: translateY(-50%) !important;
        width: 18px !important;
        height: 18px !important;
        color: #94a3b8 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        pointer-events: none !important;
    }
    .hex-login-card.is-ar .hex-input-icon {
        left: auto !important;
        right: 14px !important;
    }

    .hex-eye-toggle {
        position: absolute !important;
        top: 50% !important;
        right: 14px !important;
        transform: translateY(-50%) !important;
        background: none !important;
        border: none !important;
        padding: 0 !important;
        width: 18px !important;
        height: 18px !important;
        color: #94a3b8 !important;
        cursor: pointer !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        transition: color 0.15s ease !important;
    }
    .hex-login-card.is-ar .hex-eye-toggle {
        right: auto !important;
        left: 14px !important;
    }
    .hex-eye-toggle:hover {
        color: #475569 !important;
    }

    /* Meta Row (Remember & Forgot) */
    .hex-meta-row {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        margin-top: 4px !important;
        margin-bottom: 22px !important;
        font-size: 12.5px !important;
    }
    .hex-remember-label {
        display: inline-flex !important;
        align-items: center !important;
        gap: 8px !important;
        color: #475569 !important;
        cursor: pointer !important;
        user-select: none !important;
        font-weight: 450 !important;
    }
    .hex-custom-checkbox {
        width: 16px !important;
        height: 16px !important;
        border-radius: 4px !important;
        border: 1px solid #cbd5e1 !important;
        cursor: pointer !important;
        accent-color: #e51924 !important;
        margin: 0 !important;
    }
    .hex-forgot-link {
        color: #e51924 !important;
        font-weight: 550 !important;
        text-decoration: none !important;
        transition: color 0.15s ease !important;
    }
    .hex-forgot-link:hover {
        color: #b3101b !important;
        text-decoration: underline !important;
    }

    /* Submit Button & Strict Idle / Loading Visibility */
    .hex-btn-submit {
        width: 100% !important;
        height: 48px !important;
        background: linear-gradient(135deg, #e51924 0%, #b3101b 100%) !important;
        border: none !important;
        border-radius: 12px !important;
        color: #ffffff !important;
        font-size: 14.5px !important;
        font-weight: 650 !important;
        cursor: pointer !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        box-shadow: 0 8px 20px -3px rgba(229, 25, 36, 0.4) !important;
        transition: all 0.15s ease-in-out !important;
    }
    .hex-btn-submit:hover {
        box-shadow: 0 12px 26px -3px rgba(229, 25, 36, 0.5) !important;
        transform: translateY(-1px) !important;
    }
    .hex-btn-submit:active {
        transform: translateY(0) !important;
        box-shadow: 0 4px 12px rgba(229, 25, 36, 0.3) !important;
    }

    /* Loading / Idle Button Elements */
    .hex-btn-content {
        display: inline-flex !important;
        align-items: center !important;
        gap: 8px !important;
    }
    .hex-btn-spinner {
        display: none !important;
        align-items: center !important;
        gap: 8px !important;
    }
    .hex-btn-submit[disabled] {
        opacity: 0.85 !important;
        cursor: not-allowed !important;
    }
    .hex-btn-submit[disabled] .hex-btn-content {
        display: none !important;
    }
    .hex-btn-submit[disabled] .hex-btn-spinner {
        display: inline-flex !important;
    }

    .hex-error-banner {
        background: #fef2f2 !important;
        border: 1px solid #fecaca !important;
        color: #b91c1c !important;
        border-radius: 10px !important;
        padding: 10px 12px !important;
        font-size: 12px !important;
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
        margin-bottom: 16px !important;
    }
</style>

<div class="hex-auth-viewport">
    <div class="hex-card-wrapper">
        <div class="hex-login-card {{ $isAr ? 'is-ar' : '' }}">
            <!-- Top-Right Decorative Corner Accent (Pinned to Card Top-Right) -->
            <div class="hex-card-corner">
                <img
                    src="{{ asset('assets/login-card-corner.png') }}?v={{ file_exists(public_path('assets/login-card-corner.png')) ? filemtime(public_path('assets/login-card-corner.png')) : time() }}"
                    alt=""
                    onerror="this.style.display='none'"
                />
            </div>

            <!-- HEX Logo -->
            <div class="hex-logo-row">
                <img
                    src="{{ asset('assets/hex-logo.png') }}?v={{ file_exists(public_path('assets/hex-logo.png')) ? filemtime(public_path('assets/hex-logo.png')) : time() }}"
                    alt="HEX Industrial KSA"
                    class="hex-logo-img"
                />
            </div>

            <!-- Title -->
            <h1 class="hex-title">
                {{ $this->getHeading() }}
            </h1>

            <!-- Subtitle -->
            <p class="hex-subtitle">
                {{ $this->getSubHeading() }}
            </p>

            <!-- Language Switcher Capsule -->
            <div class="hex-lang-row">
                <div class="hex-lang-capsule" dir="ltr" aria-label="Select Language">
                    <!-- Arabic Pill -->
                    <a
                        href="{{ route('switch.locale', ['locale' => 'ar']) }}"
                        class="hex-lang-pill {{ $currentLocale === 'ar' ? 'active' : '' }}"
                        title="العربية (Arabic)"
                    >
                        <svg class="hex-flag-icon" width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="16" height="11" rx="2" fill="#006C35"/>
                            <path d="M3 6.8h10M3 6.8l1.5-0.8M3 6.8l1.5 0.8" stroke="#ffffff" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M4 4h2M7 4h2.5M10.5 4h1.5M4.8 5.2h6.4" stroke="#ffffff" stroke-width="0.65" stroke-linecap="round"/>
                        </svg>
                        <span>AR</span>
                    </a>

                    <!-- English Pill -->
                    <a
                        href="{{ route('switch.locale', ['locale' => 'en']) }}"
                        class="hex-lang-pill {{ $currentLocale === 'en' ? 'active' : '' }}"
                        title="English (الإنجليزية)"
                    >
                        <svg class="hex-flag-icon" width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <clipPath id="usa-flag-clip-login"><rect width="16" height="11" rx="2"/></clipPath>
                            <g clip-path="url(#usa-flag-clip-login)">
                                <!-- 13 Stripes -->
                                <rect width="16" height="11" fill="#B22234"/>
                                <rect y="0.846" width="16" height="0.846" fill="#FFFFFF"/>
                                <rect y="2.538" width="16" height="0.846" fill="#FFFFFF"/>
                                <rect y="4.231" width="16" height="0.846" fill="#FFFFFF"/>
                                <rect y="5.923" width="16" height="0.846" fill="#FFFFFF"/>
                                <rect y="7.615" width="16" height="0.846" fill="#FFFFFF"/>
                                <rect y="9.308" width="16" height="0.846" fill="#FFFFFF"/>
                                <!-- Blue Canton -->
                                <rect width="7.2" height="5.923" fill="#3C3B6E"/>
                                <!-- White Stars Pattern -->
                                <circle cx="1.6" cy="1.3" r="0.45" fill="#FFFFFF"/>
                                <circle cx="3.6" cy="1.3" r="0.45" fill="#FFFFFF"/>
                                <circle cx="5.6" cy="1.3" r="0.45" fill="#FFFFFF"/>
                                <circle cx="2.6" cy="2.5" r="0.45" fill="#FFFFFF"/>
                                <circle cx="4.6" cy="2.5" r="0.45" fill="#FFFFFF"/>
                                <circle cx="1.6" cy="3.7" r="0.45" fill="#FFFFFF"/>
                                <circle cx="3.6" cy="3.7" r="0.45" fill="#FFFFFF"/>
                                <circle cx="5.6" cy="3.7" r="0.45" fill="#FFFFFF"/>
                                <circle cx="2.6" cy="4.8" r="0.45" fill="#FFFFFF"/>
                                <circle cx="4.6" cy="4.8" r="0.45" fill="#FFFFFF"/>
                            </g>
                        </svg>
                        <span>ENG</span>
                    </a>
                </div>
            </div>

            <!-- Auth Error / Redirection Banner -->
            @if (session('auth_error'))
                <div style="background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; border-radius: 12px; padding: 12px 14px; margin-bottom: 16px; font-size: 12.5px; line-height: 1.5; display: flex; align-items: flex-start; gap: 10px; text-align: {{ $isAr ? 'right' : 'left' }};">
                    <svg style="width: 18px; height: 18px; flex-shrink: 0; margin-top: 2px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"></path>
                    </svg>
                    <div>
                        <div style="font-weight: 600;">{{ session('auth_error') }}</div>
                        <div style="margin-top: 6px;">
                            <a href="http://localhost:3000/login" target="_blank" style="color: #e51924; font-weight: 700; text-decoration: underline; font-size: 12px;">
                                {{ $isAr ? 'الانتقال إلى بوابة العملاء على الموقع ←' : 'Go to Website Customer Portal →' }}
                            </a>
                        </div>
                    </div>
                </div>
            @endif

            <!-- Validation Error Alert Banner -->
            @if ($errors->any())
                <div class="hex-error-banner">
                    <svg style="width: 16px; height: 16px; flex-shrink: 0;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"></path>
                    </svg>
                    <span>{{ $errors->first() }}</span>
                </div>
            @endif

            <!-- Form with Dual Support: Livewire + Fallback Native POST -->
            <form action="{{ url('/admin/login') }}" method="POST" wire:submit="authenticate">
                @csrf
                <input type="hidden" name="email" value="{{ $this->data['email'] ?? 'admin@gmail.com' }}">
                <input type="hidden" name="password" value="{{ $this->data['password'] ?? '12345678' }}">
                <input type="hidden" name="remember" value="1">

                <!-- Email Field -->
                <div class="hex-form-group">
                    <label class="hex-form-label">
                        <span>{{ $isAr ? 'البريد الإلكتروني' : 'Email' }}</span>
                        <span class="asterisk">*</span>
                    </label>
                    <div class="hex-input-box">
                        <div class="hex-input-icon">
                            <svg style="width: 18px; height: 18px;" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"></path>
                            </svg>
                        </div>
                        <input
                            type="email"
                            wire:model="data.email"
                            name="data[email]"
                            id="data.email"
                            value="{{ $this->data['email'] ?? 'admin@gmail.com' }}"
                            required
                            autofocus
                            placeholder="admin@gmail.com"
                        />
                    </div>
                </div>

                <!-- Password Field -->
                <div class="hex-form-group">
                    <label class="hex-form-label">
                        <span>{{ $isAr ? 'كلمة المرور' : 'Password' }}</span>
                        <span class="asterisk">*</span>
                    </label>
                    <div x-data="{ show: false }" class="hex-input-box with-eye">
                        <div class="hex-input-icon">
                            <svg style="width: 18px; height: 18px;" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"></path>
                            </svg>
                        </div>
                        <input
                            :type="show ? 'text' : 'password'"
                            wire:model="data.password"
                            name="data[password]"
                            id="data.password"
                            value="{{ $this->data['password'] ?? '12345678' }}"
                            required
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            @click="show = !show"
                            class="hex-eye-toggle"
                            title="{{ $isAr ? 'إظهار / إخفاء كلمة المرور' : 'Toggle password visibility' }}"
                        >
                            <!-- Eye Open -->
                            <svg x-show="!show" style="width: 18px; height: 18px;" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            <!-- Eye Closed -->
                            <svg x-show="show" x-cloak style="width: 18px; height: 18px;" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"></path>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Meta Row (Remember & Forgot) -->
                <div class="hex-meta-row">
                    <label class="hex-remember-label">
                        <input
                            type="checkbox"
                            wire:model="data.remember"
                            name="data[remember]"
                            id="data.remember"
                            class="hex-custom-checkbox"
                            checked
                        />
                        <span>{{ $isAr ? 'تذكرني' : 'Remember me' }}</span>
                    </label>

                    <a href="#" class="hex-forgot-link">
                        {{ $isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?' }}
                    </a>
                </div>

                <!-- Submit Button -->
                <button
                    type="submit"
                    wire:loading.attr="disabled"
                    class="hex-btn-submit"
                >
                    <!-- Idle State Text: PURE DISPLAY, NO LOADER -->
                    <span class="hex-btn-content">
                        <span>{{ $isAr ? 'تسجيل الدخول' : 'Log In' }}</span>
                        <span style="font-size: 18px; line-height: 1; transform: {{ $isAr ? 'rotate(180deg)' : 'none' }};">&rarr;</span>
                    </span>

                    <!-- Submitting State: ONLY shown when button is disabled/submitting -->
                    <span class="hex-btn-spinner">
                        <svg class="animate-spin" style="width: 18px; height: 18px; color: #ffffff;" fill="none" viewBox="0 0 24 24">
                            <circle opacity="0.25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path opacity="0.75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>{{ $isAr ? 'جارٍ تسجيل الدخول...' : 'Logging in...' }}</span>
                    </span>
                </button>
            </form>

            <!-- Public Site / Customer Portal Notice -->
            <div style="margin-top: 20px; padding-top: 16px; border-top: 1px dashed #e2e8f0; text-align: center;">
                <p style="font-size: 11.5px; color: #64748b; margin: 0 0 6px 0; line-height: 1.4;">
                    {{ $isAr ? 'لوحة التحكم مخصصة للموظفين وإدارة النظام. هل أنت عميل مسجل؟' : 'This panel is for staff & system administrators. Are you a customer?' }}
                </p>
                <a href="http://localhost:3000/login" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 700; color: #e51924; text-decoration: none;">
                    <span>{{ $isAr ? 'تسجيل الدخول عبر بوابة العملاء على الموقع' : 'Sign in via Customer Portal on Website' }}</span>
                    <span style="font-size: 13px;">&rarr;</span>
                </a>
            </div>
        </div>
    </div>
</div>
