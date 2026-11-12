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

class WaterSystemsSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-beaker';

    protected static ?int $navigationSort = 4;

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
        return app()->getLocale() === 'ar' ? 'حلول أنظمة المياه' : 'Water Systems';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة قسم حلول أنظمة المياه المتكاملة' : 'Manage Hydraulic & Water Systems';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_water_systems'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'حلول وضوابط أنظمة المياه المتكاملة',
                    'en' => 'Integrated Hydraulic & Water Management Systems',
                ],
                'subtitle' => [
                    'ar' => 'HYDRAULIC ENGINEERING',
                    'en' => 'HYDRAULIC ENGINEERING',
                ],
                'content' => [
                    'ar' => 'هندسة متطورة لإدارة السوائل والصرف الصحي الداخلي بأعلى كفاءة هيدروليكية ومواد مصنعة لمقاومة التآكل الكيميائي.',
                    'en' => 'Cutting-edge engineering for fluid and drainage management with superior hydraulic efficiency and corrosion resistance.',
                ],
                'sort_order' => 3,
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
            'categories_pills' => $meta['categories_pills'] ?? [
                'معالجة وتصفية',
                'نقل وضخ',
                'تسخين فوري',
                'تصريف ستانلس ستيل',
            ],
            'products' => $meta['products'] ?? [
                [
                    'image' => '/assets/drain.webp',
                    'badge' => 'SS 304 GRADE',
                    'title_ar' => 'صفايات أرضية فاخرة ستانلس ستيل 304',
                    'title_en' => 'Stainless Steel 304 Luxury Floor Drains',
                    'desc_ar' => 'مزوّدة بصمام مغناطيسي يمنع ارتداد الروائح والحشرات تماماً، مع تدفق تصريف عالٍ يصل إلى 60 لتر/دقيقة.',
                    'desc_en' => 'Equipped with magnetic anti-odor valve and high-flow drainage up to 60 L/min.',
                    'tags' => 'مقاومة كيميائية, سهولة التنظيف',
                    'link' => '/products/floor-drain-304',
                ],
                [
                    'image' => '/assets/filter.webp',
                    'badge' => '5-STAGE NANO',
                    'title_ar' => 'فلاتر تنقية ومعالجة مركزية متعددة المراحل',
                    'title_en' => 'Central Multi-Stage Water Filtration Systems',
                    'desc_ar' => 'تنقية ميكرونية شاملة من الشوائب والكلور والمعادن الثقيلة، تحمي تمديدات المبنى وأجهزته من الترسبات.',
                    'desc_en' => 'Comprehensive micron filtration removing sediments, chlorine, and heavy metals.',
                    'tags' => 'مقياس ضغط رقمي, صيانة سريعة',
                    'link' => '/products/multi-stage-filtration',
                ],
                [
                    'image' => '/assets/pump.webp',
                    'badge' => 'INVERTER VFD',
                    'title_ar' => 'مضخات رفع وضغط ذكية فائقة الهدوء',
                    'title_en' => 'Smart Ultra-Quiet Variable Booster Pumps',
                    'desc_ar' => 'محرك بتردد متغير (VFD) يضبط ضغط الماء تلقائياً حسب الاستهلاك، بتوفير في الكهرباء يصل إلى 50%.',
                    'desc_en' => 'Dynamic VFD inverter matches motor speed to real demand, cutting energy by 50%.',
                    'tags' => 'تحكم مستمر, حماية التشغيل الجاف',
                    'link' => '/products/smart-lifting-pumps',
                ],
                [
                    'image' => '/assets/heater.webp',
                    'badge' => 'INSTANT 85°C',
                    'title_ar' => 'سخانات مياه ذكية وفورية عالية الكفاءة',
                    'title_en' => 'Smart Instant Electric Water Heaters',
                    'desc_ar' => 'تسخين فوري بالطلب يقلل الهدر الحراري بنسبة 60% مع شاشة لمس للتحكم الدقيق بدرجة الحرارة.',
                    'desc_en' => 'Instant demand heating cutting energy waste by 60% with digital touch temperature presets.',
                    'tags' => 'حماية مزدوجة IP25, توفير 60% كهرباء',
                    'link' => '/products/instant-water-heaters',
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
                Section::make($isAr ? 'العناوين الرئيسية للقسم' : 'Section Headlines & Intro')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('subtitle_ar')->label($isAr ? 'العنوان الصغير / الشارة (العربية)' : 'Tagline / Badge (Arabic)')->default('HYDRAULIC ENGINEERING')->required(),
                            TextInput::make('subtitle_en')->label($isAr ? 'العنوان الصغير / الشارة (English)' : 'Tagline / Badge (English)')->default('HYDRAULIC ENGINEERING')->required(),
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (العربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (English)' : 'Main Headline (English)')->required(),
                            Textarea::make('content_ar')->label($isAr ? 'الوصف التمهيدي (العربية)' : 'Lead Description (Arabic)')->rows(2)->required(),
                            Textarea::make('content_en')->label($isAr ? 'الوصف التمهيدي (English)' : 'Lead Description (English)')->rows(2)->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'بطاقات منتجات المياه الأربعة ورفع الصور' : '4 Water Product Cards & Image Uploads')
                    ->description($isAr ? 'تخصيص صور المنتجات، الموديلات، الأوصاف، والروابط الخاصة بأنظمة المياه' : 'Configure individual product images, technical badges, descriptions, and page links')
                    ->schema([
                        Repeater::make('products')
                            ->label($isAr ? 'منتجات أنظمة المياه' : 'Water Product Cards')
                            ->schema([
                                Grid::make(3)->schema([
                                    FileUpload::make('image_upload')
                                        ->label($isAr ? 'رفع صورة للمنتج' : 'Upload Product Image')
                                        ->image()
                                        ->directory('sections')
                                        ->disk('public')
                                        ->visibility('public')
                                        ->helperText($isAr ? 'يدعم PNG أو WebP بجودة عالية' : 'Supports high-res PNG or WebP'),
                                    TextInput::make('image')
                                        ->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')
                                        ->default('/assets/drain.webp'),
                                    TextInput::make('badge')
                                        ->label($isAr ? 'الشارة التقنية (مثل: SS 304 GRADE)' : 'Technical Badge (e.g. SS 304 GRADE)'),
                                ]),
                                Grid::make(2)->schema([
                                    TextInput::make('title_ar')->label($isAr ? 'اسم المنتج (العربية)' : 'Product Title (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'اسم المنتج (English)' : 'Product Title (English)')->required(),
                                    Textarea::make('desc_ar')->label($isAr ? 'الوصف والمواصفات (العربية)' : 'Description (Arabic)')->rows(2)->required(),
                                    Textarea::make('desc_en')->label($isAr ? 'الوصف والمواصفات (English)' : 'Description (English)')->rows(2)->required(),
                                    TextInput::make('tags')->label($isAr ? 'الوسوم الفنية (مفصولة بفاصلة)' : 'Technical Tags (Comma separated)'),
                                    TextInput::make('link')->label($isAr ? 'رابط صفحة المنتج' : 'Product Page URL')->default('/products'),
                                ]),
                            ])
                            ->defaultItems(4)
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

        // Process images for products
        $products = [];
        foreach ($state['products'] as $prod) {
            $imgPath = !empty($prod['image_upload']) ? '/storage/' . $prod['image_upload'] : ($prod['image'] ?? '/assets/drain.webp');
            $products[] = [
                'image' => $imgPath,
                'badge' => $prod['badge'] ?? '',
                'title_ar' => $prod['title_ar'],
                'title_en' => $prod['title_en'],
                'desc_ar' => $prod['desc_ar'],
                'desc_en' => $prod['desc_en'],
                'tags' => $prod['tags'] ?? '',
                'link' => $prod['link'] ?? '/products',
            ];
        }

        $section = PageSection::firstOrNew(['section_key' => 'home_water_systems']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        $section->meta = [
            'categories_pills' => $state['categories_pills'] ?? [
                'معالجة وتصفية',
                'نقل وضخ',
                'تسخين فوري',
                'تصريف ستانلس ستيل',
            ],
            'products' => $products,
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 3;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم حلول أنظمة المياه بنجاح!' : 'Water Systems section saved successfully!')
            ->success()
            ->send();
    }
}
