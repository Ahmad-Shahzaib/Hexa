<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('css/filament-custom.css') }}?v={{ file_exists(public_path('css/filament-custom.css')) ? filemtime(public_path('css/filament-custom.css')) : time() }}">

<style>
    body, html {
        font-family: 'Plus Jakarta Sans', 'IBM Plex Sans Arabic', -apple-system, BlinkMacSystemFont, sans-serif !important;
    }

    /* Global Dark Mode Page Canvas & Body Background */
    html.dark,
    html.dark body,
    html.dark body.fi-body,
    .dark body.fi-body {
        background-color: #090a0f !important;
        background: radial-gradient(ellipse at 94% 5%, rgba(229, 25, 36, 0.08), transparent 34rem), linear-gradient(135deg, #090a0e 0%, #0d0f14 48%, #0a0b0f 100%) !important;
        color: #f8fafc !important;
    }
    html.dark .fi-header-heading,
    .dark .fi-header-heading {
        color: #ffffff !important;
    }

    /* Compact CMS Sidebar Item Spacing when Dropdowns are Closed */
    .fi-sidebar-nav {
        padding-top: 0.75rem !important;
        padding-bottom: 0.75rem !important;
    }
    ul.fi-sidebar-nav-groups {
        row-gap: 0.25rem !important; /* Replaces huge default gap-y-7 (28px) with 4px */
    }
    .fi-sidebar-group {
        row-gap: 0.25rem !important;
    }
    .fi-sidebar-group-button {
        padding-top: 0.38rem !important;
        padding-bottom: 0.38rem !important;
        border-radius: 0.375rem !important;
        transition: background-color 0.15s ease-in-out !important;
    }
    .fi-sidebar-group-button:hover {
        background-color: rgba(241, 245, 249, 0.7) !important;
    }
    .dark .fi-sidebar-group-button:hover {
        background-color: rgba(39, 39, 42, 0.4) !important;
    }

    /* Professional Dashboard Stats Cards */
    .fi-wi-stats-overview-stat {
        border-radius: 0.875rem !important;
        border: 1px solid rgba(226, 232, 240, 0.9) !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03) !important;
        transition: all 0.2s ease !important;
        background-color: #ffffff !important;
    }
    .dark .fi-wi-stats-overview-stat {
        background-color: #111215 !important;
        border-color: rgba(39, 39, 42, 0.9) !important;
    }
    .fi-wi-stats-overview-stat:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 10px 20px -3px rgba(0, 0, 0, 0.07) !important;
    }
    .fi-wi-stats-overview-stat-value {
        font-size: 1.85rem !important;
        font-weight: 800 !important;
        letter-spacing: -0.025em !important;
        color: #0f172a !important;
    }
    .dark .fi-wi-stats-overview-stat-value {
        color: #f8fafc !important;
    }
</style>
