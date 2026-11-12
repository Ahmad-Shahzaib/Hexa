<?php

namespace App\Filament\Pages\Projects;

use App\Models\PageSection;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Repeater;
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

class ProjectsHeroSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-sparkles';

    protected static ?int $navigationSort = 1;

    protected static string $view = 'filament.pages.home-section';

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_projects');
    }

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'المشاريع والاعتمادات' : 'Projects & Accreditations';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'القسم الرئيسي والبانر' : 'Hero Section & Metrics';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة القسم الرئيسي لصفحة المشاريع والاعتمادات' : 'Manage Projects Hero Section & Trust Metrics';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'projects_hero'],
            [
                'page' => 'projects',
                'title' => [
                    'ar' => 'حلول هندسية معتمدة لكبرى مشاريع المملكة',
                    'en' => 'Certified Engineering Solutions for Major KSA Projects',
                ],
                'subtitle' => [
                    'ar' => 'أكثر من 1,500 منشأة ومجمع نوعي في الرياض، جدة، الدمام، ونيوم، مدعومة باعتمادات المكاتب الاستشارية الكبرى وكود البناء السعودي (SBC 501) مع ضمان الاستبدال الفوري لمدة 5 سنوات.',
                    'en' => 'Over 1,500 prestigious installations across Riyadh, Jeddah, Dammam, and NEOM, backed by top engineering consultant approvals, SBC 501 compliance, and 5-year immediate replacement warranties.',
                ],
                'content' => [
                    'ar' => 'من مجمعات الفلل السكنية الكبرى إلى مشاريع البنية التحتية، تلعب أنظمة HEX دوراً أساسياً في كفاءة وموثوقية المشاريع التنموية الكبرى في المملكة.',
                    'en' => 'From mega residential compounds to premier national infrastructure, HEX engineering systems provide proven long-term reliability.',
                ],
                'media_url' => '/assets/about-robotics.webp',
                'meta' => [
                    'tag' => 'PROJECTS & ACCREDITATIONS // KSA VISION 2030',
                    'breadcrumb_label_ar' => 'المشاريع والاعتمادات',
                    'breadcrumb_label_en' => 'Projects & Accreditations',
                ],
                'sort_order' => 1,
                'is_active' => true,
            ]
        );

        $trustSec = PageSection::where('section_key', 'projects_trust_metrics')->first();
        $trustMetrics = $trustSec->meta['metrics'] ?? null;

        $meta = $section->meta ?? [];

        $defaultMetrics = [
            [
                'value' => '+1,500',
                'icon' => 'verified',
                'label_ar' => 'مشروع هندسي معتمد',
                'label_en' => 'Accredited Projects in KSA',
            ],
            [
                'value' => 'SBC 501',
                'icon' => 'fact_check',
                'label_ar' => 'مطابق لكود البناء السعودي',
                'label_en' => 'Saudi Building Code Compliant',
            ],
            [
                'value' => '5 YEARS',
                'icon' => 'workspace_premium',
                'label_ar' => 'استبدال فوري دون انتظار',
                'label_en' => 'Direct Showroom Replacement',
            ],
            [
                'value' => '24 HOURS',
                'icon' => 'bolt',
                'label_ar' => 'دراسة هندسية وجداول BOQ',
                'label_en' => 'Fast Turnaround BOQ Review',
            ],
        ];

        $this->form->fill([
            'title_ar' => $section->getTranslation('title', 'ar', false),
            'title_en' => $section->getTranslation('title', 'en', false),
            'subtitle_ar' => $section->getTranslation('subtitle', 'ar', false),
            'subtitle_en' => $section->getTranslation('subtitle', 'en', false),
            'content_ar' => $section->getTranslation('content', 'ar', false),
            'content_en' => $section->getTranslation('content', 'en', false),
            'breadcrumb_ar' => $meta['breadcrumb_label_ar'] ?? 'المشاريع والاعتمادات',
            'breadcrumb_en' => $meta['breadcrumb_label_en'] ?? 'Projects & Accreditations',
            'tag' => $meta['tag'] ?? 'PROJECTS & ACCREDITATIONS // KSA VISION 2030',
            'media_url' => $section->media_url ?? '/assets/about-robotics.webp',
            'is_active' => (bool) ($section->is_active ?? true),
            'metrics' => $meta['metrics'] ?? $trustMetrics ?? $defaultMetrics,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                // Tabs for Bilingual Content
                Tabs::make('HeroTranslations')
                    ->tabs([
                        Tab::make($isAr ? 'المحتوى بالعربية (Arabic)' : 'Arabic Content')
                            ->icon('heroicon-m-language')
                            ->schema([
                                TextInput::make('title_ar')
                                    ->label($isAr ? 'العنوان الرئيسي بالعربية' : 'Main Title (Arabic)')
                                    ->required()
                                    ->maxLength(255),

                                Textarea::make('subtitle_ar')
                                    ->label($isAr ? 'الوصف الفرعي بالعربية' : 'Subtitle (Arabic)')
                                    ->rows(3)
                                    ->required(),

                                Textarea::make('content_ar')
                                    ->label($isAr ? 'الوصف التفصيلي بالعربية' : 'Detailed Content (Arabic)')
                                    ->rows(2),

                                TextInput::make('breadcrumb_ar')
                                    ->label($isAr ? 'تسمية مسار التنقل (Breadcrumb AR)' : 'Breadcrumb Label (Arabic)')
                                    ->default('المشاريع والاعتمادات'),
                            ]),

                        Tab::make($isAr ? 'المحتوى بالإنجليزية (English)' : 'English Content')
                            ->icon('heroicon-m-globe-alt')
                            ->schema([
                                TextInput::make('title_en')
                                    ->label($isAr ? 'العنوان الرئيسي بالإنجليزية' : 'Main Title (English)')
                                    ->required()
                                    ->maxLength(255),

                                Textarea::make('subtitle_en')
                                    ->label($isAr ? 'الوصف الفرعي بالإنجليزية' : 'Subtitle (English)')
                                    ->rows(3)
                                    ->required(),

                                Textarea::make('content_en')
                                    ->label($isAr ? 'الوصف التفصيلي بالإنجليزية' : 'Detailed Content (English)')
                                    ->rows(2),

                                TextInput::make('breadcrumb_en')
                                    ->label($isAr ? 'تسمية مسار التنقل (Breadcrumb EN)' : 'Breadcrumb Label (English)')
                                    ->default('Projects & Accreditations'),
                            ]),
                    ])
                    ->columnSpanFull(),

                // Visual Banner & Metadata Section
                Section::make($isAr ? 'المظهر البصري والوسائط' : 'Visual Appearance & Media')
                    ->schema([
                        Grid::make(2)
                            ->schema([
                                TextInput::make('tag')
                                    ->label($isAr ? 'وسم التصنيف الفوقي (Technical Tag)' : 'Technical Tag Badge')
                                    ->placeholder('PROJECTS & ACCREDITATIONS // KSA VISION 2030')
                                    ->default('PROJECTS & ACCREDITATIONS // KSA VISION 2030')
                                    ->columnSpan(1),

                                Toggle::make('is_active')
                                    ->label($isAr ? 'تفعيل القسم في الموقع' : 'Section Active Status')
                                    ->default(true)
                                    ->columnSpan(1),
                            ]),

                        Grid::make(2)
                            ->schema([
                                FileUpload::make('image_upload')
                                    ->label($isAr ? 'رفع صورة خلفية جديدة للبانر' : 'Upload Banner Background Image')
                                    ->image()
                                    ->directory('sections')
                                    ->maxSize(10240)
                                    ->helperText($isAr ? 'الصورة الموصى بها: 1920x1080 بدقة عالية' : 'Recommended resolution: 1920x1080 high quality'),

                                TextInput::make('media_url')
                                    ->label($isAr ? 'أو مسار الصورة الافتراضية' : 'Or Default Image Path')
                                    ->default('/assets/about-robotics.webp'),
                            ]),
                    ])
                    ->collapsible(),

                // Trust Metrics Repeater (4 Key Stat Cards)
                Section::make($isAr ? 'أرقام وإحصائيات الثقة الهندسية (Trust Metrics)' : 'Engineering Trust Metrics')
                    ->description($isAr ? 'البطاقات الأربع المعروضة أسفل العنوان الرئيسي للقسم' : 'The 4 metric cards displayed below the main hero heading')
                    ->schema([
                        Repeater::make('metrics')
                            ->label($isAr ? 'مؤشرات الثقة' : 'Metrics Cards')
                            ->schema([
                                Grid::make(4)
                                    ->schema([
                                        TextInput::make('value')
                                            ->label($isAr ? 'القيمة / الرقم' : 'Value / Metric')
                                            ->placeholder('+1,500')
                                            ->required(),

                                        TextInput::make('icon')
                                            ->label($isAr ? 'رمز الأيقونة (Material Symbol)' : 'Icon Name')
                                            ->placeholder('verified')
                                            ->required(),

                                        TextInput::make('label_ar')
                                            ->label($isAr ? 'التسمية بالعربية' : 'Label (Arabic)')
                                            ->placeholder('مشروع هندسي معتمد')
                                            ->required(),

                                        TextInput::make('label_en')
                                            ->label($isAr ? 'التسمية بالإنجليزية' : 'Label (English)')
                                            ->placeholder('Accredited Projects in KSA')
                                            ->required(),
                                    ]),
                            ])
                            ->defaultItems(4)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['value'] ?? '') . ' - ' . ($state['label_ar'] ?? $state['label_en'] ?? 'Metric Card')),
                    ])
                    ->collapsible(),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $isAr = app()->getLocale() === 'ar';
        $state = $this->form->getState();

        $section = PageSection::firstOrCreate(
            ['section_key' => 'projects_hero'],
            ['page' => 'projects']
        );

        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);

        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);

        if (isset($state['content_ar']) || isset($state['content_en'])) {
            $section->setTranslation('content', 'ar', $state['content_ar'] ?? '');
            $section->setTranslation('content', 'en', $state['content_en'] ?? '');
        }

        if (!empty($state['image_upload'])) {
            $section->media_url = '/storage/' . $state['image_upload'];
        } elseif (!empty($state['media_url'])) {
            $section->media_url = $state['media_url'];
        }

        $meta = $section->meta ?? [];
        $meta['tag'] = $state['tag'] ?? 'PROJECTS & ACCREDITATIONS // KSA VISION 2030';
        $meta['breadcrumb_label_ar'] = $state['breadcrumb_ar'] ?? 'المشاريع والاعتمادات';
        $meta['breadcrumb_label_en'] = $state['breadcrumb_en'] ?? 'Projects & Accreditations';
        $meta['metrics'] = $state['metrics'] ?? [];

        $section->meta = $meta;
        $section->is_active = $state['is_active'] ?? true;
        $section->sort_order = 1;
        $section->save();

        // Also keep projects_trust_metrics synchronized in database
        $trustSec = PageSection::firstOrCreate(
            ['section_key' => 'projects_trust_metrics'],
            ['page' => 'projects']
        );
        $trustMeta = $trustSec->meta ?? [];
        $trustMeta['metrics'] = $state['metrics'] ?? [];
        $trustSec->meta = $trustMeta;
        $trustSec->is_active = $state['is_active'] ?? true;
        $trustSec->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ القسم الرئيسي لصفحة المشاريع بنجاح!' : 'Projects hero section saved successfully!')
            ->success()
            ->send();
    }
}
