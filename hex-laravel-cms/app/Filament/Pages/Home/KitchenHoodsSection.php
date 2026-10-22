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

class KitchenHoodsSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-fire';

    protected static ?int $navigationSort = 6;

    protected static string $view = 'filament.pages.home-section';

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'شفاطات المطابخ والستائر' : 'Kitchen Hoods & Curtains';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة شفاطات المطابخ والستائر الهوائية' : 'Manage Kitchen Hoods & Air Curtains';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_kitchen_hoods'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'شفاطات المطابخ والستائر الهوائية التجارية والمنزلية',
                    'en' => 'Commercial & Residential Kitchen Hoods & Air Curtains',
                ],
                'subtitle' => [
                    'ar' => 'KITCHEN VENTILATION & AIR BARRIERS',
                    'en' => 'KITCHEN VENTILATION & AIR BARRIERS',
                ],
                'content' => [
                    'ar' => 'تصميمات إيطالية وسعة شفط توربينية عالية تسحب أصعب الزيوت والأبخرة وتحافظ على نقاء الهواء داخل المطبخ.',
                    'en' => 'Italian aesthetics with turbo centrifugal suction capturing heavy grease and vapors effortlessly.',
                ],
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
            'hoods' => $meta['hoods'] ?? [
                [
                    'image' => '/assets/hood-tshape.webp',
                    'badge' => 'TURBO 1,200 CFM',
                    'title_ar' => 'شفاط T-Shape الاحترافي من الستانلس ستيل',
                    'title_en' => 'Commercial Grade Stainless T-Shape Kitchen Hood',
                    'desc_ar' => 'محرك توربيني قوي مزوّد بفلاتر بافل متعددة الطبقات قابلة للغسيل مع لوحة تحكم تعمل باللمس.',
                    'desc_en' => 'High-power centrifugal motor with multi-layer washable baffle filters and touch controls.',
                    'link' => '/products/hood-t-shape',
                ],
                [
                    'image' => '/assets/hood-pyramid.webp',
                    'badge' => 'PYRAMID SLIM 90CM',
                    'title_ar' => 'شفاط هرمي كلاسيكي للمطابخ المفتوحة',
                    'title_en' => 'Classic Slimline Pyramid Wall Kitchen Hood',
                    'desc_ar' => 'تصميم هرمي فاخر بسحب مركزي فائق الكفاءة وإضاءة LED مدمجة تضيء كامل مساحة الطهي.',
                    'desc_en' => 'Angled pyramid canopy with high aerodynamic flow and integrated low-heat LED lighting.',
                    'link' => '/products/hood-pyramid-slim',
                ],
                [
                    'image' => '/assets/air-curtain.webp',
                    'badge' => 'DUAL SPEED AIR BARRIER',
                    'title_ar' => 'ستائر هوائية عازلة للأبواب والمطابخ والمطاعم',
                    'title_en' => 'Commercial Dual-Speed Environmental Air Curtains',
                    'desc_ar' => 'حاجز هوائي غير مرئي يمنع دخول الغبار والحشرات ويحافظ على برودة التكييف داخل المبنى.',
                    'desc_en' => 'Invisible high-velocity air barrier blocking dust, insects, and humidity.',
                    'link' => '/products/air-curtains-pro',
                ],
            ],
            'is_active' => $section->is_active,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'العناوين ونصوص القسم' : 'Headlines & Lead Narrative')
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

                Section::make($isAr ? 'موديلات الشفاطات والستائر الهوائية مع رفع الصور' : 'Hood Models, Air Curtains & Image Uploads')
                    ->description($isAr ? 'تخصيص صور الموديلات، الشارات، الأوصاف، والروابط' : 'Configure equipment models, individual images, suction ratings, and links')
                    ->schema([
                        Repeater::make('hoods')
                            ->label($isAr ? 'قائمة الشفاطات والستائر' : 'Kitchen Hoods List')
                            ->schema([
                                Grid::make(3)->schema([
                                    FileUpload::make('image_upload')
                                        ->label($isAr ? 'رفع صورة جديدة' : 'Upload Image File')
                                        ->image()
                                        ->directory('sections')
                                        ->disk('public')
                                        ->visibility('public')
                                        ->helperText($isAr ? 'يدعم WebP أو PNG' : 'Supports WebP or PNG'),
                                    TextInput::make('image')->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')->default('/assets/hood-tshape.webp'),
                                    TextInput::make('badge')->label($isAr ? 'الشارة التقنية (مثل: TURBO 1,200 CFM)' : 'Technical Badge (e.g. TURBO 1,200 CFM)'),
                                ]),
                                Grid::make(2)->schema([
                                    TextInput::make('title_ar')->label($isAr ? 'اسم الموديل (العربية)' : 'Model Name (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'اسم الموديل (English)' : 'Model Name (English)')->required(),
                                    Textarea::make('desc_ar')->label($isAr ? 'الوصف الفني (العربية)' : 'Description (Arabic)')->rows(2)->required(),
                                    Textarea::make('desc_en')->label($isAr ? 'الوصف الفني (English)' : 'Description (English)')->rows(2)->required(),
                                    TextInput::make('link')->label($isAr ? 'رابط المنتج' : 'Product Page URL')->default('/products'),
                                ]),
                            ])
                            ->defaultItems(3)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? '') . ' / ' . ($state['title_en'] ?? '')),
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

        $hoods = [];
        foreach ($state['hoods'] as $item) {
            $imgPath = !empty($item['image_upload']) ? '/storage/' . $item['image_upload'] : ($item['image'] ?? '/assets/hood-tshape.webp');
            $hoods[] = [
                'image' => $imgPath,
                'badge' => $item['badge'] ?? '',
                'title_ar' => $item['title_ar'],
                'title_en' => $item['title_en'],
                'desc_ar' => $item['desc_ar'],
                'desc_en' => $item['desc_en'],
                'link' => $item['link'] ?? '/products',
            ];
        }

        $section = PageSection::firstOrNew(['section_key' => 'home_kitchen_hoods']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        $section->meta = [
            'hoods' => $hoods,
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 5;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم شفاطات المطابخ والستائر بنجاح!' : 'Kitchen Hoods section saved successfully!')
            ->success()
            ->send();
    }
}
