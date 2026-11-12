<?php

namespace App\Filament\Pages\Projects;

use App\Models\PageSection;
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

class ProjectsLandmarksSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-building-office-2';

    protected static ?int $navigationSort = 3;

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
        return app()->getLocale() === 'ar' ? 'المشاريع والمعالم الكبرى' : 'Featured Landmarks';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة المشاريع والمعالم الكبرى (FEATURED LANDMARKS)' : 'Manage Featured Landmarks';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'projects_landmarks'],
            [
                'page' => 'projects',
                'title' => [
                    'ar' => 'معالم ومشاريع عملاقة تعتمد أنظمة HEX',
                    'en' => 'Iconic Saudi Landmarks Powered by HEX',
                ],
                'subtitle' => [
                    'ar' => 'FEATURED LANDMARKS',
                    'en' => 'FEATURED LANDMARKS',
                ],
                'content' => [
                    'ar' => 'توريد وتطبيق أنظمة HEX للتهوية الميكانيكية وتدفق المياه في كبرى المشاريع الوطنية.',
                    'en' => 'HEX ducted inline ventilation, centrifugal roof ventilators, and water pumping arrays approved for landmark national projects.',
                ],
                'sort_order' => 3,
                'is_active' => true,
            ]
        );

        $meta = $section->meta ?? [];

        $defaultLandmarks = [
            [
                'name_ar' => 'مجمعات نيوم السكنية المستقبلية',
                'name_en' => 'NEOM Future Living Residential Complexes',
                'location_ar' => 'نيوم، المملكة العربية السعودية',
                'location_en' => 'NEOM, Kingdom of Saudi Arabia',
                'badge' => 'GIGA PROJECT',
                'icon' => 'domain',
                'systems_ar' => 'أنظمة تهوية مجاري مخفية صامتة ومضخات رفع ذكية',
                'systems_en' => 'Ultra-silent inline ventilation & smart inverter water pumps',
            ],
            [
                'name_ar' => 'محطات ومرافق قطار الرياض',
                'name_en' => 'Riyadh Metro Stations & Service Hubs',
                'location_ar' => 'الرياض، المملكة العربية السعودية',
                'location_en' => 'Riyadh, Kingdom of Saudi Arabia',
                'badge' => 'INFRASTRUCTURE',
                'icon' => 'subway',
                'systems_ar' => 'مراوح طرد مركزي صناعية ثقيلة لمجاري ومرافق التفريغ',
                'systems_en' => 'Heavy-duty centrifugal roof & exhaust air evacuators',
            ],
            [
                'name_ar' => 'منتجعات وجهة البحر الأحمر الفاخرة',
                'name_en' => 'Red Sea Global Luxury Resorts & Villas',
                'location_ar' => 'وجهة البحر الأحمر، المملكة العربية السعودية',
                'location_en' => 'Red Sea Destination, KSA',
                'badge' => 'LUXURY HOSPITALITY',
                'icon' => 'hotel',
                'systems_ar' => 'محطات معالجة مياه متعددة المراحل وصفايات مقاومة للأملاح 304',
                'systems_en' => 'Central water purification arrays & marine-grade 304 drains',
            ],
            [
                'name_ar' => 'مجتمعات روشن وتطويرات الدرعية',
                'name_en' => 'ROSHN Communities & Diriyah Development',
                'location_ar' => 'الرياض، المملكة العربية السعودية',
                'location_en' => 'Riyadh, Kingdom of Saudi Arabia',
                'badge' => 'MASTER DEVELOPMENT',
                'icon' => 'location_city',
                'systems_ar' => 'حلول تهوية متوافقة مع كود البناء السعودي SBC 501',
                'systems_en' => 'SBC 501 compliant ducted ventilation and kitchen extraction',
            ],
        ];

        $this->form->fill([
            'title_ar' => $section->getTranslation('title', 'ar', false),
            'title_en' => $section->getTranslation('title', 'en', false),
            'subtitle_ar' => $section->getTranslation('subtitle', 'ar', false),
            'subtitle_en' => $section->getTranslation('subtitle', 'en', false),
            'content_ar' => $section->getTranslation('content', 'ar', false),
            'content_en' => $section->getTranslation('content', 'en', false),
            'is_active' => (bool) ($section->is_active ?? true),
            'landmarks' => $meta['landmarks'] ?? $defaultLandmarks,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                // Tabs for Bilingual Header Content
                Tabs::make('LandmarksTranslations')
                    ->tabs([
                        Tab::make($isAr ? 'المحتوى بالعربية (Arabic)' : 'Arabic Content')
                            ->icon('heroicon-m-language')
                            ->schema([
                                TextInput::make('title_ar')
                                    ->label($isAr ? 'عنوان قسم المعالم بالعربية' : 'Section Title (Arabic)')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('subtitle_ar')
                                    ->label($isAr ? 'العنوان الفرعي بالعربية' : 'Subtitle (Arabic)')
                                    ->default('FEATURED LANDMARKS')
                                    ->required(),

                                Textarea::make('content_ar')
                                    ->label($isAr ? 'الوصف التمهيدي بالعربية' : 'Description (Arabic)')
                                    ->rows(2),
                            ]),

                        Tab::make($isAr ? 'المحتوى بالإنجليزية (English)' : 'English Content')
                            ->icon('heroicon-m-globe-alt')
                            ->schema([
                                TextInput::make('title_en')
                                    ->label($isAr ? 'عنوان قسم المعالم بالإنجليزية' : 'Section Title (English)')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('subtitle_en')
                                    ->label($isAr ? 'العنوان الفرعي بالإنجليزية' : 'Subtitle (English)')
                                    ->default('FEATURED LANDMARKS')
                                    ->required(),

                                Textarea::make('content_en')
                                    ->label($isAr ? 'الوصف التمهيدي بالإنجليزية' : 'Description (English)')
                                    ->rows(2),
                            ]),
                    ])
                    ->columnSpanFull(),

                // Status Toggle
                Section::make($isAr ? 'حالة التفعيل' : 'Status')
                    ->schema([
                        Toggle::make('is_active')
                            ->label($isAr ? 'تفعيل قسم المعالم في صفحة المشاريع' : 'Activate Landmarks Section')
                            ->default(true),
                    ])
                    ->compact(),

                // Landmarks Repeater
                Section::make($isAr ? 'بطاقات المعالم والمشاريع الكبرى (Landmark Project Cards)' : 'Landmark Project Cards')
                    ->description($isAr ? 'إضافة وتعديل المشاريع الوطنية والمعالم الكبرى المعروضة في بطاقات مخصصة' : 'Manage individual landmark cards displayed on the projects page')
                    ->schema([
                        Repeater::make('landmarks')
                            ->label($isAr ? 'المشاريع والمعالم' : 'Landmarks')
                            ->schema([
                                Grid::make(2)
                                    ->schema([
                                        TextInput::make('name_ar')
                                            ->label($isAr ? 'اسم المشروع / المعلم بالعربية' : 'Project Name (Arabic)')
                                            ->placeholder('مجمعات نيوم السكنية المستقبلية')
                                            ->required(),

                                        TextInput::make('name_en')
                                            ->label($isAr ? 'اسم المشروع / المعلم بالإنجليزية' : 'Project Name (English)')
                                            ->placeholder('NEOM Future Living Residential Complexes')
                                            ->required(),
                                    ]),

                                Grid::make(2)
                                    ->schema([
                                        TextInput::make('location_ar')
                                            ->label($isAr ? 'الموقع بالعربية' : 'Location (Arabic)')
                                            ->placeholder('نيوم، المملكة العربية السعودية')
                                            ->required(),

                                        TextInput::make('location_en')
                                            ->label($isAr ? 'الموقع بالإنجليزية' : 'Location (English)')
                                            ->placeholder('NEOM, Kingdom of Saudi Arabia')
                                            ->required(),
                                    ]),

                                Grid::make(2)
                                    ->schema([
                                        TextInput::make('badge')
                                            ->label($isAr ? 'شارة التصنيف (Badge)' : 'Category Badge')
                                            ->placeholder('GIGA PROJECT')
                                            ->required(),

                                        TextInput::make('icon')
                                            ->label($isAr ? 'رمز الأيقونة (Material Symbol)' : 'Icon Name')
                                            ->placeholder('domain')
                                            ->helperText($isAr ? 'أمثلة: domain, subway, hotel, location_city, apartment' : 'Examples: domain, subway, hotel, location_city, apartment')
                                            ->required(),
                                    ]),

                                Grid::make(2)
                                    ->schema([
                                        TextInput::make('systems_ar')
                                            ->label($isAr ? 'الأنظمة المعتمدة بالعربية' : 'Applied Systems (Arabic)')
                                            ->placeholder('أنظمة تهوية مجاري مخفية صامتة ومضخات رفع ذكية')
                                            ->required(),

                                        TextInput::make('systems_en')
                                            ->label($isAr ? 'الأنظمة المعتمدة بالإنجليزية' : 'Applied Systems (English)')
                                            ->placeholder('Ultra-silent inline ventilation & smart inverter water pumps')
                                            ->required(),
                                    ]),
                            ])
                            ->defaultItems(4)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['name_ar'] ?? $state['name_en'] ?? 'Landmark Card') . ' (' . ($state['badge'] ?? '') . ')'),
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
            ['section_key' => 'projects_landmarks'],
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

        $meta = $section->meta ?? [];
        $meta['landmarks'] = $state['landmarks'] ?? [];

        $section->meta = $meta;
        $section->is_active = $state['is_active'] ?? true;
        $section->sort_order = 3;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم المعالم والمشاريع الكبرى بنجاح!' : 'Featured landmarks saved successfully!')
            ->success()
            ->send();
    }
}
