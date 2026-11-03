@php
    $currentLocale = app()->getLocale();
@endphp

<div class="fi-language-switcher" dir="ltr" aria-label="Select Language">
    <a
        href="{{ route('switch.locale', ['locale' => 'ar']) }}"
        class="fi-lang-btn {{ $currentLocale === 'ar' ? 'is-active' : '' }}"
        title="العربية (Arabic)"
        aria-label="العربية"
    >
        <svg class="fi-lang-flag" width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="16" height="11" rx="2" fill="#006C35"/>
            <path d="M3 6.8h10M3 6.8l1.5-0.8M3 6.8l1.5 0.8" stroke="#ffffff" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 4h2M7 4h2.5M10.5 4h1.5M4.8 5.2h6.4" stroke="#ffffff" stroke-width="0.65" stroke-linecap="round"/>
        </svg>
        <span>AR</span>
    </a>
    <a
        href="{{ route('switch.locale', ['locale' => 'en']) }}"
        class="fi-lang-btn {{ $currentLocale === 'en' ? 'is-active' : '' }}"
        title="English (United States)"
        aria-label="English"
    >
        <svg class="fi-lang-flag" width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <clipPath id="usa-flag-clip"><rect width="16" height="11" rx="2"/></clipPath>
            <g clip-path="url(#usa-flag-clip)">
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
