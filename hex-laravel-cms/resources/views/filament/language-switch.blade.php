@php
    $currentLocale = app()->getLocale();
@endphp

<div class="fi-language-switcher flex items-center p-0.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-medium gap-1 shrink-0 my-auto shadow-sm">
    <a
        href="{{ route('switch.locale', ['locale' => 'ar']) }}"
        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all duration-150 {{ $currentLocale === 'ar' ? 'bg-[#e51924] text-white font-bold shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700' }}"
        title="العربية"
    >
        <span class="text-sm">🇸🇦</span>
        <span>العربية</span>
    </a>
    <a
        href="{{ route('switch.locale', ['locale' => 'en']) }}"
        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all duration-150 {{ $currentLocale === 'en' ? 'bg-[#e51924] text-white font-bold shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700' }}"
        title="English"
    >
        <span class="text-sm">🇬🇧</span>
        <span>English</span>
    </a>
</div>
