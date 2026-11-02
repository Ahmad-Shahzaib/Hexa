@php
    $isArabic = app()->getLocale() === 'ar';
    $businessTypes = [
        'sanitary_showroom' => $isArabic ? 'معارض أدوات صحية وسباكة وتشطيب' : 'Sanitary & Plumbing Showroom',
        'building_materials' => $isArabic ? 'تجارة مواد بناء ومقاولات عامة' : 'Building Materials & Contracting',
        'hvac_contractor' => $isArabic ? 'مقاولات تكييف وتهوية كهروميكانيكية MEP' : 'HVAC / MEP Contractor',
        'distributor_hub' => $isArabic ? 'موزع جملة ومستودعات إقليمية' : 'Wholesale Distributor Hub',
    ];
    $statuses = [
        'new' => $isArabic ? 'طلب جديد قيد الانتظار' : 'New Application',
        'under_review' => $isArabic ? 'قيد التدقيق والدراسة' : 'Under Review',
        'approved' => $isArabic ? 'معتمد كموزع رسمي' : 'Approved Distributor',
        'rejected' => $isArabic ? 'مرفوض / غير مؤهل' : 'Rejected / Unqualified',
    ];
    $roles = [
        'owner' => $isArabic ? 'المالك / المدير العام' : 'Owner / GM',
        'procurement' => $isArabic ? 'مدير المشتريات والتوريد' : 'Procurement Director',
        'sales_manager' => $isArabic ? 'مدير المبيعات والمعارض' : 'Sales Manager',
        'commercial_agent' => $isArabic ? 'وكيل وممثل تجاري' : 'Commercial Agent',
    ];
    $volumes = [
        '25k_50k' => $isArabic ? '25,000 - 50,000 ريال' : '25,000 - 50,000 SAR',
        '50k_100k' => $isArabic ? '50,000 - 100,000 ريال' : '50,000 - 100,000 SAR',
        '100k_250k' => $isArabic ? '100,000 - 250,000 ريال' : '100,000 - 250,000 SAR',
        '250k_plus' => $isArabic ? 'أكثر من 250,000 ريال شهرياً' : '250,000+ SAR / month',
    ];

    $statusLabel = $statuses[$record->status] ?? ucfirst(str_replace('_', ' ', $record->status ?? 'new'));
    $businessLabel = $businessTypes[$record->business_type] ?? ($record->business_type ?: '—');
    $dealerId = 'DLR-' . str_pad((string) $record->id, 4, '0', STR_PAD_LEFT);

    // Collect all documents
    $crFiles = !empty($record->cr_certificates) ? (array) $record->cr_certificates : ($record->cr_certificate_path ? [$record->cr_certificate_path] : []);
    $taxFiles = !empty($record->tax_certificates) ? (array) $record->tax_certificates : ($record->tax_certificate_path ? [$record->tax_certificate_path] : []);
    $naFiles = !empty($record->national_address_certificates) ? (array) $record->national_address_certificates : ($record->national_address_certificate_path ? [$record->national_address_certificate_path] : []);
    $addFiles = !empty($record->additional_documents) ? (array) $record->additional_documents : ($record->additional_document_path ? [$record->additional_document_path] : []);
    $totalDocsCount = count($crFiles) + count($taxFiles) + count($naFiles) + count($addFiles);
@endphp

<div class="hex-lead-detail" dir="{{ $isArabic ? 'rtl' : 'ltr' }}" x-data="{ tab: 'overview' }">
    <div wire:loading.delay.200ms wire:target="mountAction, callMountedAction" class="hex-lead-detail-loading" aria-hidden="true">
        <div class="hex-lead-loading-bar"></div>
        <span class="hex-lead-loading-pill">
            <svg class="hex-crm-spinner-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ $isArabic ? 'جاري تحديث بيانات طلب الموزع...' : 'Updating application status...' }}</span>
        </span>
    </div>

    <!-- Summary Header Card -->
    <section class="hex-lead-summary">
        <div class="hex-lead-identity">
            <div class="hex-lead-avatar">
                <x-heroicon-o-building-storefront class="hex-icon" />
            </div>
            <div class="hex-lead-identity-copy">
                <h2>{{ $record->company_name ?: ($isArabic ? 'منشأة تجارية' : 'Company') }}</h2>
                <p>{{ $isArabic ? 'رقم طلب الموزع:' : 'Application ID:' }} {{ $dealerId }}</p>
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
            @if ($record->city || $record->region)
                <div><x-heroicon-o-map-pin class="hex-icon" />{{ trim(($record->city ?? '') . ' ' . ($record->region ? "({$record->region})" : '')) }}</div>
            @endif
        </div>
        <div class="hex-lead-project">
            <span>{{ $isArabic ? 'طبيعة النشاط' : 'Business Activity' }}</span>
            <strong><x-heroicon-o-building-office-2 class="hex-icon" />{{ $businessLabel }}</strong>
        </div>
    </section>

    <!-- Navigation Tabs -->
    <nav class="hex-lead-tabs" aria-label="{{ $isArabic ? 'تفاصيل الموزع' : 'Dealer details' }}">
        <button type="button" :class="{ 'is-active': tab === 'overview' }" @click="tab = 'overview'">
            <x-heroicon-o-squares-2x2 class="hex-icon" />{{ $isArabic ? 'نظرة عامة' : 'Overview' }}
        </button>
        <button type="button" :class="{ 'is-active': tab === 'business' }" @click="tab = 'business'">
            <x-heroicon-o-chart-bar-square class="hex-icon" />{{ $isArabic ? 'الملف التجاري' : 'Business Profile' }}
        </button>
        <button type="button" :class="{ 'is-active': tab === 'documents' }" @click="tab = 'documents'">
            <x-heroicon-o-document-text class="hex-icon" />{{ $isArabic ? 'الوثائق الرسمية' : 'Documents' }} <em>{{ $totalDocsCount }}</em>
        </button>
        <button type="button" :class="{ 'is-active': tab === 'notes' }" @click="tab = 'notes'">
            <x-heroicon-o-clipboard-document-check class="hex-icon" />{{ $isArabic ? 'الاعتماد والملاحظات' : 'Review & Notes' }}
        </button>
    </nav>

    <!-- Tab 1: Overview -->
    <div x-show="tab === 'overview'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <div class="hex-lead-grid hex-lead-grid-two">
            <section class="hex-lead-card">
                <h3><x-heroicon-o-identification class="hex-icon" />{{ $isArabic ? 'بيانات المنشأة والمفوض' : 'Company & Representative' }}</h3>
                <dl class="hex-lead-rows">
                    <div><dt>{{ $isArabic ? 'اسم المنشأة / المعرض' : 'Company Name' }}</dt><dd><strong>{{ $record->company_name ?: '—' }}</strong></dd></div>
                    <div><dt>{{ $isArabic ? 'رقم السجل التجاري' : 'CR Number' }}</dt><dd class="font-mono">{{ $record->cr_number ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'المسؤول المعني' : 'Contact Person' }}</dt><dd>{{ $record->contact_person ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'الصفة / المنصب' : 'Role in Company' }}</dt><dd>{{ $roles[$record->role] ?? ($record->role ?: '—') }}</dd></div>
                    <div><dt>{{ $isArabic ? 'الهاتف / واتساب' : 'Phone' }}</dt><dd>{{ $record->phone ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'البريد الإلكتروني' : 'Email' }}</dt><dd>{{ $record->email ?: '—' }}</dd></div>
                </dl>
            </section>

            <section class="hex-lead-card">
                <h3><x-heroicon-o-map class="hex-icon" />{{ $isArabic ? 'الموقع والنطاق الجغرافي' : 'Territory & Region' }}</h3>
                <dl class="hex-lead-rows">
                    <div><dt>{{ $isArabic ? 'منطقة التوزيع' : 'Territory Region' }}</dt><dd><span class="inline-flex px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400">{{ $record->region ?: '—' }}</span></dd></div>
                    <div><dt>{{ $isArabic ? 'المدينة / المعرض' : 'City & Address' }}</dt><dd>{{ $record->city ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'عدد الفروع' : 'Branches Count' }}</dt><dd>{{ $record->branches_count ?: '—' }}</dd></div>
                    <div><dt>{{ $isArabic ? 'طلب ستاندات عرض POS' : 'Showroom Stand' }}</dt><dd>{{ $record->has_existing_showroom === 'yes' ? ($isArabic ? 'نعم، مطلوب تجهيز مجاني' : 'Yes, Requested') : ($isArabic ? 'لا' : 'No') }}</dd></div>
                    <div><dt>{{ $isArabic ? 'تاريخ التقديم' : 'Submission Date' }}</dt><dd>{{ $record->created_at?->format('d M Y, H:i') ?: '—' }}</dd></div>
                </dl>
            </section>
        </div>

        <!-- Documents Quick Strip -->
        <section class="hex-lead-card">
            <h3><x-heroicon-o-paper-clip class="hex-icon" />{{ $isArabic ? 'ملخص الوثائق الرسمية المرفوعة' : 'Official Uploaded Documents Summary' }}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
                <div class="p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/40 space-y-1">
                    <span class="text-xs text-gray-500 block">{{ $isArabic ? '(1) شهادة السجل التجاري' : '(1) CR Certificates' }}</span>
                    <strong class="text-sm font-bold text-gray-800 dark:text-gray-200">{{ count($crFiles) }} {{ $isArabic ? 'ملف' : 'files' }}</strong>
                </div>
                <div class="p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/40 space-y-1">
                    <span class="text-xs text-gray-500 block">{{ $isArabic ? '(2) الشهادة الضريبية' : '(2) Tax / VAT Certificates' }}</span>
                    <strong class="text-sm font-bold text-gray-800 dark:text-gray-200">{{ count($taxFiles) }} {{ $isArabic ? 'ملف' : 'files' }}</strong>
                </div>
                <div class="p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/40 space-y-1">
                    <span class="text-xs text-gray-500 block">{{ $isArabic ? '(3) العنوان الوطني' : '(3) National Address' }}</span>
                    <strong class="text-sm font-bold text-gray-800 dark:text-gray-200">{{ count($naFiles) }} {{ $isArabic ? 'ملف' : 'files' }}</strong>
                </div>
                <div class="p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/40 space-y-1">
                    <span class="text-xs text-gray-500 block">{{ $isArabic ? '(4) وثائق إضافية / المعرض' : '(4) Extra / Showroom' }}</span>
                    <strong class="text-sm font-bold text-gray-800 dark:text-gray-200">{{ count($addFiles) }} {{ $isArabic ? 'ملف' : 'files' }}</strong>
                </div>
            </div>
        </section>
    </div>

    <!-- Tab 2: Business Profile -->
    <div x-show="tab === 'business'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <section class="hex-lead-card">
            <h3><x-heroicon-o-chart-pie class="hex-icon" />{{ $isArabic ? 'القدرة التوزيعية وحجم المبيعات' : 'Distribution Capacity & Volume' }}</h3>
            <dl class="hex-lead-rows">
                <div><dt>{{ $isArabic ? 'طبيعة النشاط التجاري' : 'Business Model' }}</dt><dd>{{ $businessLabel }}</dd></div>
                <div><dt>{{ $isArabic ? 'حجم المشتريات الشهري المتوقع' : 'Expected Monthly Volume' }}</dt><dd><strong>{{ $volumes[$record->expected_monthly_volume] ?? ($record->expected_monthly_volume ?: '—') }}</strong></dd></div>
                <div><dt>{{ $isArabic ? 'فئات المنتجات المستهدفة' : 'Target Product Categories' }}</dt><dd>
                    @if (!empty($record->categories))
                        <div class="flex flex-wrap gap-1.5">
                            @foreach ((array) $record->categories as $cat)
                                <span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20">{{ $cat }}</span>
                            @endforeach
                        </div>
                    @else
                        —
                    @endif
                </dd></div>
            </dl>
            <div class="hex-lead-message mt-4">
                <strong>{{ $isArabic ? 'ملاحظات الشراكة وطلب حماية النطاق' : 'Partnership Notes & Territory Protection' }}</strong>
                <p>{{ $record->notes ?: ($isArabic ? 'لا توجد ملاحظات إضافية.' : 'No additional notes.') }}</p>
            </div>
        </section>
    </div>

    <!-- Tab 3: Official Documents -->
    <div x-show="tab === 'documents'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <section class="hex-lead-card">
            <h3><x-heroicon-o-document-check class="hex-icon" />{{ $isArabic ? 'الوثائق الرسمية المرفوعة' : 'Official Attached Certificates' }}</h3>
            
            @php
                $docGroups = [
                    ['title' => $isArabic ? '(1) شهادة السجل التجاري' : '(1) Commercial Registration', 'files' => $crFiles, 'badge' => 'CR'],
                    ['title' => $isArabic ? '(2) شهادة التسجيل الضريبي ZATCA' : '(2) VAT / Tax Certificate', 'files' => $taxFiles, 'badge' => 'VAT'],
                    ['title' => $isArabic ? '(3) شهادة العنوان الوطني SPL' : '(3) National Address Certificate', 'files' => $naFiles, 'badge' => 'SPL'],
                    ['title' => $isArabic ? '(4) وثائق إضافية وصور المعرض' : '(4) Additional Documents & Photos', 'files' => $addFiles, 'badge' => 'EXTRA'],
                ];
            @endphp

            <div class="space-y-4 pt-1">
                @foreach ($docGroups as $group)
                    <div class="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30">
                        <div class="flex items-center justify-between pb-2 mb-2 border-b border-gray-200 dark:border-gray-800">
                            <span class="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">{{ $group['title'] }}</span>
                            <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400">{{ count($group['files']) }} {{ $isArabic ? 'ملف' : 'file(s)' }}</span>
                        </div>
                        @if (count($group['files']) > 0)
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                @foreach ($group['files'] as $f)
                                    @php
                                        $fUrl = \Illuminate\Support\Facades\Storage::disk('public')->url($f);
                                        $fName = basename($f);
                                    @endphp
                                    <div class="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs">
                                        <div class="flex items-center gap-2 min-w-0">
                                            <x-heroicon-o-paper-clip class="w-4 h-4 text-primary-500 shrink-0" />
                                            <span class="truncate font-mono">{{ $fName }}</span>
                                        </div>
                                        <a href="{{ $fUrl }}" target="_blank" download class="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors" title="Download">
                                            <x-heroicon-o-arrow-down-tray class="w-4 h-4" />
                                        </a>
                                    </div>
                                @endforeach
                            </div>
                        @else
                            <p class="text-xs text-gray-400 py-1">{{ $isArabic ? 'لم يتم إرفاق ملفات في هذا القسم' : 'No documents attached in this category.' }}</p>
                        @endif
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    <!-- Tab 4: Review & Notes -->
    <div x-show="tab === 'notes'" x-cloak x-transition:enter="transition ease-out duration-150" x-transition:enter-start="opacity-0 scale-[0.99]" x-transition:enter-end="opacity-100 scale-100" class="hex-lead-tab-content">
        <section class="hex-lead-card">
            <h3><x-heroicon-o-clipboard-document-check class="hex-icon" />{{ $isArabic ? 'المراجعة الإدارية وملاحظات التوزيع' : 'Administrative Review & Partnership Notes' }}</h3>
            <dl class="hex-lead-rows">
                <div><dt>{{ $isArabic ? 'حالة الطلب الحالية' : 'Current Status' }}</dt><dd><span class="hex-lead-status"><i></i>{{ $statusLabel }}</span></dd></div>
            </dl>
            <div class="hex-lead-message mt-4">
                <strong>{{ $isArabic ? 'ملاحظات إدارة التوزيع التجاري' : 'Internal Partnership Notes' }}</strong>
                <p>{{ $record->admin_notes ?: ($isArabic ? 'لا توجد ملاحظات اعتماد مسجلة حتى الآن.' : 'No internal review notes recorded yet.') }}</p>
            </div>
        </section>
    </div>
</div>
