<?php

namespace App\Filament\Pages\Home;

use App\Models\PageSection;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Pages\Page;

class InternalVentilationSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-arrow-path';

    protected static ?int $navigationSort = 5;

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
        return app()->getLocale() === 'ar' ? 'أنظمة التهوية الميكانيكية' : 'Mechanical Ventilation';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة قسم أنظمة التهوية الميكانيكية' : 'Manage Mechanical Ventilation Systems';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_internal_ventilation'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'أنظمة التهوية الداخلية المتطورة',
                    'en' => 'Advanced Indoor Mechanical Ventilation Systems',
                ],
                'subtitle' => [
                    'ar' => 'ACCREDITED SYSTEMS // ACOUSTIC ENGINEERING',
                    'en' => 'ACCREDITED SYSTEMS // ACOUSTIC ENGINEERING',
                ],
                'content' => [
                    'ar' => 'تؤمن أنظمة التهوية وتجديد الهواء حماية معززة لصحة وراحة الإنسان داخل المباني التي تحتاج بطبيعتها إلى هواء نقي ومتجدد وفق كود البناء السعودي SBC 501.',
                    'en' => 'HEX inline ducted ventilation systems deliver ultra-quiet acoustic insulation and continuous fresh air changes compliant with SBC 501 building code.',
                ],
                'media_url' => '/assets/ventilation.webp',
                'sort_order' => 5,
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
            'secondary_paragraph_ar' => $meta['secondary_paragraph']['ar'] ?? 'ندرك مدى أهمية أن تكون هذه الأنظمة تعمل بأقصى كفاءة لتأمين أداء اقتصادي فعال مع الحفاظ على أقل مستوى صوتي ممكن.',
            'secondary_paragraph_en' => $meta['secondary_paragraph']['en'] ?? 'We realize how vital it is for these systems to operate at peak efficiency to secure cost-effective operation while maintaining the lowest possible sound levels.',
            'media_url' => $section->media_url ?? '/assets/ventilation.webp',

            // Red Circled Spec Cards
            'spec_cards' => $meta['spec_cards'] ?? [
                [
                    'value_ar' => 'EC MOTOR',
                    'value_en' => 'EC MOTOR',
                    'desc_ar' => 'محركات تيار مستمر موفرة للطاقة وسرعات متغيرة',
                    'desc_en' => 'Continuous variable speed',
                    'icon' => 'speed',
                ],
                [
                    'value_ar' => '18-22 dB',
                    'value_en' => '18-22 dB',
                    'desc_ar' => 'أهدأ من الهمس مع عزل هيدروديناميكي متطور',
                    'desc_en' => 'Super quiet operation',
                    'icon' => 'volume_down',
                ],
            ],

            // Red Circled Tag Pills
            'tag_pills' => $meta['tag_pills'] ?? [
                ['label_ar' => 'مستوى صوت فائق الهدوء', 'label_en' => 'LOW SOUND LEVEL'],
                ['label_ar' => 'ضغط استاتيكي مرتفع', 'label_en' => 'HIGH STATIC PRESSURE'],
                ['label_ar' => 'محرك EC موفر للطاقة', 'label_en' => 'ENERGY EFFICIENT MOTOR'],
                ['label_ar' => 'سهولة التركيب والصيانة', 'label_en' => 'EASY MAINTENANCE'],
            ],

            // HUD Graphic Stats
            'visual_stats' => $meta['visual_stats'] ?? [
                ['value' => '99.2%', 'label_ar' => 'تدفق هواء مستمر', 'label_en' => 'Continuous Airflow', 'color' => 'secondary'],
                ['value' => '38W', 'label_ar' => 'معدل استهلاك', 'label_en' => 'Power Rating', 'color' => 'on-surface'],
                ['value' => '0.02 mm/s', 'label_ar' => 'عزل اهتزاز', 'label_en' => 'Vibration Level', 'color' => 'primary'],
            ],

            // Models
            'models' => $meta['models'] ?? [
                ['name' => 'HEX SILENT-X 150', 'tag_ar' => 'فائقة الهدوء', 'tag_en' => 'Whisper Quiet', 'spec_ar' => '180 CFM | 22 dB | محرك ألماني', 'spec_en' => '180 CFM | 22 dB | German Motor', 'link' => '/products/silent-x-150'],
                ['name' => 'HEX PRO-DUCT 200', 'tag_ar' => 'ضغط استاتيكي عالي', 'tag_en' => 'High Static Pressure', 'spec_ar' => '420 CFM | 31 dB | قنوات ممتدة', 'spec_en' => '420 CFM | 31 dB | Extended Ducts', 'link' => '/products/pro-duct-200'],
                ['name' => 'HEX TURBO-VENT 250', 'tag_ar' => 'أداء صناعي تجاري', 'tag_en' => 'Commercial Heavy Duty', 'spec_ar' => '850 CFM | 38 dB | فئات A+', 'spec_en' => '850 CFM | 38 dB | Class A+', 'link' => '/products/turbo-vent-250'],
            ],
            'is_active' => $section->is_active ?? true,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'العناوين ونصوص القسم' : 'Headlines & Lead Description')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('subtitle_ar')->label($isAr ? 'الشارة العلوية (العربية)' : 'Header Badge / Subtitle (Arabic)')->required(),
                            TextInput::make('subtitle_en')->label($isAr ? 'الشارة العلوية (English)' : 'Header Badge / Subtitle (English)')->required(),
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (العربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (English)' : 'Main Headline (English)')->required(),
                            Textarea::make('content_ar')->label($isAr ? 'الفقرة الرئيسية (العربية)' : 'Primary Paragraph (Arabic)')->rows(2)->required(),
                            Textarea::make('content_en')->label($isAr ? 'الفقرة الرئيسية (English)' : 'Primary Paragraph (English)')->rows(2)->required(),
                            Textarea::make('secondary_paragraph_ar')->label($isAr ? 'الفقرة الثانية التوضيحية (العربية)' : 'Secondary Paragraph (Arabic)')->rows(2)->required(),
                            Textarea::make('secondary_paragraph_en')->label($isAr ? 'الفقرة الثانية التوضيحية (English)' : 'Secondary Paragraph (English)')->rows(2)->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'بطاقات المواصفات الفنية البارزة (Spec Metric Cards)' : 'Spec Metric Cards (EC Motor & Sound dB)')
                    ->description($isAr ? 'البطاقتان المميزتان بجانب النص (EC MOTOR و 18-22 dB)' : 'The two prominent feature cards displayed next to the text')
                    ->schema([
                        Repeater::make('spec_cards')
                            ->label($isAr ? 'بطاقات المواصفات' : 'Metric Cards List')
                            ->schema([
                                Grid::make(5)->schema([
                                    TextInput::make('value_en')->label($isAr ? 'القيمة / الرمز (English)' : 'Title / Value (English)')->required(),
                                    TextInput::make('value_ar')->label($isAr ? 'القيمة / الرمز (العربية)' : 'Title / Value (Arabic)')->required(),
                                    TextInput::make('desc_en')->label($isAr ? 'الوصف (English)' : 'Subtitle (English)')->required(),
                                    TextInput::make('desc_ar')->label($isAr ? 'الوصف (العربية)' : 'Subtitle (Arabic)')->required(),
                                    TextInput::make('icon')->label($isAr ? 'اسم الأيقونة (Material Symbol)' : 'Icon (Material Symbol)')->default('speed')->required(),
                                ]),
                            ])
                            ->defaultItems(2)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['value_en'] ?? '') . ' - ' . ($state['desc_en'] ?? '')),
                    ]),

                Section::make($isAr ? 'شارات المميزات التقنية (Feature Tag Pills)' : 'Feature Tag Pills')
                    ->description($isAr ? 'الشارات الدائرية الرمادية أسفل بطاقات المواصفات (مثل: LOW SOUND LEVEL, HIGH STATIC PRESSURE)' : 'Pill badges displayed underneath the metric cards')
                    ->schema([
                        Repeater::make('tag_pills')
                            ->label($isAr ? 'قائمة الشارات' : 'Tag Pills List')
                            ->schema([
                                Grid::make(2)->schema([
                                    TextInput::make('label_en')->label($isAr ? 'النص بالإنجليزية' : 'Pill Label (English)')->required(),
                                    TextInput::make('label_ar')->label($isAr ? 'النص بالعربية' : 'Pill Label (Arabic)')->required(),
                                ]),
                            ])
                            ->defaultItems(4)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => $state['label_en'] ?? 'Pill'),
                    ]),

                Section::make($isAr ? 'صورة النظام ومؤشرات الأداء (3D Visual & Performance Stats)' : '3D System Visual & HUD Metrics')
                    ->description($isAr ? 'الصورة التوضيحية الثلاثية الأبعاد وإحصائيات الأداء الثلاثة أسفلها' : 'Cutaway 3D diagram and the 3 performance metric blocks below it')
                    ->schema([
                        FileUpload::make('image_upload')
                            ->label($isAr ? 'رفع صورة جديدة للمروحة/النظام' : 'Upload Ventilation Image')
                            ->image()
                            ->directory('sections')
                            ->disk('public')
                            ->visibility('public')
                            ->helperText($isAr ? 'يدعم صور عالية الجودة بصيغة WebP أو PNG' : 'High quality WebP or PNG image'),
                        TextInput::make('media_url')
                            ->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')
                            ->default('/assets/ventilation.webp'),

                        Repeater::make('visual_stats')
                            ->label($isAr ? 'المؤشرات الثلاثة أسفل الصورة' : '3 Performance Indicators Under Visual')
                            ->schema([
                                Grid::make(3)->schema([
                                    TextInput::make('value')->label($isAr ? 'القيمة (مثال: 99.2%)' : 'Metric Value (e.g. 99.2%)')->required(),
                                    TextInput::make('label_en')->label($isAr ? 'التسمية (English)' : 'Metric Label (English)')->required(),
                                    TextInput::make('label_ar')->label($isAr ? 'التسمية (العربية)' : 'Metric Label (Arabic)')->required(),
                                ]),
                            ])
                            ->defaultItems(3)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['label_en'] ?? '') . ': ' . ($state['value'] ?? '')),
                    ]),

                Section::make($isAr ? 'الموديلات المميزة المعتمدة (Featured Models List)' : 'Featured Ventilation Models')
                    ->description($isAr ? 'إدارة الموديلات الثلاثة البارزة المعروضة في قسم أنظمة التهوية' : 'Manage equipment models showcased for this ventilation category')
                    ->schema([
                        Repeater::make('models')
                            ->label($isAr ? 'قائمة الموديلات' : 'Models List')
                            ->schema([
                                Grid::make(3)->schema([
                                    TextInput::make('name')->label($isAr ? 'اسم الموديل' : 'Model Name')->required(),
                                    TextInput::make('tag_ar')->label($isAr ? 'الشارة (العربية)' : 'Badge (Arabic)')->required(),
                                    TextInput::make('tag_en')->label($isAr ? 'الشارة (English)' : 'Badge (English)')->required(),
                                    TextInput::make('spec_ar')->label($isAr ? 'المواصفات المختصرة (العربية)' : 'Short Spec (Arabic)')->required(),
                                    TextInput::make('spec_en')->label($isAr ? 'المواصفات المختصرة (English)' : 'Short Spec (English)')->required(),
                                    TextInput::make('link')->label($isAr ? 'رابط المنتج' : 'Product Link')->default('/products')->required(),
                                ]),
                            ])
                            ->defaultItems(3)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => $state['name'] ?? 'Model'),
                    ]),

                Toggle::make('is_active')
                    ->label($isAr ? 'القسم مفعّل ونشط على الموقع' : 'Section is Live & Active')
                    ->default(true),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $state = $this->form->getState();
        $isAr = app()->getLocale() === 'ar';

        $section = PageSection::firstOrNew(['section_key' => 'home_internal_ventilation']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        if (!empty($state['image_upload'])) {
            $section->media_url = '/storage/' . $state['image_upload'];
        } else {
            $section->media_url = $state['media_url'];
        }

        $section->meta = [
            'secondary_paragraph' => [
                'ar' => $state['secondary_paragraph_ar'] ?? '',
                'en' => $state['secondary_paragraph_en'] ?? '',
            ],
            'spec_cards' => $state['spec_cards'] ?? [],
            'tag_pills' => $state['tag_pills'] ?? [],
            'visual_stats' => $state['visual_stats'] ?? [],
            'models' => $state['models'] ?? [],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 5;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم أنظمة التهوية الميكانيكية بنجاح!' : 'Mechanical Ventilation section saved successfully!')
            ->success()
            ->send();
    }
}
