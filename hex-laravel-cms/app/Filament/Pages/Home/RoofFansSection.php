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
                    'ar' => 'مراوح الأسطح الصناعية ومحطات التهوية المركزية',
                    'en' => 'Industrial Centrifugal Rooftop Exhaust Fans',
                ],
                'subtitle' => [
                    'ar' => 'HEAVY-DUTY ROOFTOP VENTILATION',
                    'en' => 'HEAVY-DUTY ROOFTOP VENTILATION',
                ],
                'content' => [
                    'ar' => 'مصممة للعمل الشاق في أقسى الظروف المناخية في المملكة بحرارة تشغيل تصل إلى 80 درجة مئوية مع هيكل مانع لتسرب الأمطار.',
                    'en' => 'Engineered for continuous heavy duty in harsh Gulf desert environments resisting up to 80°C ambient heat.',
                ],
                'sort_order' => 6,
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
            'fans' => $meta['fans'] ?? [
                [
                    'image' => '/assets/fan-raptor.webp',
                    'badge' => 'HEX RAPTOR 900',
                    'title_ar' => 'مروحة طرد مركزي عامودية للأسطح الصناعية',
                    'title_en' => 'HEX RAPTOR 900 Vertical Discharge Roof Fan',
                    'desc_ar' => 'هيكل ألومنيوم مقاوم للأملاح والرمال مع ريش طرد ديناميكية تدفع الهواء للأعلى بعيداً عن أسطح المبنى.',
                    'desc_en' => 'Corrosion-proof marine aluminum housing with high-velocity vertical discharge cowl.',
                    'link' => '/products/roof-raptor-900',
                ],
                [
                    'image' => '/assets/fan-cyclone.webp',
                    'badge' => 'HEX CYCLONE 1200',
                    'title_ar' => 'محطة تهوية متكاملة للمستودعات والمجمعات التجارية',
                    'title_en' => 'HEX CYCLONE 1200 Commercial Exhaust Station',
                    'desc_ar' => 'محرك ثلاثي الطور 380V مع عازل صوتي مزدوج يضمن تبديل هواء فائق السرعة لكامل المنشأة.',
                    'desc_en' => 'High-CFM 380V three-phase commercial rooftop station with weather-sealed dampening.',
                    'link' => '/products/roof-cyclone-1200',
                ],
            ],
            'specs_table' => $meta['specs_table'] ?? [
                ['model' => 'HEX-RF-300', 'cfm' => '1,450 CFM', 'pressure' => '280 Pa', 'noise' => '42 dB', 'power' => '180 W', 'warranty' => '5 Years'],
                ['model' => 'HEX-RF-500', 'cfm' => '2,800 CFM', 'pressure' => '390 Pa', 'noise' => '48 dB', 'power' => '350 W', 'warranty' => '5 Years'],
                ['model' => 'HEX-RF-800', 'cfm' => '4,900 CFM', 'pressure' => '510 Pa', 'noise' => '54 dB', 'power' => '750 W', 'warranty' => '5 Years'],
                ['model' => 'HEX-RF-1200', 'cfm' => '7,500 CFM', 'pressure' => '680 Pa', 'noise' => '59 dB', 'power' => '1,500 W', 'warranty' => '5 Years'],
            ],
            'is_active' => $section->is_active,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'العناوين ونصوص القسم' : 'Headlines & Description')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('subtitle_ar')->label($isAr ? 'العنوان الفرعي (العربية)' : 'Subtitle (Arabic)')->required(),
                            TextInput::make('subtitle_en')->label($isAr ? 'العنوان الفرعي (English)' : 'Subtitle (English)')->required(),
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (العربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (English)' : 'Main Headline (English)')->required(),
                            Textarea::make('content_ar')->label($isAr ? 'الوصف التمهيدي (العربية)' : 'Description (Arabic)')->rows(2)->required(),
                            Textarea::make('content_en')->label($isAr ? 'الوصف التمهيدي (English)' : 'Description (English)')->rows(2)->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'موديلات مراوح الأسطح مع رفع الصور' : 'Rooftop Fan Models & Image Uploads')
                    ->description($isAr ? 'تخصيص الموديلات الصناعية، رفع الصور، وتحديد الشارات والمواصفات' : 'Configure heavy duty rooftop fans, images, CFM badges, and links')
                    ->schema([
                        Repeater::make('fans')
                            ->label($isAr ? 'الموديلات المعروضة' : 'Fan Models List')
                            ->schema([
                                Grid::make(3)->schema([
                                    FileUpload::make('image_upload')
                                        ->label($isAr ? 'رفع صورة للموديل' : 'Upload Fan Image')
                                        ->image()
                                        ->directory('sections')
                                        ->disk('public')
                                        ->visibility('public')
                                        ->helperText($isAr ? 'يدعم WebP أو PNG' : 'Supports WebP or PNG format'),
                                    TextInput::make('image')->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')->default('/assets/fan-raptor.webp'),
                                    TextInput::make('badge')->label($isAr ? 'الشارة (مثل: HEX RAPTOR 900)' : 'Badge (e.g. HEX RAPTOR 900)'),
                                ]),
                                Grid::make(2)->schema([
                                    TextInput::make('title_ar')->label($isAr ? 'اسم الموديل (العربية)' : 'Model Name (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'اسم الموديل (English)' : 'Model Name (English)')->required(),
                                    Textarea::make('desc_ar')->label($isAr ? 'الوصف الفني (العربية)' : 'Technical Description (Arabic)')->rows(2)->required(),
                                    Textarea::make('desc_en')->label($isAr ? 'الوصف الفني (English)' : 'Technical Description (English)')->rows(2)->required(),
                                    TextInput::make('link')->label($isAr ? 'رابط المنتج' : 'Product Page URL')->default('/products'),
                                ]),
                            ])
                            ->defaultItems(2)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? '') . ' / ' . ($state['title_en'] ?? '')),
                    ]),

                Section::make($isAr ? 'جدول المقارنة والمواصفات الفنية' : 'Technical Specifications Comparison Table')
                    ->description($isAr ? 'جدول مقارنة الأداء الفني لكافة موديلات مراوح الأسطح' : 'Comparison matrix showing CFM capacity, Pa pressure, dB noise, and motor wattage')
                    ->schema([
                        Repeater::make('specs_table')
                            ->label($isAr ? 'صفوف الجدول الفني' : 'Table Spec Rows')
                            ->schema([
                                Grid::make(6)->schema([
                                    TextInput::make('model')->label($isAr ? 'الموديل' : 'Model Code')->required(),
                                    TextInput::make('cfm')->label($isAr ? 'سعة السحب CFM' : 'Airflow CFM')->required(),
                                    TextInput::make('pressure')->label($isAr ? 'الضغط Pa' : 'Static Pressure Pa')->required(),
                                    TextInput::make('noise')->label($isAr ? 'الضوضاء dB' : 'Noise Level dB')->required(),
                                    TextInput::make('power')->label($isAr ? 'القدرة W' : 'Motor Power W')->required(),
                                    TextInput::make('warranty')->label($isAr ? 'الضمان' : 'Warranty')->required(),
                                ]),
                            ])
                            ->defaultItems(4)
                            ->collapsible(),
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
            $imgPath = !empty($item['image_upload']) ? '/storage/' . $item['image_upload'] : ($item['image'] ?? '/assets/fan-raptor.webp');
            $fans[] = [
                'image' => $imgPath,
                'badge' => $item['badge'] ?? '',
                'title_ar' => $item['title_ar'],
                'title_en' => $item['title_en'],
                'desc_ar' => $item['desc_ar'],
                'desc_en' => $item['desc_en'],
                'link' => $item['link'] ?? '/products',
            ];
        }

        $section = PageSection::firstOrNew(['section_key' => 'home_roof_fans']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        $section->meta = [
            'fans' => $fans,
            'specs_table' => $state['specs_table'],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 6;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم مراوح الأسطح والمواصفات بنجاح!' : 'Roof fans & technical specs saved successfully!')
            ->success()
            ->send();
    }
}
