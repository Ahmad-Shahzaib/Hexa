<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PageSectionResource\Pages;
use App\Models\PageSection;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;

class PageSectionResource extends Resource
{
    protected static ?string $model = PageSection::class;

    protected static bool $shouldRegisterNavigation = true;

    protected static ?string $navigationIcon = 'heroicon-o-puzzle-piece';

    protected static ?int $navigationSort = 10;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'النظام والإعدادات' : 'System & Settings';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'كافة أقسام الموقع (شامل)' : 'All Page Sections';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'قسم صفحة' : 'Page Section';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'أقسام الصفحات' : 'Page Sections';
    }

    protected static function editPermissionsList(): array
    {
        return [
            'edit_home_sections',
            'edit_about_sections',
            'edit_contact_sections',
            'edit_distributor_sections',
            'manage_calculator_config',
        ];
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(array_merge(['view_pages'], static::editPermissionsList()));
    }

    public static function canView(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(static::editPermissionsList());
    }

    public static function canEdit(Model $record): bool
    {
        $user = auth()->user();
        if (! $user) {
            return false;
        }

        $pagePermissions = [
            'home' => ['edit_home_sections'],
            'about' => ['edit_about_sections'],
            'contact' => ['edit_contact_sections'],
            'distributor' => ['edit_distributor_sections'],
            'cfm_calculator' => ['manage_calculator_config'],
            'catalogue' => ['edit_products', 'edit_home_sections'],
            'blog' => ['edit_articles', 'edit_home_sections'],
            'projects' => ['manage_projects'],
        ];

        $page = $record instanceof PageSection ? $record->page : null;
        return $user->hasAnyPermission($pagePermissions[$page] ?? static::editPermissionsList());
    }

    public static function canDelete(Model $record): bool
    {
        return static::canEdit($record);
    }

    public static function canDeleteAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(static::editPermissionsList());
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        // 1. Basic Target & Key
                        Forms\Components\Section::make(__('Section Identification / هوية القسم'))
                            ->schema([
                                Forms\Components\Select::make('page')
                                    ->label(__('Target Page / الصفحة المستهدفة'))
                                    ->options([
                                        'home' => 'Home Page (الرئيسية)',
                                        'about' => 'About Page (من نحن)',
                                        'catalogue' => 'Catalogue Page (المنتجات)',
                                        'projects' => 'Projects Page (المشاريع)',
                                        'distributor' => 'Distributor Page (الموزعين)',
                                        'cfm_calculator' => 'CFM Calculator (حاسبة CFM)',
                                        'contact' => 'Contact Page (اتصل بنا)',
                                        'blog' => 'Engineering Bulletin (المدونة)',
                                        'privacy' => 'Privacy & Terms (الخصوصية)',
                                    ])
                                    ->default(fn () => request()->query('page', 'home'))
                                    ->required(),

                                Forms\Components\TextInput::make('section_key')
                                    ->label(__('Unique Section Key / المعرف الفريد للقسم'))
                                    ->required()
                                    ->placeholder('e.g. about_hero, about_pillars')
                                    ->helperText(fn () => app()->getLocale() === 'ar' ? 'يُنشأ تلقائياً من العنوان عند تركه فارغاً أو يمكنك تعديله يدوياً.' : 'Auto-generated from title when empty, or customize manually.')
                                    ->unique(ignoreRecord: true)
                                    ->maxLength(100),
                            ])->columns(2),

                        // 2. Bilingual Content Tabs (Arabic and English separate options)
                        Forms\Components\Tabs::make('Bilingual Content / المحتوى ثنائي اللغة')
                            ->tabs([
                                Forms\Components\Tabs\Tab::make('اللغة العربية (Arabic)')
                                    ->icon('heroicon-o-language')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_ar')
                                            ->label('العنوان الرئيسي بالعربية (Arabic Headline / Main Title)')
                                            ->requiredWithout('title_en')
                                            ->live(onBlur: true)
                                            ->afterStateUpdated(function (?string $state, \Filament\Forms\Set $set, \Filament\Forms\Get $get): void {
                                                if (blank($get('section_key')) && filled($state)) {
                                                    $pagePrefix = \Illuminate\Support\Str::slug((string) ($get('page') ?? 'section'), '_');
                                                    $slug = \Illuminate\Support\Str::slug($state, '_');
                                                    $set('section_key', ($pagePrefix ?: 'section') . '_' . ($slug !== '' ? $slug : time()));
                                                }
                                            })
                                            ->maxLength(255),

                                        Forms\Components\TextInput::make('subtitle_ar')
                                            ->label('العنوان الفرعي / الشارة بالعربية (Arabic Subtitle / Tagline)')
                                            ->maxLength(255),

                                        Forms\Components\Textarea::make('content_ar')
                                            ->label('المحتوى والوصف الرئيسي بالعربية (Arabic Lead Narrative)')
                                            ->rows(4),
                                    ]),

                                Forms\Components\Tabs\Tab::make('English (الإنجليزية)')
                                    ->icon('heroicon-o-globe-alt')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_en')
                                            ->label('Headline / Main Title in English')
                                            ->requiredWithout('title_ar')
                                            ->live(onBlur: true)
                                            ->afterStateUpdated(function (?string $state, \Filament\Forms\Set $set, \Filament\Forms\Get $get): void {
                                                if (blank($get('section_key')) && filled($state)) {
                                                    $pagePrefix = \Illuminate\Support\Str::slug((string) ($get('page') ?? 'section'), '_');
                                                    $slug = \Illuminate\Support\Str::slug($state, '_');
                                                    $set('section_key', ($pagePrefix ?: 'section') . '_' . ($slug !== '' ? $slug : time()));
                                                }
                                            })
                                            ->maxLength(255),

                                        Forms\Components\TextInput::make('subtitle_en')
                                            ->label('Sub-headline / Tagline / Badge in English')
                                            ->maxLength(255),

                                        Forms\Components\Textarea::make('content_en')
                                            ->label('Lead Narrative / Description in English')
                                            ->rows(4),
                                    ]),
                            ])
                            ->columnSpanFull(),

                        // 3. Conditional Rich About Section Repeaters & Fields
                        // (A) About Hero Stats
                        Forms\Components\Section::make('أرقام وإحصائيات الريادة (About Hero Stats)')
                            ->description('إدارة الأرقام والإحصائيات المعروضة في ترويسة صفحة "من نحن" باللغتين العربية والإنجليزية')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'about_hero')
                            ->schema([
                                Forms\Components\Repeater::make('about_stats')
                                    ->label('إحصائيات الإنجاز (Stats Cards)')
                                    ->schema([
                                        Forms\Components\Grid::make(3)->schema([
                                            Forms\Components\TextInput::make('value')
                                                ->label('القيمة / الرقم')
                                                ->placeholder('+20, +500, 100%')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('history_edu, apartment, verified, local_shipping')
                                                ->default('verified'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('label_ar')
                                                ->label('العنوان بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('label_en')
                                                ->label('Label in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('sub_ar')
                                                ->label('الوصف التوضيحي بالعربية'),
                                            Forms\Components\TextInput::make('sub_en')
                                                ->label('Subtitle in English'),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['value'] ?? '') . ' - ' . ($state['label_ar'] ?? $state['label_en'] ?? 'Stat'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (B) About Values & Standards (Certifications)
                        Forms\Components\Section::make('الاعتمادات والمواصفات القياسية (About Certifications & Standards)')
                            ->description('إدارة تراخيص الهيئات ومواصفات SASO / SBC 501 المعروضة في قسم المعايير باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'about_values_standards')
                            ->schema([
                                Forms\Components\Repeater::make('about_certifications')
                                    ->label('شهادات وتراخيص الجودة (Accreditations List)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('code')
                                                ->label('كود الترخيص / الاعتماد')
                                                ->placeholder('SASO CERTIFIED, SBC 501 COMPLIANT')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('أيقونة الاعتماد')
                                                ->placeholder('verified_user, rule, workspace_premium')
                                                ->default('verified_user'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('اسم الهيئة أو الشهادة بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Accreditation Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('الوصف والاشتراطات بالعربية')
                                                ->rows(2),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Description & Compliance in English')
                                                ->rows(2),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['code'] ?? '') . ' - ' . ($state['title_ar'] ?? $state['title_en'] ?? 'Cert'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (C) About Pillars (Manufacturing Pillars)
                        Forms\Components\Section::make('ركائز التصنيع والجودة (Manufacturing Pillars)')
                            ->description('إدارة بطاقات ركائز الإنتاج، غرف الفحص، والاختبارات الحرارية باللغتين العربية والإنجليزية')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'about_pillars')
                            ->schema([
                                Forms\Components\Repeater::make('about_pillars')
                                    ->label('بطاقات ركائز التصنيع (Pillars Cards)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('tag')
                                                ->label('كود الركيزة (Tag / Badge)')
                                                ->placeholder('ROBOTIC PRODUCTION, 10-BAR CERTIFIED')
                                                ->required(),
                                            Forms\Components\TextInput::make('image')
                                                ->label('مسار الصورة')
                                                ->placeholder('/assets/about-robotics.webp')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('badge_ar')
                                                ->label('تصنيف الركيزة بالعربية')
                                                ->placeholder('الهندسة المؤتمتة والروبوتية'),
                                            Forms\Components\TextInput::make('badge_en')
                                                ->label('Pillar Category in English')
                                                ->placeholder('Automated Robotics'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان الركيزة بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Pillar Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('شرح الركيزة والتقنية بالعربية')
                                                ->rows(3),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Technical Explanation in English')
                                                ->rows(3),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['tag'] ?? '') . ' - ' . ($state['title_ar'] ?? $state['title_en'] ?? 'Pillar'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (D) About Manufacturing (Timeline Milestones)
                        Forms\Components\Section::make('محطات الخط الزمني التاريخي (About Milestones Timeline)')
                            ->description('إدارة المحطات التاريخية وتطور مسيرة HEX الصناعية باللغتين العربية والإنجليزية')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'about_manufacturing')
                            ->schema([
                                Forms\Components\Repeater::make('about_timeline')
                                    ->label('محطات الإنجاز (Timeline Milestones)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('year')
                                                ->label('السنة أو الفترة (Year)')
                                                ->placeholder('2006, 2012, 2018, 2023, 2026+')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('factory, water_drop, domain_add, memory, auto_awesome')
                                                ->default('factory'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان المحطة التاريخية بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Milestone Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('تفاصيل الإنجاز بالعربية')
                                                ->rows(3),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Milestone Details in English')
                                                ->rows(3),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['year'] ?? '') . ' - ' . ($state['title_ar'] ?? $state['title_en'] ?? 'Milestone'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (E) About Mission & Vision (Warranty Badge & Core Commitments)
                        Forms\Components\Section::make('التزامات الضمان والميزة الهندسية (Warranty & MEP Commitments)')
                            ->description('إدارة بيانات شارة الضمان المباشر باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'about_mission_vision')
                            ->schema([
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('warranty_badge_title_ar')
                                        ->label('عنوان شارة الضمان بالعربية')
                                        ->placeholder('ضمان استبدال مباشر 5 سنوات'),
                                    Forms\Components\TextInput::make('warranty_badge_title_en')
                                        ->label('Warranty Badge Title in English')
                                        ->placeholder('5-YEAR DIRECT WARRANTY'),
                                ]),
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('warranty_badge_desc_ar')
                                        ->label('وصف الضمان بالعربية')
                                        ->placeholder('ضمان استبدال مباشر بدون لجان فحص'),
                                    Forms\Components\TextInput::make('warranty_badge_desc_en')
                                        ->label('Warranty Description in English')
                                        ->placeholder('Immediate direct showroom replacement without delay'),
                                ]),
                            ]),

                        // (F) About CTA Buttons
                        Forms\Components\Section::make('أزرار الحث على اتخاذ إجراء (About Call To Action Buttons)')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'about_cta')
                            ->schema([
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('cta_primary_label_ar')
                                        ->label('نص الزر الرئيسي بالعربية')
                                        ->placeholder('طلب استشارة هندسية وعرض سعر'),
                                    Forms\Components\TextInput::make('cta_primary_label_en')
                                        ->label('Primary CTA Label (English)')
                                        ->placeholder('Request Consultation & Quote'),
                                    Forms\Components\TextInput::make('cta_primary_url')
                                        ->label('رابط الزر الرئيسي')
                                        ->placeholder('/contact'),
                                ]),
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('cta_secondary_label_ar')
                                        ->label('نص الزر الثانوي بالعربية')
                                        ->placeholder('حاسبة تدفق الهواء CFM'),
                                    Forms\Components\TextInput::make('cta_secondary_label_en')
                                        ->label('Secondary CTA Label (English)')
                                        ->placeholder('CFM Airflow Calculator'),
                                    Forms\Components\TextInput::make('cta_secondary_url')
                                        ->label('رابط الزر الثانوي')
                                        ->placeholder('/cfm-calculator'),
                                ]),
                            ]),

                        // =========================================================================
                        // 4. DISTRIBUTOR PAGE SECTIONS (Bilingual Arabic & English Options)
                        // =========================================================================

                        // (A) Distributor Hero Metrics
                        Forms\Components\Section::make('أرقام ومميزات التوزيع الرئيسية (Distributor Hero Metrics)')
                            ->description('إدارة الأرقام وشارات الحوافز في ترويسة صفحة الموزعين باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_hero')
                            ->schema([
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('distributor_hero_tag')
                                        ->label('الوسم الفني (Technical Tag)')
                                        ->placeholder('HEX COMMERCIAL PARTNERSHIP // B2B NETWORK'),
                                    Forms\Components\TextInput::make('distributor_hero_subtag')
                                        ->label('الوسم الفرعي (Sub-Tag)')
                                        ->placeholder('TERRITORY PROTECTION GUARANTEED'),
                                ]),
                                Forms\Components\Repeater::make('distributor_hero_metrics')
                                    ->label('بطاقات الأرقام والمزايا (Metrics Cards)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('metric')
                                                ->label('القيمة / الشارة (Metric)')
                                                ->placeholder('5 Years, Free POS, 24-48h, Exclusive')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('workspace_premium, storefront, local_shipping, shield')
                                                ->default('verified'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('label_ar')
                                                ->label('العنوان بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('label_en')
                                                ->label('Label in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('sub_ar')
                                                ->label('الوصف الفرعي بالعربية'),
                                            Forms\Components\TextInput::make('sub_en')
                                                ->label('Subtitle in English'),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['metric'] ?? '') . ' - ' . ($state['label_ar'] ?? $state['label_en'] ?? 'Metric'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (B) Distributor Showcase
                        Forms\Components\Section::make('جاهزية التوريد والقدرات اللوجستية (Distributor Supply Showcase)')
                            ->description('إدارة بطاقات الجاهزية اللوجستية ومختبرات الفحص باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_showcase')
                            ->schema([
                                Forms\Components\Repeater::make('distributor_showcase_items')
                                    ->label('بطاقات الجاهزية (Showcase Items)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('tag')
                                                ->label('الوسم / التصنيف (Tag)')
                                                ->placeholder('Logistics Hub, SASO & SBC Lab, Factory Lines')
                                                ->required(),
                                            Forms\Components\TextInput::make('image')
                                                ->label('مسار الصورة (Image URL)')
                                                ->placeholder('/assets/about-warehouse.webp')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('العنوان بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('التفاصيل بالعربية')
                                                ->rows(3),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Details in English')
                                                ->rows(3),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['tag'] ?? '') . ' - ' . ($state['title_ar'] ?? $state['title_en'] ?? 'Item'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (C) Distributor Benefits
                        Forms\Components\Section::make('مزايا وحوافز الشراكة للموزعين (Distributor Partnership Benefits)')
                            ->description('إدارة مزايا الانضمام وهوامش الربح وستاندات العرض المجانية باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_benefits')
                            ->schema([
                                Forms\Components\Repeater::make('distributor_benefits_list')
                                    ->label('قائمة المزايا التجارية (Benefits List)')
                                    ->schema([
                                        Forms\Components\TextInput::make('icon')
                                            ->label('رمز الأيقونة (Material Icon)')
                                            ->placeholder('trending_up, verified_user, store, share_location')
                                            ->default('trending_up'),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان الميزة بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Benefit Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('شرح الميزة بالعربية')
                                                ->rows(3),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Benefit Description in English')
                                                ->rows(3),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? $state['title_en'] ?? 'Benefit'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (D) Distributor Criteria
                        Forms\Components\Section::make('شروط ومعايير الاعتماد للموزعين (Distributor Eligibility Criteria)')
                            ->description('إدارة اشتراطات السجل التجاري وصالة العرض والقدرة المالية باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_criteria')
                            ->schema([
                                Forms\Components\Repeater::make('distributor_criteria_list')
                                    ->label('قائمة المعايير (Criteria List)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('badge_ar')
                                                ->label('شارة المعيار بالعربية')
                                                ->placeholder('الكيان النظامي'),
                                            Forms\Components\TextInput::make('badge_en')
                                                ->label('Criteria Badge in English')
                                                ->placeholder('Legal Entity'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان المعيار بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Criteria Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('شرح المعيار بالعربية')
                                                ->rows(2),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Criteria Description in English')
                                                ->rows(2),
                                        ]),
                                        Forms\Components\TextInput::make('icon')
                                            ->label('رمز الأيقونة (Material Icon)')
                                            ->placeholder('storefront, receipt_long, credit_score, verified')
                                            ->default('verified'),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? $state['title_en'] ?? 'Criteria'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (E) Distributor Form Config
                        Forms\Components\Section::make('إعدادات ومسميات نموذج التقديم (Distributor Application Form Labels)')
                            ->description('إدارة مسميات حقول رفع الوثائق الرسمية المتعددة (السجل التجاري، الضريبة، العنوان) باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_form_config')
                            ->schema([
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('distributor_cr_label_ar')
                                        ->label('مسمى حقل السجل التجاري بالعربية')
                                        ->placeholder('(1) شهادة السجل التجاري'),
                                    Forms\Components\TextInput::make('distributor_cr_label_en')
                                        ->label('CR Document Field Label in English')
                                        ->placeholder('(1) Commercial Registration Certificate'),
                                ]),
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('distributor_tax_label_ar')
                                        ->label('مسمى حقل الشهادة الضريبية بالعربية')
                                        ->placeholder('(2) شهادة تسجيل ضريبة القيمة المضافة (VAT)'),
                                    Forms\Components\TextInput::make('distributor_tax_label_en')
                                        ->label('VAT Document Field Label in English')
                                        ->placeholder('(2) VAT Registration Certificate'),
                                ]),
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('distributor_address_label_ar')
                                        ->label('مسمى حقل العنوان الوطني بالعربية')
                                        ->placeholder('(3) شهادة العنوان الوطني المعتمد'),
                                    Forms\Components\TextInput::make('distributor_address_label_en')
                                        ->label('National Address Field Label in English')
                                        ->placeholder('(3) National Address Certificate'),
                                ]),
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('distributor_additional_label_ar')
                                        ->label('مسمى حقل المستندات الإضافية بالعربية')
                                        ->placeholder('(4) مستندات داعمة إضافية (اختياري)'),
                                    Forms\Components\TextInput::make('distributor_additional_label_en')
                                        ->label('Additional Docs Field Label in English')
                                        ->placeholder('(4) Additional Supporting Documents (Optional)'),
                                ]),
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('distributor_submit_label_ar')
                                        ->label('نص زر الإرسال النهائي بالعربية')
                                        ->placeholder('إرسال طلب الانضمام لشبكة الموزعين المعتمدين'),
                                    Forms\Components\TextInput::make('distributor_submit_label_en')
                                        ->label('Submit Button Label in English')
                                        ->placeholder('Submit Distributor Application for Approval'),
                                ]),
                            ]),

                        // (F) Distributor Roadmap Steps
                        Forms\Components\Section::make('مراحل الانضمام الأربعة (4-Step Onboarding Roadmap)')
                            ->description('إدارة خطوات الانضمام الرسمية باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_roadmap')
                            ->schema([
                                Forms\Components\Repeater::make('distributor_roadmap_steps')
                                    ->label('خطوات الانضمام (Roadmap Steps)')
                                    ->schema([
                                        Forms\Components\TextInput::make('step')
                                            ->label('رقم الخطوة (Step #)')
                                            ->placeholder('01, 02, 03, 04')
                                            ->required(),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان الخطوة بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Step Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('شرح الخطوة بالعربية')
                                                ->rows(2),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Step Details in English')
                                                ->rows(2),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['step'] ?? '') . ' - ' . ($state['title_ar'] ?? $state['title_en'] ?? 'Step'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (G) Distributor Direct Contact & Commitments
                        Forms\Components\Section::make('التواصل المباشر والالتزامات التجارية (Direct Partner Contacts)')
                            ->description('إدارة بيانات الهاتف، الواتساب، والالتزامات السرية باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_contact')
                            ->schema([
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('distributor_hotline')
                                        ->label('رقم الهاتف الموحد')
                                        ->placeholder('+966 13 800 0000'),
                                    Forms\Components\TextInput::make('distributor_hotline_label_ar')
                                        ->label('مسمى الهاتف بالعربية')
                                        ->placeholder('الهاتف الموحد لقطاع الأعمال'),
                                    Forms\Components\TextInput::make('distributor_hotline_label_en')
                                        ->label('Hotline Label in English')
                                        ->placeholder('Commercial Hotline'),
                                ]),
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('distributor_whatsapp')
                                        ->label('رقم الواتساب')
                                        ->placeholder('966555555555'),
                                    Forms\Components\TextInput::make('distributor_whatsapp_label_ar')
                                        ->label('مسمى الواتساب بالعربية')
                                        ->placeholder('واتساب قطاع التوزيع المباشر'),
                                    Forms\Components\TextInput::make('distributor_whatsapp_label_en')
                                        ->label('WhatsApp Label in English')
                                        ->placeholder('Direct Partners WhatsApp'),
                                ]),
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('distributor_email')
                                        ->label('البريد الإلكتروني للشركاء')
                                        ->placeholder('dealers@hex-sa.com'),
                                    Forms\Components\TextInput::make('distributor_email_label_ar')
                                        ->label('مسمى البريد بالعربية')
                                        ->placeholder('البريد الإلكتروني للشركاء'),
                                    Forms\Components\TextInput::make('distributor_email_label_en')
                                        ->label('Email Label in English')
                                        ->placeholder('Commercial Relations Email'),
                                ]),
                                Forms\Components\Repeater::make('distributor_commitments')
                                    ->label('التزامات HEX تجاه الموزع (Commercial Commitments)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('ar')
                                                ->label('الالتزام بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('en')
                                                ->label('Commitment in English')
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (H) Distributor FAQs
                        Forms\Components\Section::make('الأسئلة الشائعة حول التوزيع (Commercial Partnership FAQs)')
                            ->description('إدارة بنك الأسئلة الشائعة حول التوزيع والضمان والتسهيلات الائتمانية باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'distributor_faqs')
                            ->schema([
                                Forms\Components\Repeater::make('distributor_faqs_list')
                                    ->label('الأسئلة والأجوبة (FAQ Items)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('q_ar')
                                                ->label('السؤال بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('q_en')
                                                ->label('Question in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('a_ar')
                                                ->label('الإجابة بالعربية')
                                                ->rows(3)
                                                ->required(),
                                            Forms\Components\Textarea::make('a_en')
                                                ->label('Answer in English')
                                                ->rows(3)
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['q_ar'] ?? $state['q_en'] ?? 'FAQ'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // =========================================================================
                        // 5. CFM CALCULATOR PAGE SECTIONS (Bilingual Arabic & English Options)
                        // =========================================================================

                        // (A) Calculator Hero & Standards
                        Forms\Components\Section::make('ترويسة حاسبة تدفق الهواء (CFM Calculator Hero & Metrics)')
                            ->description('إدارة وسم المعايير وشارات الدقة واعتماد الكود السعودي باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'calculator_hero')
                            ->schema([
                                Forms\Components\TextInput::make('calculator_hero_tag')
                                    ->label('وسم المعيار القياسي (Standards Tag)')
                                    ->placeholder('SAUDI BUILDING CODE SBC 501'),
                                Forms\Components\Repeater::make('calculator_hero_metrics')
                                    ->label('شارات المعايير والدقة (Hero Metrics)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title')
                                                ->label('عنوان الشارة (Title)')
                                                ->placeholder('CFM Accuracy, Saudi Code, Acoustic Sizing')
                                                ->required(),
                                            Forms\Components\TextInput::make('sub')
                                                ->label('الوصف التوضيحي (Subtitle)')
                                                ->placeholder('SBC 501 Mechanical, Certified Calculation')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('speed, verified, volume_down, inventory_2')
                                                ->default('verified'),
                                            Forms\Components\Select::make('color')
                                                ->label('لون الأيقونة')
                                                ->options([
                                                    'text-primary' => 'Primary Red / أحمر HEX',
                                                    'text-secondary' => 'Secondary Amber / برتقالي ذهبي',
                                                    'text-emerald-500' => 'Emerald Green / أخضر',
                                                ])
                                                ->default('text-secondary'),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['title'] ?? 'Metric') . ' - ' . ($state['sub'] ?? ''))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (B) Calculator Engine Config (Presets & ACH Options)
                        Forms\Components\Section::make('إعدادات محرك الحساب والنماذج الجاهزة (Calculation Engine & Presets)')
                            ->description('إدارة صيغة الحساب المعتمدة ونماذج الغرف الجاهزة ومعدلات تجديد الهواء ACH باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'calculator_engine_config')
                            ->schema([
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('calculator_formula_label')
                                        ->label('صيغة الحساب المعتمدة (Calculation Formula)')
                                        ->placeholder('CFM = L × W × H × (ACH/60) × 35.3147')
                                        ->default('CFM = L × W × H × (ACH/60) × 35.3147'),
                                    Forms\Components\TextInput::make('calculator_compliance_label')
                                        ->label('كود الاعتماد الهندسي (Compliance Standard)')
                                        ->placeholder('SBC 501 APPROVED')
                                        ->default('SBC 501 APPROVED'),
                                ]),

                                Forms\Components\Repeater::make('calculator_products')
                                    ->label('موديلات المراوح ونطاقات السحب وروابط المتجر (Fan Models, CFM Ranges & Store URLs)')
                                    ->schema([
                                        Forms\Components\Grid::make(3)->schema([
                                            Forms\Components\TextInput::make('name')
                                                ->label('رمز الموديل (Model Code)')
                                                ->placeholder('AHS90')
                                                ->required(),
                                            Forms\Components\TextInput::make('min')
                                                ->label('الحد الأدنى للسحب (Min CFM)')
                                                ->numeric()
                                                ->default(0)
                                                ->required(),
                                            Forms\Components\TextInput::make('max')
                                                ->label('الحد الأقصى للسحب (Max CFM)')
                                                ->numeric()
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('nameAr')
                                                ->label('اسم الموديل بالعربية (Arabic Name)')
                                                ->required(),
                                            Forms\Components\TextInput::make('nameEn')
                                                ->label('اسم الموديل بالإنجليزية (English Name)')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('capacityTextAr')
                                                ->label('وصف سعة السحب بالعربية')
                                                ->placeholder('قدرة سحب حتى 100 CFM'),
                                            Forms\Components\TextInput::make('capacityTextEn')
                                                ->label('Capacity Description (English)')
                                                ->placeholder('Extraction capacity up to 100 CFM'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('noiseAr')
                                                ->label('مستوى الصوت بالعربية')
                                                ->placeholder('مستوى صوت منخفض فائق الهدوء < 20 dB'),
                                            Forms\Components\TextInput::make('noiseEn')
                                                ->label('Noise Level (English)')
                                                ->placeholder('Ultra-silent whisper operation < 20 dB'),
                                        ]),
                                        Forms\Components\Grid::make(3)->schema([
                                            Forms\Components\TextInput::make('storeUrl')
                                                ->label('رابط المنتج في متجر الحلفاء (alhulafa.com Store URL)')
                                                ->url()
                                                ->placeholder('https://alhulafa.com/ar/qQVXDmV')
                                                ->columnSpan(2),
                                            Forms\Components\TextInput::make('productSlug')
                                                ->label('معرّف المنتج بالموقع (Product Slug)')
                                                ->placeholder('hexfan-ceiling-fans')
                                                ->default('hexfan-ceiling-fans'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('descriptionAr')
                                                ->label('وصف الاستخدام بالعربية')
                                                ->placeholder('خيار مثالي لدورات المياه الصغيرة والمتوسطة.'),
                                            Forms\Components\TextInput::make('descriptionEn')
                                                ->label('Usage Description (English)')
                                                ->placeholder('Ideal for powder rooms and compact bathrooms.'),
                                        ]),
                                        Forms\Components\TextInput::make('image')
                                            ->label('مسار صورة المنتج (Image Path)')
                                            ->default('/assets/ventilation.webp'),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['name'] ?? 'Model') . ' (' . ($state['min'] ?? '0') . ' - ' . ($state['max'] ?? '0') . ' CFM) - ' . ($state['storeUrl'] ?? ''))
                                    ->columns(1)
                                    ->columnSpanFull(),

                                Forms\Components\Repeater::make('calculator_presets')
                                    ->label('النماذج السريعة الجاهزة (Quick Sizing Presets)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('label_ar')
                                                ->label('اسم النموذج بالعربية')
                                                ->placeholder('مطبخ فيلا (4×3.5×3م)')
                                                ->required(),
                                            Forms\Components\TextInput::make('label_en')
                                                ->label('Preset Label in English')
                                                ->placeholder('Villa Kitchen (4×3.5×3m)')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(4)->schema([
                                            Forms\Components\TextInput::make('l')
                                                ->label('الطول (م) Length')
                                                ->numeric()
                                                ->step(0.1)
                                                ->required(),
                                            Forms\Components\TextInput::make('w')
                                                ->label('العرض (م) Width')
                                                ->numeric()
                                                ->step(0.1)
                                                ->required(),
                                            Forms\Components\TextInput::make('h')
                                                ->label('الارتفاع (م) Height')
                                                ->numeric()
                                                ->step(0.1)
                                                ->required(),
                                            Forms\Components\TextInput::make('u')
                                                ->label('معدل ACH')
                                                ->numeric()
                                                ->default(18)
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['label_ar'] ?? $state['label_en'] ?? 'Preset'))
                                    ->columns(1)
                                    ->columnSpanFull(),

                                Forms\Components\Repeater::make('calculator_ach_options')
                                    ->label('معايير النشاط ومعدلات التبديل بالساعة (Space Applications & ACH Rates)')
                                    ->schema([
                                        Forms\Components\TextInput::make('ach')
                                            ->label('عدد مرات تجديد الهواء بالساعة (ACH Rate)')
                                            ->numeric()
                                            ->required(),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('ar')
                                                ->label('النشاط والوصف بالعربية')
                                                ->placeholder('مطبخ منزلي أو تجاري (18 دورة في الساعة - SBC 501)')
                                                ->required(),
                                            Forms\Components\TextInput::make('en')
                                                ->label('Application in English')
                                                ->placeholder('Residential or Commercial Kitchen (18 ACH - SBC 501)')
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['ach'] ?? '') . ' ACH - ' . ($state['ar'] ?? $state['en'] ?? ''))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (C) Calculator Steps
                        Forms\Components\Section::make('دليل المعايير وخطوات الحساب (Calculation Steps Guide)')
                            ->description('إدارة الشرح التفصيلي لخطوات حساب الحجم، معدل التجديد، وسعة تدفق الهواء باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'calculator_steps')
                            ->schema([
                                Forms\Components\Repeater::make('calculator_steps_list')
                                    ->label('خطوات الحساب الثلاث (Calculation Steps)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('num')
                                                ->label('رقم الخطوة (Step #)')
                                                ->placeholder('1, 2, 3')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('straighten, sync, cyclone')
                                                ->default('straighten'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان الخطوة بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Step Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('شرح الخطوة بالعربية')
                                                ->rows(3)
                                                ->required(),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Step Details in English')
                                                ->rows(3)
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['num'] ?? '') . '. ' . ($state['title_ar'] ?? $state['title_en'] ?? 'Step'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (D) Calculator FAQs
                        Forms\Components\Section::make('الأسئلة الشائعة حول حسابات تدفق الهواء (CFM Calculation FAQs)')
                            ->description('إدارة بنك الأسئلة الشائعة حول تدفق الهواء، الضغط الاستاتيكي، والمراوح المخفية باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'calculator_faq')
                            ->schema([
                                Forms\Components\Repeater::make('calculator_faqs_list')
                                    ->label('الأسئلة والأجوبة (FAQ Items)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('q_ar')
                                                ->label('السؤال بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('q_en')
                                                ->label('Question in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('a_ar')
                                                ->label('الإجابة الهندسية بالعربية')
                                                ->rows(3)
                                                ->required(),
                                            Forms\Components\Textarea::make('a_en')
                                                ->label('Engineering Answer in English')
                                                ->rows(3)
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['q_ar'] ?? $state['q_en'] ?? 'FAQ'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (E) Calculator CTA Banner
                        Forms\Components\Section::make('بانر التوجيه للكتالوج والمنتجات (Catalogue CTA Banner)')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'calculator_cta')
                            ->schema([
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('calculator_cta_button_text_ar')
                                        ->label('نص زر الكتالوج بالعربية')
                                        ->placeholder('تصفح المنتجات والأنظمة'),
                                    Forms\Components\TextInput::make('calculator_cta_button_text_en')
                                        ->label('Catalogue Button Text in English')
                                        ->placeholder('Browse Products & Systems'),
                                    Forms\Components\TextInput::make('calculator_cta_button_link')
                                        ->label('رابط الزر')
                                        ->placeholder('/products')
                                        ->default('/products'),
                                ]),
                            ]),

                        // =========================================================================
                        // 6. CONTACT PAGE SECTIONS (Bilingual Arabic & English Options)
                        // =========================================================================

                        // (A) Contact Hero & Hotline Badge
                        Forms\Components\Section::make('ترويسة صفحة التواصل والشارة (Contact Hero & Hotline Badge)')
                            ->description('إدارة وسم الشارة والترويسة الهندسية')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'contact_hero')
                            ->schema([
                                Forms\Components\TextInput::make('contact_hero_tag')
                                    ->label('وسم الترويسة والشارة الهندسية (Header Tag)')
                                    ->placeholder('ENGINEERING HOTLINE & CONSULTATION')
                                    ->default('ENGINEERING HOTLINE & CONSULTATION'),
                            ]),

                        // (B) Contact Consultation Form Config
                        Forms\Components\Section::make('إعدادات نموذج حجز الاستشارة والتسعير (Contact Consultation Form Config)')
                            ->description('إدارة تسميات حقول النموذج ونصوص زر الإرسال وخيارات نوع المشروع باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'contact_form_config')
                            ->schema([
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('contact_form_name_ar')
                                        ->label('تسمية حقل الاسم بالعربية')
                                        ->placeholder('الاسم الكامل أو اسم المنشأة')
                                        ->default('الاسم الكامل أو اسم المنشأة'),
                                    Forms\Components\TextInput::make('contact_form_name_en')
                                        ->label('Name Field Label in English')
                                        ->placeholder('Full Name or Company')
                                        ->default('Full Name or Company'),
                                ]),

                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('contact_form_phone_ar')
                                        ->label('تسمية حقل الهاتف بالعربية')
                                        ->placeholder('رقم الجوال أو الواتساب')
                                        ->default('رقم الجوال أو الواتساب'),
                                    Forms\Components\TextInput::make('contact_form_phone_en')
                                        ->label('Phone Field Label in English')
                                        ->placeholder('Phone / WhatsApp Number')
                                        ->default('Phone / WhatsApp Number'),
                                ]),

                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('contact_form_email_ar')
                                        ->label('تسمية حقل البريد الإلكتروني بالعربية')
                                        ->placeholder('البريد الإلكتروني للعمل')
                                        ->default('البريد الإلكتروني للعمل'),
                                    Forms\Components\TextInput::make('contact_form_email_en')
                                        ->label('Email Field Label in English')
                                        ->placeholder('Work Email')
                                        ->default('Work Email'),
                                ]),

                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('contact_form_message_ar')
                                        ->label('تسمية حقل الرسالة والمتطلبات بالعربية')
                                        ->placeholder('تفاصيل المشروع والمواصفات المطلوبة')
                                        ->default('تفاصيل المشروع والمواصفات المطلوبة'),
                                    Forms\Components\TextInput::make('contact_form_message_en')
                                        ->label('Message Field Label in English')
                                        ->placeholder('Message & Requirements')
                                        ->default('Message & Requirements'),
                                ]),

                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('contact_form_submit_ar')
                                        ->label('نص زر الإرسال بالعربية')
                                        ->placeholder('إرسال طلب الاستشارة والتسعيرة')
                                        ->default('إرسال طلب الاستشارة والتسعيرة'),
                                    Forms\Components\TextInput::make('contact_form_submit_en')
                                        ->label('Submit Button Label in English')
                                        ->placeholder('Submit Consultation Request')
                                        ->default('Submit Consultation Request'),
                                ]),

                                Forms\Components\Repeater::make('contact_form_project_options')
                                    ->label('خيارات قائمة نوع المشروع (Project Sector Options)')
                                    ->schema([
                                        Forms\Components\TextInput::make('value')
                                            ->label('قيمة الخيار البرمجية (Value Code)')
                                            ->placeholder('villa, commercial, hospitality, industrial')
                                            ->required(),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('label_ar')
                                                ->label('اسم نوع المشروع بالعربية')
                                                ->placeholder('فيلا سكنية خاصة')
                                                ->required(),
                                            Forms\Components\TextInput::make('label_en')
                                                ->label('Project Type in English')
                                                ->placeholder('Private Villa')
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['label_ar'] ?? $state['label_en'] ?? $state['value'] ?? 'Option'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (C) Contact Direct Channels & Headquarters Info Cards
                        Forms\Components\Section::make('بطاقات وقنوات التواصل المباشرة ومقر الإدارة (Direct Contact Cards)')
                            ->description('إدارة قنوات الاتصال، الهاتف الموحد، البريد، العنوان، وساعات العمل باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'contact_info_cards')
                            ->schema([
                                Forms\Components\Repeater::make('contact_info_cards_list')
                                    ->label('بطاقات قنوات التواصل (Contact Cards List)')
                                    ->schema([
                                        Forms\Components\Grid::make(3)->schema([
                                            Forms\Components\TextInput::make('key')
                                                ->label('معرف البطاقة (Key)')
                                                ->placeholder('hotline, email, headquarters, working_hours')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('call, mail, location_on, schedule')
                                                ->default('call')
                                                ->required(),
                                            Forms\Components\Select::make('color')
                                                ->label('نمط ولون الأيقونة')
                                                ->options([
                                                    'bg-primary-container/15 text-primary-container' => 'Primary Red / أحمر HEX',
                                                    'bg-secondary/15 text-secondary' => 'Secondary Amber / برتقالي ذهبي',
                                                    'bg-surface-container text-on-surface' => 'Neutral Dark / رمادي داكن',
                                                    'bg-emerald-500/15 text-emerald-500' => 'Emerald Green / أخضر',
                                                ])
                                                ->default('bg-primary-container/15 text-primary-container'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان البطاقة بالعربية')
                                                ->placeholder('الرقم الموحد المباشر')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Card Title in English')
                                                ->placeholder('Toll-Free Phone')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('value_ar')
                                                ->label('القيمة أو العنوان بالعربية')
                                                ->placeholder('شارع سلمة بن كحيل، حي الشعلة، الدمام أو info@hex.sa')
                                                ->rows(2),
                                            Forms\Components\Textarea::make('value_en')
                                                ->label('Value or Address in English')
                                                ->placeholder('Salma bin Kuhail St, Al-Shu’lah District, Dammam or info@hex.sa')
                                                ->rows(2),
                                        ]),
                                        Forms\Components\TextInput::make('value')
                                            ->label('القيمة الموحدة للاتصال المباشر (Phone / Email / Value)')
                                            ->placeholder('+966 13 800 0000 أو info@hex.sa')
                                            ->helperText('يُستخدم للروابط السريعة tel: أو mailto:'),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? $state['title_en'] ?? $state['key'] ?? 'Card') . ' (' . ($state['value_ar'] ?? $state['value'] ?? '') . ')')
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // =========================================================================
                        // 7. PROJECTS PAGE SECTIONS (Bilingual Arabic & English Options)
                        // =========================================================================

                        // (A) Projects Hero
                        Forms\Components\Section::make('ترويسة صفحة المشاريع والاعتمادات (Projects Hero & Badge)')
                            ->description('إدارة وسم الشارة والمسار والترويسة باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'projects_hero')
                            ->schema([
                                Forms\Components\TextInput::make('projects_hero_tag')
                                    ->label('وسم الترويسة والشارة الهندسية (Header Tag)')
                                    ->placeholder('PROJECTS & ACCREDITATIONS // KSA VISION 2030'),
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('projects_hero_breadcrumb_ar')
                                        ->label('مسار التنقل بالعربية (Breadcrumb AR)')
                                        ->placeholder('المشاريع والاعتمادات'),
                                    Forms\Components\TextInput::make('projects_hero_breadcrumb_en')
                                        ->label('Breadcrumb in English')
                                        ->placeholder('Projects & Accreditations'),
                                ]),
                            ]),

                        // (B) Projects Sectors Grid
                        Forms\Components\Section::make('شبكة القطاعات الهندسية المتخصصة (Specialized Sectors Grid)')
                            ->description('إدارة القطاعات (سكني، تجاري، صناعي، فندقي) والأنظمة المعتمدة باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'projects_sectors_grid')
                            ->schema([
                                Forms\Components\Repeater::make('projects_sectors_list')
                                    ->label('قائمة القطاعات الهندسية (Sectors List)')
                                    ->schema([
                                        Forms\Components\Grid::make(3)->schema([
                                            Forms\Components\TextInput::make('id')
                                                ->label('معرف القطاع (ID)')
                                                ->placeholder('residential, commercial, industrial, hospitality')
                                                ->required(),
                                            Forms\Components\TextInput::make('tag')
                                                ->label('وسم القطاع (Tag)')
                                                ->placeholder('RESIDENTIAL, COMMERCIAL')
                                                ->required(),
                                            Forms\Components\TextInput::make('metric')
                                                ->label('المعيار القياسي البارز (Metric Highlight)')
                                                ->placeholder('WHISPER QUIET < 22 dB, UP TO 1,200 CFM')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('title_ar')
                                                ->label('عنوان القطاع بالعربية')
                                                ->required(),
                                            Forms\Components\TextInput::make('title_en')
                                                ->label('Sector Title in English')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\Textarea::make('desc_ar')
                                                ->label('الوصف الهندسي بالعربية')
                                                ->rows(3)
                                                ->required(),
                                            Forms\Components\Textarea::make('desc_en')
                                                ->label('Engineering Description in English')
                                                ->rows(3)
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('stats_ar')
                                                ->label('إحصائية القطاع بالعربية')
                                                ->placeholder('أكثر من 750 فيلا ومجمع سكني')
                                                ->required(),
                                            Forms\Components\TextInput::make('stats_en')
                                                ->label('Sector Stats in English')
                                                ->placeholder('750+ Luxury Villas & Compounds')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('image')
                                                ->label('مسار الصورة (Image Asset URL)')
                                                ->placeholder('/assets/ventilation.webp')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('villa, storefront, factory, apartment')
                                                ->default('apartment')
                                                ->required(),
                                        ]),
                                        Forms\Components\Repeater::make('systems')
                                            ->label('الأنظمة المعتمدة في هذا القطاع (Approved Systems)')
                                            ->schema([
                                                Forms\Components\Grid::make(2)->schema([
                                                    Forms\Components\TextInput::make('ar')
                                                        ->label('اسم النظام بالعربية')
                                                        ->placeholder('مراوح مجاري HEX INLINE PRO')
                                                        ->required(),
                                                    Forms\Components\TextInput::make('en')
                                                        ->label('System in English')
                                                        ->placeholder('HEX Inline Pro Ducted Fans')
                                                        ->required(),
                                                ]),
                                            ])
                                            ->collapsible()
                                            ->columns(1)
                                            ->columnSpanFull(),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? $state['title_en'] ?? $state['tag'] ?? 'Sector'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (C) Projects Landmarks
                        Forms\Components\Section::make('المعالم والمشاريع الكبرى المعتمدة (Iconic Landmarks & Mega Projects)')
                            ->description('إدارة المشاريع الاستراتيجية ومشاريع رؤية 2030 (نيوم، البحر الأحمر، قطار الرياض، روشن) باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'projects_landmarks')
                            ->schema([
                                Forms\Components\Repeater::make('projects_landmarks_list')
                                    ->label('قائمة المشاريع والمعالم الكبرى (Landmarks List)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('name_ar')
                                                ->label('اسم المشروع أو المعلم بالعربية')
                                                ->placeholder('مجمعات نيوم السكنية المستقبلية')
                                                ->required(),
                                            Forms\Components\TextInput::make('name_en')
                                                ->label('Landmark Name in English')
                                                ->placeholder('NEOM Future Living Residential Complexes')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('location_ar')
                                                ->label('الموقع بالعربية')
                                                ->placeholder('نيوم، المملكة العربية السعودية')
                                                ->required(),
                                            Forms\Components\TextInput::make('location_en')
                                                ->label('Location in English')
                                                ->placeholder('NEOM, Kingdom of Saudi Arabia')
                                                ->required(),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('badge')
                                                ->label('وسم المشروع (Badge)')
                                                ->placeholder('GIGA PROJECT, INFRASTRUCTURE, LUXURY HOSPITALITY')
                                                ->default('PROJECT'),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('domain, subway, hotel, location_city')
                                                ->default('domain'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('systems_ar')
                                                ->label('الأنظمة المنفذة بالعربية')
                                                ->placeholder('أنظمة تهوية مجاري مخفية صامتة ومضخات رفع ذكية')
                                                ->required(),
                                            Forms\Components\TextInput::make('systems_en')
                                                ->label('Deployed Systems in English')
                                                ->placeholder('Ultra-silent inline ventilation & smart inverter water pumps')
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['name_ar'] ?? $state['name_en'] ?? 'Landmark') . ' (' . ($state['badge'] ?? '') . ')')
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (D) Projects Trust Metrics
                        Forms\Components\Section::make('إحصائيات ومعايير الثقة الهندسية (Engineering Trust Benchmarks)')
                            ->description('إدارة أرقام الإنجاز والضمان واعتماد كود البناء السعودي باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'projects_trust_metrics')
                            ->schema([
                                Forms\Components\Repeater::make('projects_trust_metrics_list')
                                    ->label('أرقام وإحصائيات الاعتماد (Trust Metrics)')
                                    ->schema([
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('value')
                                                ->label('قيمة الإحصائية (Metric Value)')
                                                ->placeholder('+1,500, SBC 501, 5 YEARS, 24 HOURS')
                                                ->required(),
                                            Forms\Components\TextInput::make('icon')
                                                ->label('رمز الأيقونة (Material Icon)')
                                                ->placeholder('verified, fact_check, workspace_premium, bolt')
                                                ->default('verified'),
                                        ]),
                                        Forms\Components\Grid::make(2)->schema([
                                            Forms\Components\TextInput::make('label_ar')
                                                ->label('التسمية بالعربية')
                                                ->placeholder('مشروع هندسي معتمد')
                                                ->required(),
                                            Forms\Components\TextInput::make('label_en')
                                                ->label('Label in English')
                                                ->placeholder('Accredited Projects in KSA')
                                                ->required(),
                                        ]),
                                    ])
                                    ->collapsible()
                                    ->itemLabel(fn (array $state): ?string => ($state['value'] ?? '') . ' - ' . ($state['label_ar'] ?? $state['label_en'] ?? 'Metric'))
                                    ->columns(1)
                                    ->columnSpanFull(),
                            ]),

                        // (E) Projects CTA Banner
                        Forms\Components\Section::make('بانر طلب الاعتماد والدراسة الهندسية (Projects Specification CTA Banner)')
                            ->description('إدارة نصوص وروابط أزرار الاستشارة وحاسبة CFM باللغتين')
                            ->visible(fn ($get, $record) => ($get('section_key') ?? $record?->section_key) === 'projects_cta')
                            ->schema([
                                Forms\Components\TextInput::make('projects_cta_badge')
                                    ->label('وسم البانر (Badge Tag)')
                                    ->placeholder('ENGINEERING SUBMITTALS // CAD & BIM'),
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('projects_cta_primary_label_ar')
                                        ->label('نص الزر الرئيسي بالعربية')
                                        ->placeholder('احجز استشارة مشروع مجانية'),
                                    Forms\Components\TextInput::make('projects_cta_primary_label_en')
                                        ->label('Primary CTA Label in English')
                                        ->placeholder('Book Free Project Consultation'),
                                    Forms\Components\TextInput::make('projects_cta_primary_url')
                                        ->label('رابط الزر الرئيسي')
                                        ->default('/contact'),
                                ]),
                                Forms\Components\Grid::make(3)->schema([
                                    Forms\Components\TextInput::make('projects_cta_secondary_label_ar')
                                        ->label('نص الزر الثانوي بالعربية')
                                        ->placeholder('حساب CFM للمشروع'),
                                    Forms\Components\TextInput::make('projects_cta_secondary_label_en')
                                        ->label('Secondary CTA Label in English')
                                        ->placeholder('Calculate Project CFM'),
                                    Forms\Components\TextInput::make('projects_cta_secondary_url')
                                        ->label('رابط الزر الثانوي')
                                        ->default('/cfm-calculator'),
                                ]),
                            ]),

                        // (G) General Key-Value Meta Fallback for non-about sections or custom keys
                        Forms\Components\Section::make(__('Section Metadata & Custom Attributes (JSON)'))
                            ->description(__('Additional custom parameters and key-value mapping'))
                            ->collapsed()
                            ->visible(fn (Forms\Get $get): bool => collect($get('meta') ?? [])
                                ->every(fn ($value): bool => is_scalar($value) || is_null($value)))
                            ->schema([
                                Forms\Components\KeyValue::make('meta')
                                    ->label(__('Key-Value Attributes'))
                                    ->columnSpanFull(),
                            ]),
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make(__('Media & Display Settings / الوسائط والعرض'))
                            ->schema([
                                Forms\Components\TextInput::make('media_url')
                                    ->label(__('Media / Visual Asset URL / مسار الصورة أو الفيديو'))
                                    ->placeholder('/assets/about-factory.webp'),

                                Forms\Components\FileUpload::make('image_upload')
                                    ->label(__('Upload New Image / رفع صورة جديدة'))
                                    ->disk('public')
                                    ->directory('page-sections')
                                    ->image()
                                    ->maxSize(15360),

                                Forms\Components\TextInput::make('sort_order')
                                    ->label(__('Section Rendering Order / ترتيب الظهور'))
                                    ->numeric()
                                    ->default(0),

                                Forms\Components\Toggle::make('is_active')
                                    ->label(__('Live in Headless API / القسم مفعّل ونشط'))
                                    ->default(true),
                            ]),
                    ])->columnSpan(['lg' => 1]),
            ])->columns(3);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('page')
                    ->label(__('Page / الصفحة'))
                    ->badge()
                    ->color('primary')
                    ->sortable(),

                Tables\Columns\TextColumn::make('section_key')
                    ->label(__('Section Key / المعرف'))
                    ->searchable()
                    ->weight('bold')
                    ->color('secondary'),

                Tables\Columns\TextColumn::make('title_ar')
                    ->label('العنوان (عربي)')
                    ->searchable()
                    ->wrap(),

                Tables\Columns\TextColumn::make('title_en')
                    ->label('Title (English)')
                    ->searchable()
                    ->wrap(),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label(__('Order / الترتيب'))
                    ->sortable(),

                Tables\Columns\IconColumn::make('is_active')
                    ->label(__('Active / نشط'))
                    ->boolean(),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label(__('Updated / آخر تحديث'))
                    ->dateTime('d M Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('page')
                    ->options([
                        'home' => 'Home',
                        'about' => 'About',
                        'catalogue' => 'Catalogue',
                        'projects' => 'Projects',
                        'cfm_calculator' => 'CFM Calculator',
                        'contact' => 'Contact',
                        'privacy' => 'Privacy',
                    ]),
                Tables\Filters\TernaryFilter::make('is_active')
                    ->label(__('Active Only')),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->recordUrl(fn (PageSection $record): ?string => static::canEdit($record) ? static::getUrl('edit', ['record' => $record]) : null)
            ->recordAction(fn (PageSection $record): ?string => static::canEdit($record) ? null : 'view')
            ->defaultSort('sort_order', 'asc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPageSections::route('/'),
            'create' => Pages\CreatePageSection::route('/create'),
            'edit' => Pages\EditPageSection::route('/{record}/edit'),
        ];
    }
}
