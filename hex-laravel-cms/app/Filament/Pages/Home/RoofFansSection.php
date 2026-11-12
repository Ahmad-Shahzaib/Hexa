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

class RoofFansSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-building-office-2';

    protected static ?int $navigationSort = 7;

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
        return app()->getLocale() === 'ar' ? 'مراوح الأسطح والمواصفات' : 'Roof Fans & Specs';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة مراوح الأسطح وجدول المواصفات الفنية' : 'Manage Roof Fans & Technical Specifications';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_roof_fans'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'مراوح الأسطح الصناعية والتجارية (ROOF FANS)',
                    'en' => 'Commercial & Industrial Centrifugal Roof Cowls',
                ],
                'subtitle' => [
                    'ar' => 'HEAVY DUTY CENTRIFUGAL COWLS // GCC WEATHER PROOF',
                    'en' => 'HEAVY DUTY CENTRIFUGAL COWLS // GCC WEATHER PROOF',
                ],
                'content' => [
                    'ar' => 'مصممة لتحمل المناخ الصحراوي القاسي ودرجات الحرارة العالية والعواصف الرملية، لتعمل بكفاءة مستمرة في المباني والمطاعم والمستودعات.',
                    'en' => 'Aerodynamically engineered vertical and horizontal discharge roof ventilators crafted to withstand extreme GCC desert ambient heat, humidity, and dust.',
                ],
                'media_url' => '/assets/fan-raptor.webp',
                'sort_order' => 7,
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

            'badge1_ar' => $meta['badge1']['ar'] ?? 'أداء شاق',
            'badge1_en' => $meta['badge1']['en'] ?? 'HEAVY DUTY',
            'badge2_ar' => $meta['badge2']['ar'] ?? 'تهوية صناعية',
            'badge2_en' => $meta['badge2']['en'] ?? 'INDUSTRIAL VENTILATION',

            'fans' => $meta['fans'] ?? [
                [
                    'image' => '/assets/fan-tornado.webp',
                    'model_code' => 'HEX TORNADO-1200',
                    'tag1_en' => 'VERTICAL DISCHARGE',
                    'tag1_ar' => 'تفريغ رأسي',
                    'tag2_en' => 'HEAVY INDUSTRIAL',
                    'tag2_ar' => 'صناعي ثقيل',
                    'title_en' => 'HEX TORNADO-1200',
                    'title_ar' => 'HEX TORNADO-1200',
                    'desc_en' => 'High-velocity vertical discharge rooftop exhaust fan engineered to eject smoke, grease and high-heat air safely away from roofs.',
                    'desc_ar' => 'مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.',
                    'capacity_label_en' => 'Capacity:',
                    'capacity_value_en' => '2,800 CFM',
                    'capacity_label_ar' => 'سعة:',
                    'capacity_value_ar' => '2,800 CFM',
                    'pressure_label_en' => 'Pressure:',
                    'pressure_value_en' => '450 Pa',
                    'pressure_label_ar' => 'ضغط:',
                    'pressure_value_ar' => '450 Pa',
                    'button_text_en' => 'View Specs',
                    'button_text_ar' => 'المواصفات',
                    'link' => '/products/hex-tornado-1300',
                ],
                [
                    'image' => '/assets/fan-raptor.webp',
                    'model_code' => 'HEX RAPTOR 1300',
                    'tag1_en' => 'CENTRIFUGAL ROOF COWL',
                    'tag1_ar' => 'طاردة مركزية',
                    'tag2_en' => 'COMMERCIAL RATED',
                    'tag2_ar' => 'اعتماد تجاري',
                    'title_en' => 'HEX RAPTOR 1300',
                    'title_ar' => 'HEX RAPTOR 1300',
                    'desc_en' => 'Aerodynamic spun aluminum centrifugal roof cowl fan for commercial kitchens, restaurants and facilities with high static loads.',
                    'desc_ar' => 'مروحة سحب طاردة مركزية للأماكن التجارية والمطابخ ذات الأحمال العالية. غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للتآكل.',
                    'capacity_label_en' => 'Capacity:',
                    'capacity_value_en' => '1,850 CFM',
                    'capacity_label_ar' => 'سعة:',
                    'capacity_value_ar' => '1,850 CFM',
                    'pressure_label_en' => 'Pressure:',
                    'pressure_value_en' => '380 Pa',
                    'pressure_label_ar' => 'ضغط:',
                    'pressure_value_ar' => '380 Pa',
                    'button_text_en' => 'View Specs',
                    'button_text_ar' => 'المواصفات',
                    'link' => '/products/hex-raptor-1300',
                ],
            ],

            'specs_table' => $meta['specs_table'] ?? [
                [
                    'model' => 'HEX TORNADO-1200',
                    'motor_power' => 'EC / 1.1 kW',
                    'airflow' => '2,800 / 4,750',
                    'pressure' => '450 Pa',
                    'noise' => '58 dB',
                    'warranty_en' => '5 Years Immediate',
                    'warranty_ar' => '5 سنوات فوري',
                ],
                [
                    'model' => 'HEX RAPTOR 1300',
                    'motor_power' => 'AC Induction / 750W',
                    'airflow' => '1,850 / 3,140',
                    'pressure' => '380 Pa',
                    'noise' => '52 dB',
                    'warranty_en' => '5 Years Immediate',
                    'warranty_ar' => '5 سنوات فوري',
                ],
                [
                    'model' => 'HEX RAPTOR 900',
                    'motor_power' => 'EC / 450W',
                    'airflow' => '920 / 1,560',
                    'pressure' => '310 Pa',
                    'noise' => '46 dB',
                    'warranty_en' => '5 Years Immediate',
                    'warranty_ar' => '5 سنوات فوري',
                ],
            ],

            'is_active' => $section->is_active ?? true,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'العناوين والشارات العلوية للقسم' : 'Headlines & Top Badges')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('badge1_ar')->label($isAr ? 'الشارة 1 (العربية)' : 'Badge 1 (Arabic)')->default('أداء شاق')->required(),
                            TextInput::make('badge1_en')->label($isAr ? 'الشارة 1 (English)' : 'Badge 1 (English)')->default('HEAVY DUTY')->required(),
                            TextInput::make('badge2_ar')->label($isAr ? 'الشارة 2 (العربية)' : 'Badge 2 (Arabic)')->default('تهوية صناعية')->required(),
                            TextInput::make('badge2_en')->label($isAr ? 'الشارة 2 (English)' : 'Badge 2 (English)')->default('INDUSTRIAL VENTILATION')->required(),
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (العربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (English)' : 'Main Headline (English)')->required(),
                            Textarea::make('content_ar')->label($isAr ? 'الوصف التمهيدي (العربية)' : 'Description (Arabic)')->rows(2)->required(),
                            Textarea::make('content_en')->label($isAr ? 'الوصف التمهيدي (English)' : 'Description (English)')->rows(2)->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'بطاقات موديلات مراوح الأسطح المعروضة' : 'Roof Fan Model Cards')
                    ->description($isAr ? 'إدارة تفاصيل، صور، شارات ومواصفات موديلات مراوح الأسطح المعروضة' : 'Configure rooftop fan model cards, badges, specs, and direct product links')
                    ->schema([
                        Repeater::make('fans')
                            ->label($isAr ? 'قائمة الموديلات المعروضة' : 'Fan Model Cards List')
                            ->schema([
                                Grid::make(3)->schema([
                                    FileUpload::make('image_upload')
                                        ->label($isAr ? 'رفع صورة للموديل' : 'Upload Fan Image')
                                        ->image()
                                        ->directory('sections')
                                        ->disk('public')
                                        ->visibility('public')
                                        ->helperText($isAr ? 'يدعم WebP أو PNG' : 'Supports WebP or PNG format'),
                                    TextInput::make('image')->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')->default('/assets/fan-tornado.webp')->required(),
                                    TextInput::make('model_code')->label($isAr ? 'رمز / اسم الموديل' : 'Model Code / Title')->required(),
                                ]),

                                Grid::make(2)->schema([
                                    TextInput::make('tag1_en')->label($isAr ? 'الوسم 1 الرمادي (English)' : 'Tag 1 Gray Badge (English)')->placeholder('VERTICAL DISCHARGE')->required(),
                                    TextInput::make('tag1_ar')->label($isAr ? 'الوسم 1 الرمادي (العربية)' : 'Tag 1 Gray Badge (Arabic)')->placeholder('تفريغ رأسي')->required(),
                                    TextInput::make('tag2_en')->label($isAr ? 'الوسم 2 المميز (English)' : 'Tag 2 Accent Badge (English)')->placeholder('HEAVY INDUSTRIAL')->required(),
                                    TextInput::make('tag2_ar')->label($isAr ? 'الوسم 2 المميز (العربية)' : 'Tag 2 Accent Badge (Arabic)')->placeholder('صناعي ثقيل')->required(),
                                ]),

                                Grid::make(2)->schema([
                                    TextInput::make('title_en')->label($isAr ? 'اسم الموديل (English)' : 'Model Name (English)')->required(),
                                    TextInput::make('title_ar')->label($isAr ? 'اسم الموديل (العربية)' : 'Model Name (Arabic)')->required(),
                                    Textarea::make('desc_en')->label($isAr ? 'الوصف الفني (English)' : 'Technical Description (English)')->rows(2)->required(),
                                    Textarea::make('desc_ar')->label($isAr ? 'الوصف الفني (العربية)' : 'Technical Description (Arabic)')->rows(2)->required(),
                                ]),

                                Section::make($isAr ? 'مواصفات الأداء للبطاقة' : 'Card Performance Specs')
                                    ->schema([
                                        Grid::make(4)->schema([
                                            TextInput::make('capacity_label_en')->label($isAr ? 'تسمية السعة (English)' : 'Capacity Label (EN)')->default('Capacity:')->required(),
                                            TextInput::make('capacity_value_en')->label($isAr ? 'قيمة السعة (English)' : 'Capacity Value (EN)')->default('2,800 CFM')->required(),
                                            TextInput::make('capacity_label_ar')->label($isAr ? 'تسمية السعة (العربية)' : 'Capacity Label (AR)')->default('سعة:')->required(),
                                            TextInput::make('capacity_value_ar')->label($isAr ? 'قيمة السعة (العربية)' : 'Capacity Value (AR)')->default('2,800 CFM')->required(),
                                        ]),
                                        Grid::make(4)->schema([
                                            TextInput::make('pressure_label_en')->label($isAr ? 'تسمية الضغط (English)' : 'Pressure Label (EN)')->default('Pressure:')->required(),
                                            TextInput::make('pressure_value_en')->label($isAr ? 'قيمة الضغط (English)' : 'Pressure Value (EN)')->default('450 Pa')->required(),
                                            TextInput::make('pressure_label_ar')->label($isAr ? 'تسمية الضغط (العربية)' : 'Pressure Label (AR)')->default('ضغط:')->required(),
                                            TextInput::make('pressure_value_ar')->label($isAr ? 'قيمة الضغط (العربية)' : 'Pressure Value (AR)')->default('450 Pa')->required(),
                                        ]),
                                    ])->collapsible(),

                                Grid::make(3)->schema([
                                    TextInput::make('button_text_en')->label($isAr ? 'نص الزر (English)' : 'Button Label (EN)')->default('View Specs')->required(),
                                    TextInput::make('button_text_ar')->label($isAr ? 'نص الزر (العربية)' : 'Button Label (AR)')->default('المواصفات')->required(),
                                    TextInput::make('link')->label($isAr ? 'رابط صفحة المنتج' : 'Product Page URL')->default('/products/hex-tornado-1300')->required(),
                                ]),
                            ])
                            ->defaultItems(2)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['model_code'] ?? $state['title_en'] ?? $state['title_ar'] ?? 'Fan Model Card')),
                    ]),

                Section::make($isAr ? 'جدول المقارنة والمواصفات الفنية' : 'Technical Specifications Comparison Table')
                    ->description($isAr ? 'جدول مقارنة الأداء الفني لكافة موديلات مراوح الأسطح' : 'Comparison matrix showing Model, Motor Power, Airflow, Static Pressure, Sound Level, and Warranty')
                    ->schema([
                        Repeater::make('specs_table')
                            ->label($isAr ? 'صفوف الجدول الفني' : 'Table Spec Rows')
                            ->schema([
                                Grid::make(3)->schema([
                                    TextInput::make('model')->label($isAr ? 'الموديل' : 'Model Code')->required(),
                                    TextInput::make('motor_power')->label($isAr ? 'نوع المحرك / القدرة' : 'Motor Type / Power')->required(),
                                    TextInput::make('airflow')->label($isAr ? 'تدفق الهواء (CFM / m³/h)' : 'Airflow (CFM / m³/h)')->required(),
                                ]),
                                Grid::make(4)->schema([
                                    TextInput::make('pressure')->label($isAr ? 'الضغط الاستاتيكي (Pa)' : 'Static Pressure (Pa)')->required(),
                                    TextInput::make('noise')->label($isAr ? 'مستوى الصوت (dB(A))' : 'Sound Level (dB(A))')->required(),
                                    TextInput::make('warranty_en')->label($isAr ? 'الضمان (English)' : 'Warranty (EN)')->default('5 Years Immediate')->required(),
                                    TextInput::make('warranty_ar')->label($isAr ? 'الضمان (العربية)' : 'Warranty (AR)')->default('5 سنوات فوري')->required(),
                                ]),
                            ])
                            ->defaultItems(3)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['model'] ?? 'Spec Row')),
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

        $fans = [];
        foreach ($state['fans'] as $item) {
            $imgPath = !empty($item['image_upload']) ? '/storage/' . $item['image_upload'] : ($item['image'] ?? '/assets/fan-tornado.webp');
            $fans[] = [
                'image' => $imgPath,
                'model_code' => $item['model_code'] ?? '',
                'tag1_en' => $item['tag1_en'] ?? '',
                'tag1_ar' => $item['tag1_ar'] ?? '',
                'tag2_en' => $item['tag2_en'] ?? '',
                'tag2_ar' => $item['tag2_ar'] ?? '',
                'title_en' => $item['title_en'] ?? '',
                'title_ar' => $item['title_ar'] ?? '',
                'desc_en' => $item['desc_en'] ?? '',
                'desc_ar' => $item['desc_ar'] ?? '',
                'capacity_label_en' => $item['capacity_label_en'] ?? '',
                'capacity_value_en' => $item['capacity_value_en'] ?? '',
                'capacity_label_ar' => $item['capacity_label_ar'] ?? '',
                'capacity_value_ar' => $item['capacity_value_ar'] ?? '',
                'pressure_label_en' => $item['pressure_label_en'] ?? '',
                'pressure_value_en' => $item['pressure_value_en'] ?? '',
                'pressure_label_ar' => $item['pressure_label_ar'] ?? '',
                'pressure_value_ar' => $item['pressure_value_ar'] ?? '',
                'button_text_en' => $item['button_text_en'] ?? 'View Specs',
                'button_text_ar' => $item['button_text_ar'] ?? 'المواصفات',
                'link' => $item['link'] ?? '/products/hex-tornado-1300',
            ];
        }

        $specsTable = [];
        foreach ($state['specs_table'] as $row) {
            $specsTable[] = [
                'model' => $row['model'] ?? '',
                'motor_power' => $row['motor_power'] ?? '',
                'airflow' => $row['airflow'] ?? '',
                'pressure' => $row['pressure'] ?? '',
                'noise' => $row['noise'] ?? '',
                'warranty_en' => $row['warranty_en'] ?? '5 Years Immediate',
                'warranty_ar' => $row['warranty_ar'] ?? '5 سنوات فوري',
            ];
        }

        $section = PageSection::firstOrNew(['section_key' => 'home_roof_fans']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar'] ?? 'HEAVY DUTY CENTRIFUGAL COWLS // GCC WEATHER PROOF');
        $section->setTranslation('subtitle', 'en', $state['subtitle_en'] ?? 'HEAVY DUTY CENTRIFUGAL COWLS // GCC WEATHER PROOF');
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        $section->meta = [
            'badge1' => [
                'ar' => $state['badge1_ar'] ?? 'أداء شاق',
                'en' => $state['badge1_en'] ?? 'HEAVY DUTY',
            ],
            'badge2' => [
                'ar' => $state['badge2_ar'] ?? 'تهوية صناعية',
                'en' => $state['badge2_en'] ?? 'INDUSTRIAL VENTILATION',
            ],
            'fans' => $fans,
            'specs_table' => $specsTable,
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 7;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم مراوح الأسطح والمواصفات بنجاح!' : 'Roof fans & technical specs saved successfully!')
            ->success()
            ->send();
    }
}
