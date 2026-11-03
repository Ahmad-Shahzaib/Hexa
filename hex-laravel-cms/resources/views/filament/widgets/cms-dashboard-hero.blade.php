<x-filament-widgets::widget class="hex-dashboard-hero-widget col-span-full w-full">
    <section class="hex-dashboard-hero" aria-label="HEX CMS dashboard overview">
        <div class="hex-dashboard-hero-copy">
            <span class="hex-dashboard-eyebrow">HEX CMS</span>
            <h2>{{ app()->getLocale() === 'ar' ? 'نظرة عامة على لوحة التحكم' : 'Dashboard Overview' }}</h2>
            <p>{{ app()->getLocale() === 'ar' ? 'إدارة محتوى الموقع واستفسارات العملاء ومشاريع الهندسة من مكان واحد.' : 'Manage website content, customer inquiries and engineering projects from one place.' }}</p>
            <div class="hex-dashboard-hero-badges">
                <span class="hex-dashboard-badge hex-dashboard-badge-active"><span aria-hidden="true">✓</span> {{ app()->getLocale() === 'ar' ? 'الموقع نشط' : 'Website Active' }}</span>
                <span class="hex-dashboard-badge hex-dashboard-badge-cms"><span aria-hidden="true">●</span> CMS &amp; CRM</span>
            </div>
        </div>
    </section>
</x-filament-widgets::widget>
