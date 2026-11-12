<?php

namespace App\Filament\Pages\Home;

use App\Models\PageSection;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Grid;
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

class MediaVideoSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-video-camera';

    protected static ?int $navigationSort = 4;

    protected static string $view = 'filament.pages.home-section';

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['edit_home_sections', 'manage_media']);
    }

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'قسم الفيديو والوسائط' : 'Media & Video Section';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة قسم الفيديو والجولة التقنية المرئية' : 'Manage Media & Video Virtual Tour Section';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_media_video'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'معايير التصنيع والتدفق الهوائي في مختبرات ومصانع HEX',
                    'en' => 'Precision Manufacturing & Airflow Dynamics at HEX Facilities',
                ],
                'subtitle' => [
                    'ar' => 'المركز الهندسي والإنتاجي // جولة تقنية مرئية',
                    'en' => 'HEX ADVANCED ENGINEERING // VIRTUAL TECHNICAL TOUR',
                ],
                'content' => [
                    'ar' => 'شاهد خطوط الإنتاج المؤتمتة ومختبرات الفحص الميكانيكي ومعايرة معدلات التدفق CFM المعتمدة وفق كود البناء السعودي SBC 501 والمواصفات القياسية SASO.',
                    'en' => 'Experience automated production lines, acoustic testing chambers, and aerodynamic airflow calibration accredited under Saudi Building Code SBC 501 and SASO certifications.',
                ],
                'media_url' => '/assets/videos/hex-engineering-showcase.mp4',
                'sort_order' => 4,
                'is_active' => true,
                'meta' => [
                    'video_url' => '/assets/videos/hex-engineering-showcase.mp4',
                    'poster_url' => '/assets/about-factory.webp',
                    'badge_sbc' => 'SBC 501',
                    'badge_quality' => '1080P HD',
                    'autoplay' => true,
                    'loop' => true,
                    'muted' => true,
                    'reduced_motion_fallback' => true,
                    'feature_cards' => [
                        [
                            'icon' => 'verified',
                            'title_ar' => 'مطابقة كود SBC 501 وساسو',
                            'title_en' => 'SBC 501 & SASO Compliance',
                            'desc_ar' => 'معايرة ديناميكية هوائية نفقية تضمن تحقيق معدلات تدفق دقيقة معتمدة رسمياً.',
                            'desc_en' => 'Wind tunnel aerodynamic calibration ensuring certified airflow curves with zero variance.',
                        ],
                        [
                            'icon' => 'precision_manufacturing',
                            'title_ar' => 'خطوط إنتاج مؤتمتة CNC',
                            'title_en' => 'Automated Robotic CNC',
                            'desc_ar' => 'تشكيل معادن ليزري عالي الدقة وموازنة دوران توربينية تمنع الاهتزاز والضوضاء.',
                            'desc_en' => 'High-precision laser cutting and dynamic impeller balancing for whisper-quiet operation.',
                        ],
                        [
                            'icon' => 'graphic_eq',
                            'title_ar' => 'غرف فحص العزل الصوتي',
                            'title_en' => 'Acoustic Sound Testing',
                            'desc_ar' => 'قياس انبعاثات الصوت في حجرات معزولة لضمان مستويات هدوء قياسية حتى 0.8 سون.',
                            'desc_en' => 'Sound emission testing in anechoic chambers ensuring quiet performance down to 0.8 Sones.',
                        ],
                    ],
                ],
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

            'video_url' => $meta['video_url'] ?? $section->media_url ?? '/assets/videos/hex-engineering-showcase.mp4',
            'poster_url' => $meta['poster_url'] ?? '/assets/about-factory.webp',
            'badge_sbc' => $meta['badge_sbc'] ?? 'SBC 501',
            'badge_quality' => $meta['badge_quality'] ?? '1080P HD',

            'autoplay' => $meta['autoplay'] ?? true,
            'loop' => $meta['loop'] ?? true,
            'muted' => $meta['muted'] ?? true,
            'reduced_motion_fallback' => $meta['reduced_motion_fallback'] ?? true,

            // Feature Card 1
            'card_1_icon' => $meta['feature_cards'][0]['icon'] ?? 'verified',
            'card_1_title_ar' => $meta['feature_cards'][0]['title_ar'] ?? 'مطابقة كود SBC 501 وساسو',
            'card_1_title_en' => $meta['feature_cards'][0]['title_en'] ?? 'SBC 501 & SASO Compliance',
            'card_1_desc_ar' => $meta['feature_cards'][0]['desc_ar'] ?? 'معايرة ديناميكية هوائية نفقية تضمن تحقيق معدلات تدفق دقيقة معتمدة رسمياً.',
            'card_1_desc_en' => $meta['feature_cards'][0]['desc_en'] ?? 'Wind tunnel aerodynamic calibration ensuring certified airflow curves with zero variance.',

            // Feature Card 2
            'card_2_icon' => $meta['feature_cards'][1]['icon'] ?? 'precision_manufacturing',
            'card_2_title_ar' => $meta['feature_cards'][1]['title_ar'] ?? 'خطوط إنتاج مؤتمتة CNC',
            'card_2_title_en' => $meta['feature_cards'][1]['title_en'] ?? 'Automated Robotic CNC',
            'card_2_desc_ar' => $meta['feature_cards'][1]['desc_ar'] ?? 'تشكيل معادن ليزري عالي الدقة وموازنة دوران توربينية تمنع الاهتزاز والضوضاء.',
            'card_2_desc_en' => $meta['feature_cards'][1]['desc_en'] ?? 'High-precision laser cutting and dynamic impeller balancing for whisper-quiet operation.',

            // Feature Card 3
            'card_3_icon' => $meta['feature_cards'][2]['icon'] ?? 'graphic_eq',
            'card_3_title_ar' => $meta['feature_cards'][2]['title_ar'] ?? 'غرف فحص العزل الصوتي',
            'card_3_title_en' => $meta['feature_cards'][2]['title_en'] ?? 'Acoustic Sound Testing',
            'card_3_desc_ar' => $meta['feature_cards'][2]['desc_ar'] ?? 'قياس انبعاثات الصوت في حجرات معزولة لضمان مستويات هدوء قياسية حتى 0.8 سون.',
            'card_3_desc_en' => $meta['feature_cards'][2]['desc_en'] ?? 'Sound emission testing in anechoic chambers ensuring quiet performance down to 0.8 Sones.',

            'is_active' => $section->is_active ?? true,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Tabs::make('MediaVideoTabs')
                    ->tabs([
                        Tab::make($isAr ? 'العناوين والنصوص' : 'Headlines & Content')
                            ->icon('heroicon-o-language')
                            ->schema([
                                Grid::make(2)->schema([
                                    Section::make($isAr ? 'النسخة العربية (Arabic)' : 'Arabic Version (العربية)')
                                        ->schema([
                                            TextInput::make('subtitle_ar')
                                                ->label($isAr ? 'العنوان التمهيدي الذهبي' : 'Golden Eyebrow (Arabic)')
                                                ->required(),
                                            TextInput::make('title_ar')
                                                ->label($isAr ? 'العنوان الرئيسي للقسم H2' : 'Main Section Headline H2 (Arabic)')
                                                ->required(),
                                            Textarea::make('content_ar')
                                                ->label($isAr ? 'الوصف الهندسي التوضيحي' : 'Technical Description (Arabic)')
                                                ->rows(3)
                                                ->required(),
                                        ]),

                                    Section::make($isAr ? 'النسخة الإنجليزية (English)' : 'English Version')
                                        ->schema([
                                            TextInput::make('subtitle_en')
                                                ->label($isAr ? 'العنوان التمهيدي الذهبي (EN)' : 'Golden Eyebrow (English)')
                                                ->required(),
                                            TextInput::make('title_en')
                                                ->label($isAr ? 'العنوان الرئيسي للقسم (EN)' : 'Main Section Headline (English)')
                                                ->required(),
                                            Textarea::make('content_en')
                                                ->label($isAr ? 'الوصف الهندسي التوضيحي (EN)' : 'Technical Description (English)')
                                                ->rows(3)
                                                ->required(),
                                        ]),
                                ]),
                            ]),

                        Tab::make($isAr ? 'ملف الفيديو ومشغل الوسائط' : 'Video & Media Player')
                            ->icon('heroicon-o-video-camera')
                            ->schema([
                                Grid::make(2)->schema([
                                    Section::make($isAr ? 'مصدر الفيديو' : 'Video Source')
                                        ->schema([
                                            FileUpload::make('video_upload')
                                                ->label($isAr ? 'رفع ملف فيديو (MP4/WebM)' : 'Upload Video File')
                                                ->directory('sections/videos')
                                                ->disk('public')
                                                ->visibility('public')
                                                ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-m4v'])
                                                ->maxSize(102400) // 100MB
                                                ->helperText($isAr ? 'يدعم ملفات MP4 و WebM (حتى 100 ميجابايت).' : 'Supports MP4 & WebM videos (up to 100MB).'),
                                            TextInput::make('video_url')
                                                ->label($isAr ? 'أو مسار/رابط الفيديو المباشر' : 'Or Direct Video URL')
                                                ->default('/assets/videos/hex-engineering-showcase.mp4')
                                                ->helperText($isAr ? 'الافتراضي: /assets/videos/hex-engineering-showcase.mp4' : 'Default: /assets/videos/hex-engineering-showcase.mp4'),
                                        ]),

                                    Section::make($isAr ? 'صورة الغلاف (Poster)' : 'Poster Image Frame')
                                        ->schema([
                                            FileUpload::make('poster_upload')
                                                ->label($isAr ? 'رفع صورة بوستر جديدة' : 'Upload Poster Image')
                                                ->image()
                                                ->directory('sections/posters')
                                                ->disk('public')
                                                ->visibility('public')
                                                ->imageEditor(),
                                            TextInput::make('poster_url')
                                                ->label($isAr ? 'أو مسار صورة البوستر المباشر' : 'Or Direct Poster URL')
                                                ->default('/assets/about-factory.webp')
                                                ->helperText($isAr ? 'الافتراضي: /assets/about-factory.webp' : 'Default: /assets/about-factory.webp'),
                                        ]),
                                ]),

                                Section::make($isAr ? 'خيارات المشغل وشارات القياس' : 'Player Options & Telemetry Badges')
                                    ->schema([
                                        Grid::make(4)->schema([
                                            TextInput::make('badge_sbc')
                                                ->label($isAr ? 'شارة الاعتماد 1' : 'Badge 1')
                                                ->default('SBC 501'),
                                            TextInput::make('badge_quality')
                                                ->label($isAr ? 'شارة الجودة 2' : 'Badge 2')
                                                ->default('1080P HD'),
                                            Toggle::make('autoplay')
                                                ->label($isAr ? 'تشغيل تلقائي صامت' : 'Muted Autoplay')
                                                ->default(true),
                                            Toggle::make('loop')
                                                ->label($isAr ? 'تكرار مستمر' : 'Continuous Loop')
                                                ->default(true),
                                        ]),
                                        Grid::make(2)->schema([
                                            Toggle::make('muted')
                                                ->label($isAr ? 'بدء التشغيل بوضع صامت' : 'Start Muted')
                                                ->default(true),
                                            Toggle::make('reduced_motion_fallback')
                                                ->label($isAr ? 'دعم تقليل الحركة تلقائياً' : 'Reduced Motion Auto Fallback')
                                                ->default(true),
                                        ]),
                                    ]),
                            ]),

                        Tab::make($isAr ? 'الركائز التقنية الثلاث' : '3 Technical Feature Cards')
                            ->icon('heroicon-o-cpu-chip')
                            ->schema([
                                Section::make($isAr ? 'البطاقة 1 (مطابقة الكود وساسو)' : 'Card 1 (Code & SASO)')
                                    ->schema([
                                        Grid::make(3)->schema([
                                            TextInput::make('card_1_icon')->label($isAr ? 'رمز الأيقونة' : 'Icon Name')->default('verified'),
                                            TextInput::make('card_1_title_ar')->label($isAr ? 'العنوان (العربية)' : 'Title (AR)')->required(),
                                            TextInput::make('card_1_title_en')->label($isAr ? 'العنوان (English)' : 'Title (EN)')->required(),
                                        ]),
                                        Grid::make(2)->schema([
                                            Textarea::make('card_1_desc_ar')->label($isAr ? 'الوصف (العربية)' : 'Desc (AR)')->rows(2)->required(),
                                            Textarea::make('card_1_desc_en')->label($isAr ? 'الوصف (English)' : 'Desc (EN)')->rows(2)->required(),
                                        ]),
                                    ]),

                                Section::make($isAr ? 'البطاقة 2 (خطوط الإنتاج الآلية)' : 'Card 2 (Robotic Production)')
                                    ->schema([
                                        Grid::make(3)->schema([
                                            TextInput::make('card_2_icon')->label($isAr ? 'رمز الأيقونة' : 'Icon Name')->default('precision_manufacturing'),
                                            TextInput::make('card_2_title_ar')->label($isAr ? 'العنوان (العربية)' : 'Title (AR)')->required(),
                                            TextInput::make('card_2_title_en')->label($isAr ? 'العنوان (English)' : 'Title (EN)')->required(),
                                        ]),
                                        Grid::make(2)->schema([
                                            Textarea::make('card_2_desc_ar')->label($isAr ? 'الوصف (العربية)' : 'Desc (AR)')->rows(2)->required(),
                                            Textarea::make('card_2_desc_en')->label($isAr ? 'الوصف (English)' : 'Desc (EN)')->rows(2)->required(),
                                        ]),
                                    ]),

                                Section::make($isAr ? 'البطاقة 3 (العزل الصوتي)' : 'Card 3 (Acoustic Testing)')
                                    ->schema([
                                        Grid::make(3)->schema([
                                            TextInput::make('card_3_icon')->label($isAr ? 'رمز الأيقونة' : 'Icon Name')->default('graphic_eq'),
                                            TextInput::make('card_3_title_ar')->label($isAr ? 'العنوان (العربية)' : 'Title (AR)')->required(),
                                            TextInput::make('card_3_title_en')->label($isAr ? 'العنوان (English)' : 'Title (EN)')->required(),
                                        ]),
                                        Grid::make(2)->schema([
                                            Textarea::make('card_3_desc_ar')->label($isAr ? 'الوصف (العربية)' : 'Desc (AR)')->rows(2)->required(),
                                            Textarea::make('card_3_desc_en')->label($isAr ? 'الوصف (English)' : 'Desc (EN)')->rows(2)->required(),
                                        ]),
                                    ]),
                            ]),
                    ]),

                Toggle::make('is_active')
                    ->label($isAr ? 'قسم الفيديو مفعّل ونشط على الموقع' : 'Section is Live & Active on Website')
                    ->helperText($isAr ? 'يمكنك إخفاء أو إظهار هذا القسم المخصص من الصفحة الرئيسية بنقرة واحدة.' : 'Easily toggle this dedicated section on or off from the CMS.')
                    ->default(true),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $state = $this->form->getState();
        $isAr = app()->getLocale() === 'ar';

        $section = PageSection::firstOrNew(['section_key' => 'home_media_video']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        // Video and poster resolution
        $videoUrl = !empty($state['video_upload'])
            ? '/storage/' . $state['video_upload']
            : ($state['video_url'] ?? '/assets/videos/hex-engineering-showcase.mp4');

        $posterUrl = !empty($state['poster_upload'])
            ? '/storage/' . $state['poster_upload']
            : ($state['poster_url'] ?? '/assets/about-factory.webp');

        $section->media_url = $videoUrl;

        $section->meta = [
            'video_url' => $videoUrl,
            'poster_url' => $posterUrl,
            'badge_sbc' => $state['badge_sbc'] ?? 'SBC 501',
            'badge_quality' => $state['badge_quality'] ?? '1080P HD',
            'autoplay' => $state['autoplay'] ?? true,
            'loop' => $state['loop'] ?? true,
            'muted' => $state['muted'] ?? true,
            'reduced_motion_fallback' => $state['reduced_motion_fallback'] ?? true,
            'feature_cards' => [
                [
                    'icon' => $state['card_1_icon'] ?? 'verified',
                    'title_ar' => $state['card_1_title_ar'],
                    'title_en' => $state['card_1_title_en'],
                    'desc_ar' => $state['card_1_desc_ar'],
                    'desc_en' => $state['card_1_desc_en'],
                ],
                [
                    'icon' => $state['card_2_icon'] ?? 'precision_manufacturing',
                    'title_ar' => $state['card_2_title_ar'],
                    'title_en' => $state['card_2_title_en'],
                    'desc_ar' => $state['card_2_desc_ar'],
                    'desc_en' => $state['card_2_desc_en'],
                ],
                [
                    'icon' => $state['card_3_icon'] ?? 'graphic_eq',
                    'title_ar' => $state['card_3_title_ar'],
                    'title_en' => $state['card_3_title_en'],
                    'desc_ar' => $state['card_3_desc_ar'],
                    'desc_en' => $state['card_3_desc_en'],
                ],
            ],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 4;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم الفيديو والوسائط بنجاح!' : 'Media & Video section saved successfully!')
            ->success()
            ->send();
    }
}
