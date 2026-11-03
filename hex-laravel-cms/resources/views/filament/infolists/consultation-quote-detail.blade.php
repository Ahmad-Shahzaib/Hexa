@php
    $isArabic = app()->getLocale() === 'ar';
    $projectTypes = [
        'villa' => $isArabic ? 'فيلا سكنية خاصة' : 'Private Villa',
        'commercial' => $isArabic ? 'تجاري / مطاعم' : 'Commercial / Dining',
        'hospitality' => $isArabic ? 'ضيافة كبرى' : 'Mega Hospitality',
        'industrial' => $isArabic ? 'صناعي / مستودع' : 'Industrial / Warehouse',
    ];
    $statuses = [
        'new' => $isArabic ? 'عميل محتمل جديد' : 'New Lead',
        'contacted' => $isArabic ? 'تم التواصل' : 'Contacted',
        'boq_sent' => $isArabic ? 'تم إرسال التسعير' : 'BOQ Sent',
        'closed' => $isArabic ? 'مغلق / فائز' : 'Closed / Won',
        'cancelled' => $isArabic ? 'ملغي' : 'Cancelled',
    ];
    $sources = [
        'home_consultation' => $isArabic ? 'استشارة الصفحة الرئيسية' : 'Home Page Quick Form',
        'contact_page' => $isArabic ? 'صفحة التواصل والاستشارات' : 'Contact & Consultation Page',
        'cfm_calculator' => $isArabic ? 'حاسبة CFM' : 'CFM Interactive Calculator',
        'product_page' => $isArabic ? 'طلب تسعير منتج' : 'Product Detail RFQ',
        'project_page' => $isArabic ? 'طلب عرض مشروع' : 'Project Page RFQ',
    ];
    $documentPath = $record->document_path;
    $documentUrl = $documentPath ? \Illuminate\Support\Facades\Storage::disk('public')->url($documentPath) : null;
    $documentName = $record->document_name ?: ($documentPath ? basename($documentPath) : null);
    $documentExtension = $documentPath ? strtolower(pathinfo($documentPath, PATHINFO_EXTENSION)) : '';
    $isImage = in_array($documentExtension, ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'], true);
    $statusLabel = $statuses[$record->status] ?? ucfirst(str_replace('_', ' ', $record->status ?? 'new'));
    $projectLabel = $projectTypes[$record->project_type] ?? ($record->project_type ?: '—');
    $leadId = 'LD-' . str_pad((string) $record->id, 4, '0', STR_PAD_LEFT);
@endphp

<div class="hex-lead-detail" dir="{{ $isArabic ? 'rtl' : 'ltr' }}" x-data="{ tab: 'overview' }">
    <div wire:loading.delay.200ms wire:target="mountAction, callMountedAction" class="hex-lead-detail-loading" aria-hidden="true">
        <div class="hex-lead-loading-bar"></div>
        <span class="hex-lead-loading-pill">
            <svg class="hex-crm-spinner-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ $isArabic ? 'جاري تحديث بيانات الاستفسار...' : 'Updating inquiry details...' }}</span>
        </span>
    </div>

    <section class="hex-lead-summary">
        <div class="hex-lead-identity">
            <div class="hex-lead-avatar"><x-heroicon-o-user class="hex-icon" /></div>
            <div class="hex-lead-identity-copy">
                <h2>{{ $record->name ?: ($isArabic ? 'عميل محتمل' : 'Lead') }}</h2>
                <p>{{ $isArabic ? 'رقم العميل المحتمل:' : 'Lead ID:' }} {{ $leadId }}</p>
                <span class="hex-lead-status" wire:loading.class="hex-status-updating" wire:target="mountAction, callMountedAction">
                    <i wire:loading.remove wire:target="mountAction, callMountedAction"></i>
                    <svg wire:loading wire:target="mountAction, callMountedAction" class="hex-crm-spinner-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {{ $statusLabel }}
                </span>
            </div>
        </div>
        <div class="hex-lead-contacts">
            @if ($record->phone)
                <a href="tel:{{ $record->phone }}"><x-heroicon-o-phone class="hex-icon" />{{ $record->phone }}</a>
            @endif
            @if ($record->email)
                <a href="mailto:{{ $record->email }}"><x-heroicon-o-envelope class="hex-icon" />{{ $record->email }}</a>
            @endif
            @if ($record->city)
                <div><x-heroicon-o-map-pin class="hex-icon" />{{ $record->city }}</div>
            @endif
        </div>
        <div class="hex-lead-project">
            <span>{{ $isArabic ? 'نوع المشروع' : 'Project Type' }}</span>
            <strong><x-heroicon-o-building-office-2 class="hex-icon" />{{ $projectLabel }}</strong>
        </div>
    </section>

    <nav class="hex-lead-tabs" aria-label="{{ $isArabic ? 'تفاصيل العميل' : 'Lead details' }}">
        <button type="button" :class="{ 'is-active': tab === 'overview' }" @click="tab = 'overview'"><x-heroicon-o-squares-2x2 class="hex-icon" />{{ $isArabic ? 'نظرة عامة' : 'Overview' }}</button>
        <button type="button" :class="{ 'is-active': tab === 'engineering' }" @click="tab = 'engineering'"><x-heroicon-o-cog-6-tooth class="hex-icon" />{{ $isArabic ? 'الهندسة' : 'Engineering' }}</button>
        <button type="button" :class="{ 'is-active': tab === 'documents' }" @click="tab = 'documents'"><x-heroicon-o-document-text class="hex-icon" />{{ $isArabic ? 'المستندات' : 'Documents' }} <em>{{ $documentPath ? '1' : '0' }}</em></button>
        <button type="button" :class="{ 'is-active': tab === 'sales' }" @click="tab = 'sales'"><x-heroicon-o-queue-list class="hex-icon" />{{ $isArabic ? 'المبيعات والتسعير' : 'Sales & BOQ' }}</button>
        <button type="button" :class="{ 'is-active': tab === 'activity' }" @click="tab = 'activity'"><x-heroicon-o-heart class="hex-icon" />{{ $isArabic ? 'النشاط والملاحظات' : 'Activity & Notes' }}</button>
    </nav>

    <div x-show="tab === 'overview'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <div class="hex-lead-grid hex-lead-grid-two">
            <section class="hex-lead-card">
                <h3><x-heroicon-o-user class="hex-icon" />{{ $isArabic ? 'معلومات التواصل' : 'Contact Information' }}</h3>
                <dl class="hex-lead-rows">
                    <div><dt>{{ $isArabic ? 'اسم العميل / المهندس' : 'Contact / Engineer Name' }}</dt><dd>{{ $record->name ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'البريد الإلكتروني' : 'Email Address' }}</dt><dd>{{ $record->email ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'الهاتف / واتساب' : 'Phone / WhatsApp' }}</dt><dd>{{ $record->phone ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'المدينة / المنطقة' : 'City / Region' }}</dt><dd>{{ $record->city ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'مصدر الطلب' : 'Lead Source Channel' }}</dt><dd>{{ $sources[$record->source] ?? ($record->source ?: '—') }}</dd></div>
                </dl>
            </section>
            <section class="hex-lead-card">
                <h3><x-heroicon-o-square-3-stack-3d class="hex-icon" />{{ $isArabic ? 'معلومات المشروع' : 'Project Information' }}</h3>
                <dl class="hex-lead-rows">
                    <div><dt>{{ $isArabic ? 'نوع المشروع' : 'Project Type' }}</dt><dd>{{ $projectLabel }}</dd></div>
                    <div><dt>{{ $isArabic ? 'حالة الاستفسار' : 'Inquiry Status' }}</dt><dd><span class="hex-lead-status"><i></i>{{ $statusLabel }}</span></dd></div>
                </dl>
                <div class="hex-lead-message">
                    <strong>{{ $isArabic ? 'متطلبات العميل / ملاحظات المشروع' : 'Client Requirements / Project Notes' }}</strong>
                    <p>{{ $record->message ?: ($isArabic ? 'لا توجد ملاحظات مقدمة.' : 'No project notes provided.') }}</p>
                </div>
            </section>
        </div>
        @include('filament.infolists.partials.consultation-quote-engineering')
        <div class="hex-lead-grid hex-lead-grid-two hex-lead-bottom-grid">
            @include('filament.infolists.partials.consultation-quote-document')
            <section class="hex-lead-card">
                <h3><x-heroicon-o-clipboard-document-list class="hex-icon" />{{ $isArabic ? 'معالجة المبيعات والتسعير' : 'Internal Sales & BOQ Processing' }}</h3>
                <div class="hex-lead-message">
                    <strong>{{ $isArabic ? 'ملاحظات الهندسة والمبيعات' : 'Engineering & Sales Notes' }}</strong>
                    <p>{{ $record->admin_notes ?: ($isArabic ? 'لا توجد ملاحظات داخلية.' : 'No internal notes yet.') }}</p>
                </div>
            </section>
        </div>
    </div>

    <div x-show="tab === 'engineering'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        @include('filament.infolists.partials.consultation-quote-engineering')
        <section class="hex-lead-card"><h3><x-heroicon-o-chat-bubble-left-right class="hex-icon" />{{ $isArabic ? 'متطلبات المشروع' : 'Project Requirements' }}</h3><p class="hex-lead-long-text">{{ $record->message ?: '—' }}</p></section>
    </div>

    <div x-show="tab === 'documents'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        @include('filament.infolists.partials.consultation-quote-document')
    </div>

    <div x-show="tab === 'sales'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <section class="hex-lead-card">
            <h3><x-heroicon-o-clipboard-document-list class="hex-icon" />{{ $isArabic ? 'معالجة المبيعات والتسعير' : 'Internal Sales & BOQ Processing' }}</h3>
            <dl class="hex-lead-rows"><div><dt>{{ $isArabic ? 'حالة الاستفسار' : 'Inquiry Status' }}</dt><dd><span class="hex-lead-status"><i></i>{{ $statusLabel }}</span></dd></div></dl>
            <div class="hex-lead-message"><strong>{{ $isArabic ? 'ملاحظات الهندسة والمبيعات' : 'Engineering & Sales Notes' }}</strong><p>{{ $record->admin_notes ?: '—' }}</p></div>
        </section>
    </div>

    <div x-show="tab === 'activity'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <section class="hex-lead-card">
            <h3><x-heroicon-o-clock class="hex-icon" />{{ $isArabic ? 'النشاط' : 'Activity' }}</h3>
            <dl class="hex-lead-rows">
                <div><dt>{{ $isArabic ? 'تم استلام الاستفسار' : 'Inquiry Received' }}</dt><dd>{{ $record->created_at?->format('d M Y, H:i') ?: '—' }}</dd></div>
                <div><dt>{{ $isArabic ? 'آخر تحديث' : 'Last Updated' }}</dt><dd>{{ $record->updated_at?->format('d M Y, H:i') ?: '—' }}</dd></div>
            </dl>
            <div class="hex-lead-message"><strong>{{ $isArabic ? 'ملاحظات داخلية' : 'Internal Notes' }}</strong><p>{{ $record->admin_notes ?: '—' }}</p></div>
        </section>
    </div>
</div>
