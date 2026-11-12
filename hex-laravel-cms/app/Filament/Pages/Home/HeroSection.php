<?php

namespace App\Filament\Pages\Home;

use App\Models\PageSection;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Radio;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\Tabs;
use Filament\Forms\Components\Tabs\Tab;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Pages\Page;

class HeroSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-sparkles';

    protected static ?int $navigationSort = 2;

    protected static string $view = 'filament.pages.home-section';

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasPermission('edit_home_sections');
    }

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'القسم الرئيسي والبانر' : 'Hero Section & Banner';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة القسم الرئيسي والبانر التفاعلي' : 'Manage Hero Section & Interactive Banner';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_hero'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات',
                    'en' => 'A Leading Saudi Brand in Building Materials & Finishes',
                ],
                'subtitle' => [
                    'ar' => 'قيمة أكثر انسجاماً، حيث تلتقي جودة التصميم بكفاءة الأداء',
                    'en' => 'Harmonized Engineering Where Precision Meets Unyielding Reliability',
                ],
                'content' => [
                    'ar' => 'نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه وفق أعلى المعايير السعودية والدولية المعتمدة، للمشاريع السكنية والتجارية الكبرى.',
                    'en' => 'Pioneering integrated mechanical ventilation and hydraulic water systems built to the highest Saudi and international building codes for luxury residential and mega commercial projects.',
                ],
                'media_url' => '/assets/hero.webp',
                'sort_order' => 1,
                'is_active' => true,
            ]
        );

        $meta = $section->meta ?? [];

        $this->form->fill([
            'title_ar' => $section->getTranslation('title', 'ar', false),
            'title_en' => $section->getTranslation('title', 'en', false),
            'subtitle_ar' => $section->getTranslation('subtitle', 'ar', false),
            'subtitle_en' => $section->getTranslation('subtitle', 'en', false),
            'content_ar' => $section->getTranslation('content', 'ar', false),
            'content_en' => $section->getTranslation('content', 'en', false),
            'media_url' => $section->media_url ?? '/assets/hero.webp',
            'is_active' => $section->is_active,

            // CTAs
            'cta_primary_label_ar' => $meta['cta_primary']['label_ar'] ?? 'اكتشف المزيد',
            'cta_primary_label_en' => $meta['cta_primary']['label_en'] ?? 'Explore Products',
            'cta_primary_url' => $meta['cta_primary']['url'] ?? '/products',

            'cta_secondary_label_ar' => $meta['cta_secondary']['label_ar'] ?? 'حساب قدرة التهوية CFM',
            'cta_secondary_label_en' => $meta['cta_secondary']['label_en'] ?? 'Calculate CFM Airflow',
            'cta_secondary_url' => $meta['cta_secondary']['url'] ?? '/cfm-calculator',

            // HUD Overlays
            'hud_efficiency' => $meta['hud_metrics']['efficiency'] ?? '98.4%',
            'hud_max_cfm' => $meta['hud_metrics']['max_cfm'] ?? '1,300 CFM MAX',
            'hud_noise' => $meta['hud_metrics']['noise'] ?? '< 28 dB SILENT',
            'hud_cert' => $meta['hud_metrics']['cert'] ?? 'SASO REG. SA-889',

            // Hero Background Visual & Video Options
            'hero_bg_mode' => $meta['bg_mode'] ?? 'video',
            'hero_video_url' => $meta['video_url'] ?? '/assets/videos/hex-facility-modern.mp4',
            'hero_poster_url' => (!empty($meta['poster_url']) && !str_contains((string) $meta['poster_url'], 'hex-facility-reference')) ? $meta['poster_url'] : '',
            'hero_video_autoplay' => $meta['autoplay'] ?? true,
            'hero_video_loop' => $meta['loop'] ?? true,
            'hero_video_muted' => $meta['muted'] ?? true,
            'hero_allow_client_toggle' => $meta['allow_client_toggle'] ?? true,
            'hero_reduced_motion_fallback' => $meta['reduced_motion_fallback'] ?? true,

            // Trust Anchors
            'anchor_1_desc_ar' => $meta['trust_anchors'][0]['label_ar'] ?? 'مطابق لكود البناء',
            'anchor_1_desc_en' => $meta['trust_anchors'][0]['label_en'] ?? 'SBC 501 Compliant',

            'anchor_2_desc_ar' => $meta['trust_anchors'][1]['label_ar'] ?? 'ضمان استبدال 5 سنوات',
            'anchor_2_desc_en' => $meta['trust_anchors'][1]['label_en'] ?? '5-Year Direct Warranty',

            'anchor_3_desc_ar' => $meta['trust_anchors'][2]['label_ar'] ?? 'تصنيف طاقة فئة A+',
            'anchor_3_desc_en' => $meta['trust_anchors'][2]['label_en'] ?? 'Class A+ Efficiency',
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Tabs::make('HeroSectionTabs')
                    ->tabs([
                        Tab::make($isAr ? 'العناوين والنصوص' : 'Headlines & Text Content')
                            ->icon('heroicon-o-language')
                            ->schema([
                                Grid::make(2)->schema([
                                    Section::make($isAr ? 'النسخة العربية (Arabic)' : 'Arabic Version (العربية)')
                                        ->schema([
                                            TextInput::make('subtitle_ar')
                                                ->label($isAr ? 'العنوان التمهيدي الذهبي' : 'Sub-headline Accent (Arabic)')
                                                ->required(),
                                            TextInput::make('title_ar')
                                                ->label($isAr ? 'العنوان الرئيسي H1' : 'Main H1 Headline (Arabic)')
                                                ->required(),
                                            Textarea::make('content_ar')
                                                ->label($isAr ? 'الوصف التمهيدي' : 'Lead Narrative (Arabic)')
                                                ->rows(3)
                                                ->required(),
                                        ]),

                                    Section::make($isAr ? 'النسخة الإنجليزية (English)' : 'English Version')
                                        ->schema([
                                            TextInput::make('subtitle_en')
                                                ->label($isAr ? 'العنوان التمهيدي الذهبي (EN)' : 'Sub-headline Accent (English)')
                                                ->required(),
                                            TextInput::make('title_en')
                                                ->label($isAr ? 'العنوان الرئيسي (EN)' : 'Main H1 Headline (English)')
                                                ->required(),
                                            Textarea::make('content_en')
                                                ->label($isAr ? 'الوصف التمهيدي (EN)' : 'Lead Narrative (English)')
                                                ->rows(3)
                                                ->required(),
                                        ]),
                                ]),
                            ]),

                        Tab::make($isAr ? 'الصورة والمجسم' : '3D Equipment Visual')
                            ->icon('heroicon-o-photo')
                            ->schema([
                                Section::make($isAr ? 'صورة المجسم ثلاثي الأبعاد' : 'Hero 3D Visual Mockup')
                                    ->description($isAr ? 'ارفع صورة جديدة ثلاثية الأبعاد لوحدات HEX أو استخدم المسار المباشر' : 'Upload a 3D equipment mockup or enter an existing direct file path')
                                    ->schema([
                                        FileUpload::make('image_upload')
                                            ->label($isAr ? 'رفع صورة جديدة' : 'Upload Image File')
                                            ->image()
                                            ->directory('sections')
                                            ->disk('public')
                                            ->visibility('public')
                                            ->imageEditor()
                                            ->helperText($isAr ? 'يمكنك رفع صور بصيغة WebP, PNG, JPG بجودة عالية.' : 'Supports high-res WebP, PNG, and JPG formats.'),
                                        TextInput::make('media_url')
                                            ->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')
                                            ->default('/assets/hero.webp')
                                            ->helperText($isAr ? 'إذا قمت برفع صورة أعلاه فسيتم اعتمادها تلقائياً.' : 'Automatic override when a file is uploaded above.'),
                                    ]),
                            ]),

                        Tab::make($isAr ? 'خلفية الترويسة (فيديو / صورة)' : 'Hero Background (Video / Static)')
                            ->icon('heroicon-o-video-camera')
                            ->schema([
                                Section::make($isAr ? 'خيارات العرض المرئي في خلفية الترويسة' : 'Hero Background Presentation Mode')
                                    ->description($isAr ? 'اختر بين عرض فيديو متحرك صامت في الخلفية أو صورة ثابتة، مع تحديد مسارات الوسائط وخيارات التشغيل للعميل.' : 'Deliver both options so the client can choose between a moving background video or static poster visual.')
                                    ->schema([
                                        Radio::make('hero_bg_mode')
                                            ->label($isAr ? 'وضع العرض الافتراضي للترويسة' : 'Default Hero Background Mode')
                                            ->options([
                                                'video' => $isAr ? 'خلفية فيديو متحركة (Moving Hero Video Background)' : 'Moving Hero Video Background',
                                                'static' => $isAr ? 'خلفية صورة ثابتة (Static Poster Image)' : 'Static Poster Image',
                                            ])
                                            ->descriptions([
                                                'video' => $isAr ? 'تشغيل فيديو متحرك صامت مع صورة بوستر كبديل وخاصية إيقاف مؤقت وتقليل حركة.' : 'Muted autoplay loop with poster fallback, play/pause controls, and reduced-motion fallback.',
                                                'static' => $isAr ? 'عرض صورة البانر الهندسية الثابتة ذات الدقة العالية.' : 'Clean static architectural engineering visual.',
                                            ])
                                            ->default('video')
                                            ->required(),

                                        Grid::make(2)->schema([
                                            Section::make($isAr ? 'ملف ورابط الفيديو' : 'Hero Video Source')
                                                ->schema([
                                                    FileUpload::make('hero_video_upload')
                                                        ->label($isAr ? 'رفع ملف فيديو (MP4/WebM)' : 'Upload Video File (MP4/WebM)')
                                                        ->directory('sections/videos')
                                                        ->disk('public')
                                                        ->visibility('public')
                                                        ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-m4v'])
                                                        ->maxSize(102400)
                                                        ->helperText($isAr ? 'ارفع فيديو خفيف ومضغوط للمرور السلس في الخلفية (يدعم حتى 100 ميجابايت).' : 'Upload an optimized lightweight video for background playback (up to 100MB).'),
                                                    TextInput::make('hero_video_url')
                                                        ->label($isAr ? 'أو مسار/رابط الفيديو' : 'Or Video URL / Path')
                                                        ->default('/assets/videos/hex-hero-loop.mp4')
                                                        ->helperText($isAr ? 'الافتراضي: /assets/videos/hex-hero-loop.mp4' : 'Default: /assets/videos/hex-hero-loop.mp4'),
                                                ]),

                                            Section::make($isAr ? 'صورة البوستر البديلة' : 'Poster Image Fallback')
                                                ->schema([
                                                    FileUpload::make('hero_poster_upload')
                                                        ->label($isAr ? 'رفع صورة بوستر جديدة' : 'Upload Poster Image')
                                                        ->image()
                                                        ->directory('sections/posters')
                                                        ->disk('public')
                                                        ->visibility('public')
                                                        ->imageEditor(),
                                                    TextInput::make('hero_poster_url')
                                                        ->label($isAr ? 'أو مسار صورة البوستر' : 'Or Poster Image Path')
                                                        ->default('/assets/about-quality.webp')
                                                        ->helperText($isAr ? 'الافتراضي: /assets/about-quality.webp' : 'Default: /assets/about-quality.webp'),
                                                ]),
                                        ]),

                                        Grid::make(3)->schema([
                                            Toggle::make('hero_video_autoplay')
                                                ->label($isAr ? 'تشغيل تلقائي (Autoplay)' : 'Autoplay')
                                                ->default(true),
                                            Toggle::make('hero_video_muted')
                                                ->label($isAr ? 'صامت (Muted)' : 'Muted')
                                                ->default(true),
                                            Toggle::make('hero_video_loop')
                                                ->label($isAr ? 'تكرار مستمر (Loop)' : 'Loop')
                                                ->default(true),
                                        ]),

                                        Grid::make(1)->schema([
                                            Toggle::make('hero_reduced_motion_fallback')
                                                ->label($isAr ? 'دعم تقليل الحركة تلقائياً (Reduced Motion)' : 'Auto Reduced-Motion Fallback')
                                                ->helperText($isAr ? 'إيقاف الفيديو والاعتماد على البوستر إذا كانت إعدادات جهاز العميل تفضل تقليل الحركة.' : 'Automatically pauses video and displays poster if visitor prefers reduced motion.')
                                                ->default(true),
                                        ]),
                                    ]),
                            ]),

                        Tab::make($isAr ? 'أزرار الإجراء' : 'Call-To-Action Buttons')
                            ->icon('heroicon-o-cursor-arrow-rays')
                            ->schema([
                                Grid::make(2)->schema([
                                    Section::make($isAr ? 'الزر الرئيسي' : 'Primary CTA Button')
                                        ->schema([
                                            TextInput::make('cta_primary_label_ar')->label($isAr ? 'نص الزر بالعربية' : 'Button Label (Arabic)')->required(),
                                            TextInput::make('cta_primary_label_en')->label($isAr ? 'نص الزر بالإنجليزية' : 'Button Label (English)')->required(),
                                            TextInput::make('cta_primary_url')->label($isAr ? 'الرابط URL' : 'Target URL')->default('/products')->required(),
                                        ]),
                                    Section::make($isAr ? 'الزر الثانوي' : 'Secondary CTA Button')
                                        ->schema([
                                            TextInput::make('cta_secondary_label_ar')->label($isAr ? 'نص الزر بالعربية' : 'Button Label (Arabic)')->required(),
                                            TextInput::make('cta_secondary_label_en')->label($isAr ? 'نص الزر بالإنجليزية' : 'Button Label (English)')->required(),
                                            TextInput::make('cta_secondary_url')->label($isAr ? 'الرابط URL' : 'Target URL')->default('/cfm-calculator')->required(),
                                        ]),
                                ]),
                            ]),

                        Tab::make($isAr ? 'مؤشرات HUD وركائز الثقة' : 'HUD Metrics & Trust Anchors')
                            ->icon('heroicon-o-chart-bar')
                            ->schema([
                                Section::make($isAr ? 'مؤشرات شاشة العرض الرقمية' : 'Digital HUD Overlay Metrics')
                                    ->schema([
                                        Grid::make(4)->schema([
                                            TextInput::make('hud_efficiency')->label($isAr ? 'كفاءة تدفق الهواء' : 'Airflow Efficiency')->default('98.4%'),
                                            TextInput::make('hud_max_cfm')->label($isAr ? 'أقصى سحب CFM' : 'Maximum CFM Exhaust')->default('1,300 CFM MAX'),
                                            TextInput::make('hud_noise')->label($isAr ? 'مستوى الهدوء' : 'Sound Pressure Noise')->default('< 28 dB SILENT'),
                                            TextInput::make('hud_cert')->label($isAr ? 'رقم تسجيل SASO' : 'SASO Certification Ref')->default('SASO REG. SA-889'),
                                        ]),
                                    ]),

                                Section::make($isAr ? 'ركائز الثقة الثلاثية' : '3 Core Trust Anchors')
                                    ->schema([
                                        Grid::make(3)->schema([
                                            TextInput::make('anchor_1_desc_ar')->label($isAr ? 'الركيزة 1 (العربية)' : 'Anchor 1 (Arabic)')->default('مطابق لكود البناء'),
                                            TextInput::make('anchor_1_desc_en')->label($isAr ? 'الركيزة 1 (إنجليزية)' : 'Anchor 1 (English)')->default('SBC 501 Compliant'),
                                            TextInput::make('anchor_2_desc_ar')->label($isAr ? 'الركيزة 2 (العربية)' : 'Anchor 2 (Arabic)')->default('ضمان استبدال 5 سنوات'),
                                            TextInput::make('anchor_2_desc_en')->label($isAr ? 'الركيزة 2 (إنجليزية)' : 'Anchor 2 (English)')->default('5-Year Direct Warranty'),
                                            TextInput::make('anchor_3_desc_ar')->label($isAr ? 'الركيزة 3 (العربية)' : 'Anchor 3 (Arabic)')->default('تصنيف طاقة فئة A+'),
                                            TextInput::make('anchor_3_desc_en')->label($isAr ? 'الركيزة 3 (إنجليزية)' : 'Anchor 3 (English)')->default('Class A+ Efficiency'),
                                        ]),
                                    ]),
                            ]),
                    ]),

                Toggle::make('is_active')
                    ->label($isAr ? 'القسم مفعّل ونشط على الموقع' : 'Section is Live & Active on Website')
                    ->default(true),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $state = $this->form->getState();
        $isAr = app()->getLocale() === 'ar';

        $section = PageSection::firstOrNew(['section_key' => 'home_hero']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        // Handle image upload vs direct url
        if (!empty($state['image_upload'])) {
            $section->media_url = '/storage/' . $state['image_upload'];
        } else {
            $section->media_url = $state['media_url'];
        }

        // Handle hero background video & poster upload vs direct url
        $heroVideo = !empty($state['hero_video_upload'])
            ? '/storage/' . $state['hero_video_upload']
            : ($state['hero_video_url'] ?? '/assets/videos/hex-facility-modern.mp4');

        $heroPoster = !empty($state['hero_poster_upload'])
            ? '/storage/' . $state['hero_poster_upload']
            : (!empty($state['image_upload'])
                ? '/storage/' . $state['image_upload']
                : (!empty($state['hero_poster_url']) && !str_contains($state['hero_poster_url'], 'hex-facility-reference')
                    ? $state['hero_poster_url']
                    : null));

        // Keep media_url synced with the active background visual
        $section->media_url = $state['hero_bg_mode'] === 'static' ? $heroPoster : $heroVideo;

        $section->meta = [
            'bg_mode' => $state['hero_bg_mode'] ?? 'video',
            'video_url' => $heroVideo,
            'poster_url' => $heroPoster,
            'autoplay' => $state['hero_video_autoplay'] ?? true,
            'loop' => $state['hero_video_loop'] ?? true,
            'muted' => $state['hero_video_muted'] ?? true,
            'allow_client_toggle' => $state['hero_allow_client_toggle'] ?? true,
            'reduced_motion_fallback' => $state['hero_reduced_motion_fallback'] ?? true,
            'cta_primary' => [
                'label_ar' => $state['cta_primary_label_ar'],
                'label_en' => $state['cta_primary_label_en'],
                'url' => $state['cta_primary_url'],
            ],
            'cta_secondary' => [
                'label_ar' => $state['cta_secondary_label_ar'],
                'label_en' => $state['cta_secondary_label_en'],
                'url' => $state['cta_secondary_url'],
            ],
            'hud_metrics' => [
                'efficiency' => $state['hud_efficiency'],
                'max_cfm' => $state['hud_max_cfm'],
                'noise' => $state['hud_noise'],
                'cert' => $state['hud_cert'],
            ],
            'trust_anchors' => [
                ['code' => 'SBC CODE', 'label_ar' => $state['anchor_1_desc_ar'], 'label_en' => $state['anchor_1_desc_en'] ?? 'SBC 501 Compliant'],
                ['code' => '5Y WARRANTY', 'label_ar' => $state['anchor_2_desc_ar'], 'label_en' => $state['anchor_2_desc_en'] ?? '5-Year Direct Warranty'],
                ['code' => 'EFFICIENCY', 'label_ar' => $state['anchor_3_desc_ar'], 'label_en' => $state['anchor_3_desc_en'] ?? 'Class A+ Efficiency'],
            ],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 1;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ القسم الرئيسي والبانر بنجاح!' : 'Hero section saved successfully!')
            ->success()
            ->send();
    }
}
