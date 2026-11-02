@php
    $currentLocale = app()->getLocale();
@endphp

<div class="fi-language-switcher flex items-center p-0.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-medium gap-1 shrink-0 my-auto shadow-sm">
    <a
        href="{{ route('switch.locale', ['locale' => 'ar']) }}"
        class="fi-lang-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all duration-150 {{ $currentLocale === 'ar' ? 'is-active bg-[#0f172a] text-[#e51924] font-bold shadow-sm' : 'text-[#0f172a] dark:text-gray-300 hover:text-[#e51924] hover:bg-red-50 dark:hover:bg-gray-700' }}"
        style="{{ $currentLocale === 'ar' ? 'background-color: #0f172a !important; color: #e51924 !important; border: 1.5px solid #e51924 !important; font-weight: 750 !important; box-shadow: 0 2px 6px rgba(229, 25, 36, 0.25) !important;' : 'color: #0f172a !important; font-weight: 600 !important;' }}"
        title="العربية"
    >
        <span class="text-sm">🇸🇦</span>
        <span style="{{ $currentLocale === 'ar' ? 'color: #e51924 !important;' : 'color: #0f172a !important;' }}">العربية</span>
    </a>
    <a
        href="{{ route('switch.locale', ['locale' => 'en']) }}"
        class="fi-lang-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all duration-150 {{ $currentLocale === 'en' ? 'is-active bg-[#0f172a] text-[#e51924] font-bold shadow-sm' : 'text-[#0f172a] dark:text-gray-300 hover:text-[#e51924] hover:bg-red-50 dark:hover:bg-gray-700' }}"
        style="{{ $currentLocale === 'en' ? 'background-color: #0f172a !important; color: #e51924 !important; border: 1.5px solid #e51924 !important; font-weight: 750 !important; box-shadow: 0 2px 6px rgba(229, 25, 36, 0.25) !important;' : 'color: #0f172a !important; font-weight: 600 !important;' }}"
        title="English"
    >
        <span class="text-sm">🇬🇧</span>
        <span style="{{ $currentLocale === 'en' ? 'color: #e51924 !important;' : 'color: #0f172a !important;' }}">English</span>
    </a>
</div>
