@php
    $isAr = app()->getLocale() === 'ar' || !request()->has('lang') || request()->get('lang') === 'ar';
    $user = auth()->user();
    $isInternalStaff = $user && method_exists($user, 'isInternal') && $user->isInternal() && (bool) $user->is_active;
    $isCustomer = $user && method_exists($user, 'isCustomer') && $user->isCustomer();
@endphp
<!DOCTYPE html>
<html lang="{{ $isAr ? 'ar' : 'en' }}" dir="{{ $isAr ? 'rtl' : 'ltr' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>403 - {{ $isAr ? 'وصول غير مصرح به | مصنع هيكسا' : 'Access Forbidden | HEX Industrial' }}</title>
    <link rel="icon" href="{{ asset('assets/hex-logo.png') }}" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: 'IBM Plex Sans Arabic', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #faf4f6 url('{{ asset('assets/login-bg.png') }}') no-repeat center center fixed;
            background-size: cover;
            padding: 24px 16px;
            color: #0f172a;
        }
        .hex-error-card {
            width: 100%;
            max-width: 520px;
            background: #ffffff;
            border-radius: 24px;
            padding: 38px 32px;
            box-shadow: 0 25px 65px -12px rgba(229, 25, 36, 0.18), 0 10px 30px rgba(0, 0, 0, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.95);
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        .hex-badge-403 {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: #fee2e2;
            color: #b91c1c;
            border: 1px solid #fecaca;
            padding: 6px 14px;
            border-radius: 9999px;
            font-size: 13px;
            font-weight: 700;
            margin-bottom: 18px;
            letter-spacing: 0.02em;
        }
        .hex-logo {
            height: 44px;
            width: auto;
            margin-bottom: 20px;
        }
        .hex-error-title {
            font-size: 22px;
            font-weight: 750;
            color: #0f172a;
            margin-bottom: 12px;
            line-height: 1.3;
        }
        .hex-error-desc {
            font-size: 14px;
            color: #64748b;
            line-height: 1.6;
            margin-bottom: 24px;
        }
        .hex-info-box {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            padding: 14px 16px;
            margin-bottom: 24px;
            font-size: 13px;
            line-height: 1.5;
            color: #334155;
            text-align: {{ $isAr ? 'right' : 'left' }};
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }
        .hex-info-box svg {
            width: 20px;
            height: 20px;
            flex-shrink: 0;
            color: #e51924;
            margin-top: 1px;
        }
        .hex-actions {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .hex-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            height: 46px;
            padding: 0 20px;
            border-radius: 12px;
            font-size: 13.5px;
            font-weight: 650;
            text-decoration: none;
            transition: all 0.15s ease-in-out;
            cursor: pointer;
            border: none;
        }
        .hex-btn-primary {
            background: linear-gradient(135deg, #e51924 0%, #b3101b 100%);
            color: #ffffff;
            box-shadow: 0 8px 20px -3px rgba(229, 25, 36, 0.4);
        }
        .hex-btn-primary:hover {
            box-shadow: 0 12px 26px -3px rgba(229, 25, 36, 0.5);
            transform: translateY(-1px);
            color: #ffffff;
        }
        .hex-btn-secondary {
            background: #f1f5f9;
            color: #334155;
            border: 1px solid #e2e8f0;
        }
        .hex-btn-secondary:hover {
            background: #e2e8f0;
            color: #0f172a;
        }
        .hex-btn-link {
            background: transparent;
            color: #64748b;
            font-size: 12.5px;
            height: 36px;
        }
        .hex-btn-link:hover {
            color: #e51924;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="hex-error-card">
        <div>
            <img src="{{ asset('assets/hex-logo.png') }}" alt="HEX Industrial KSA" class="hex-logo">
        </div>

        <div class="hex-badge-403">
            <svg style="width: 16px; height: 16px;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"></path>
            </svg>
            <span>403 - {{ $isAr ? 'وصول غير مصرح به' : 'Access Forbidden' }}</span>
        </div>

        <h1 class="hex-error-title">
            @if ($isInternalStaff)
                {{ $isAr ? 'عذراً، ليس لديك صلاحية كافية لهذا القسم' : 'Insufficient Permissions for this Section' }}
            @else
                {{ $isAr ? 'عذراً، لا تملك صلاحية الوصول إلى هذه الصفحة' : 'Sorry, you do not have permission to view this page' }}
            @endif
        </h1>

        <p class="hex-error-desc">
            @if ($isInternalStaff)
                {{ $isAr
                    ? 'حسابك مسجل كموظف نشط، ولكن دورك الوظيفي الحالي لا يتضمن صلاحية فتح هذا القسم. يمكنك العودة للوحة التحكم لمتابعة مهامك المصرحة.'
                    : 'Your staff account is active, but your assigned role does not grant permission to view this section. You can return to your dashboard.' }}
            @else
                {{ $isAr
                    ? 'لوحة التحكم الإدارية مخصصة للموظفين وإدارة النظام بصلاحيات محددة.'
                    : 'The admin control panel is restricted to authorized internal staff and administrators.' }}
            @endif
        </p>

        @if (! $isInternalStaff)
            <div class="hex-info-box">
                <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"></path>
                </svg>
                <div>
                    <strong>{{ $isAr ? 'هل أنت عميل مسجل؟' : 'Are you a registered customer?' }}</strong>
                    <div style="margin-top: 4px; font-size: 12.5px; color: #475569;">
                        {{ $isAr
                            ? 'حسابات العملاء مسجلة لبوابة الموقع الإلكتروني للاستفسارات وعروض الأسعار وحاسبة الهواء CFM.'
                            : 'Customer accounts use the public website portal for quotes, inquiries, and CFM calculator results.' }}
                    </div>
                </div>
            </div>
        @endif

        <div class="hex-actions">
            @if ($isInternalStaff)
                <a href="{{ url('/admin') }}" class="hex-btn hex-btn-primary">
                    <span>{{ $isAr ? 'العودة إلى لوحة التحكم الرئيسية' : 'Return to Admin Dashboard' }}</span>
                    <span>&rarr;</span>
                </a>

                <a href="{{ url('/admin/login') }}" class="hex-btn hex-btn-link">
                    {{ $isAr ? 'تسجيل الدخول بحساب موظف آخر' : 'Sign in with a different staff account' }}
                </a>
            @else
                <a href="{{ rtrim(config('frontend.url', 'https://hexa-fawn.vercel.app'), '/') }}/login" class="hex-btn hex-btn-primary">
                    <span>{{ $isAr ? 'تسجيل الدخول عبر بوابة العملاء على الموقع' : 'Sign in to Website Customer Portal' }}</span>
                    <span>&rarr;</span>
                </a>

                <a href="{{ url('/admin') }}" class="hex-btn hex-btn-secondary">
                    <span>{{ $isAr ? 'العودة إلى لوحة التحكم الرئيسية' : 'Go to Admin Dashboard' }}</span>
                </a>

                <a href="{{ url('/admin/login') }}" class="hex-btn hex-btn-link">
                    {{ $isAr ? 'تسجيل الدخول بحساب موظف آخر' : 'Sign in with a different staff account' }}
                </a>
            @endif
        </div>
    </div>
</body>
</html>
