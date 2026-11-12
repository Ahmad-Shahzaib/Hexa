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
                    'ar' => 'شفاطات المطابخ الاحترافية (HEX HOOD)',
                    'en' => 'Professional Kitchen Extractor Canopies (HEX HOOD)',
                ],
                'subtitle' => [
                    'ar' => 'HEX HOOD SERIES // COMMERCIAL & LUXURY RESIDENTIAL',
                    'en' => 'HEX HOOD SERIES // COMMERCIAL & LUXURY RESIDENTIAL',
                ],
                'content' => [
                    'ar' => 'قوة سحب عالية بتصميم عصري وألواح ستانلس ستيل 304 مقاومة للدهون والشحوم وحساسات إيماء ذكية تضمن نقاء هواء المطبخ بالكامل.',
                    'en' => 'High-velocity extraction canopies built with surgical 304 stainless steel baffles, motion-gesture sensors, and multi-speed centrifugal blowers.',
                ],
                'media_url' => '/assets/hood-premium.webp',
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
            'category_tag_ar' => $meta['category_tag']['ar'] ?? 'اعتماد تجاري وسكني فاخر',
            'category_tag_en' => $meta['category_tag']['en'] ?? 'Commercial & residential grade',

            'hoods' => $meta['hoods'] ?? [
                [
                    'image' => '/assets/hood-compact.webp',
                    'image_badge_ar' => 'تصميم مدمج مخفي',
                    'image_badge_en' => 'COMPACT BUILT-IN',
                    'series_tag_ar' => 'سلسلة سلم لاين',
                    'series_tag_en' => 'SLIM LINE',
                    'model_code' => 'KH6020S',
                    'title_ar' => 'سلسلة شفاطات HEX النحيفة باللمس',
                    'title_en' => 'HEX HOOD Slim Touch Line Series',
                    'desc_ar' => 'تصميم مدمج داخل الخزائن مع تدفق هواء فائق الهدوء وفلتر ألومنيوم متعدد الطبقات وسرعتين للسحب.',
                    'desc_en' => 'Flush cabinet integration with whisper-quiet airflow, multi-layer aluminum mesh filter, and dual extraction speeds.',
                    'spec1_label_en' => 'Air extraction:',
                    'spec1_value_en' => '650 CFM',
                    'spec1_label_ar' => 'قوة السحب:',
                    'spec1_value_ar' => '650 CFM',
                    'spec2_label_en' => 'Sound level:',
                    'spec2_value_en' => '< 42 dB',
                    'spec2_label_ar' => 'مستوى الصوت:',
                    'spec2_value_ar' => '< 42 ديسيبل',
                    'spec3_label_en' => 'Control type:',
                    'spec3_value_en' => 'Digital Touch / Remote',
                    'spec3_label_ar' => 'نوع التحكم:',
                    'spec3_value_ar' => 'لمس رقمي / تحكم عن بُعد',
                    'link' => '/products/hex-hood-kitchen-canopies',
                ],
                [
                    'image' => '/assets/hood-tshape.webp',
                    'image_badge_ar' => 'تصميم جزيرة T-SHAPE',
                    'image_badge_en' => 'T-SHAPE DESIGN',
                    'series_tag_ar' => 'جزيرة / جداري',
                    'series_tag_en' => 'ISLAND / WALL',
                    'model_code' => 'KH9074T',
                    'title_ar' => 'شفاط الجزيرة COMBO بهيكل ستيل كامل',
                    'title_en' => 'Island COMBO Full Steel Design',
                    'desc_ar' => 'ستانلس ستيل مصقول مع فلاتر بافل معدنية قابلة للغسيل في غسالة الصحون وإضاءة LED ثنائية عالية الكثافة.',
                    'desc_en' => 'Brushed titanium stainless steel with heavy-duty dishwasher-safe baffle filters and high-intensity dual LED lighting.',
                    'spec1_label_en' => 'Air extraction:',
                    'spec1_value_en' => '1,000 CFM',
                    'spec1_label_ar' => 'قوة السحب:',
                    'spec1_value_ar' => '1,000 CFM',
                    'spec2_label_en' => 'Filter material:',
                    'spec2_value_en' => 'Commercial Stainless Steel Baffle',
                    'spec2_label_ar' => 'نوع الفلتر:',
                    'spec2_value_ar' => 'فلاتر بافل ستانلس ستيل تجارية',
                    'spec3_label_en' => 'Lighting:',
                    'spec3_value_en' => 'Dual LED Matrix Bar',
                    'spec3_label_ar' => 'الإضاءة:',
                    'spec3_value_ar' => 'شريط إضاءة LED مصفوفي مزدوج',
                    'link' => '/products/hex-hood-kitchen-canopies',
                ],
                [
                    'image' => '/assets/hood-premium.webp',
                    'image_badge_ar' => 'ستانلس ستيل SUS 304',
                    'image_badge_en' => 'STAINLESS STEEL 304',
                    'series_tag_ar' => 'الموديل الرائد الفاخر',
                    'series_tag_en' => 'FLAGSHIP MODEL',
                    'model_code' => 'KH9035L',
                    'title_ar' => 'الموديل الرائد فائق الأداء KH9035L',
                    'title_en' => 'High-Performance KH9035L Model',
                    'desc_ar' => 'واجهة زجاجية سوداء فاخرة مع محرك توربيني مزدوج بتقنية استشعار حركة اليد بالأشعة تحت الحمراء دون لمس.',
                    'desc_en' => 'Black tempered glass touch fascia with dual-turbine high-pressure blower and intelligent infrared gesture recognition.',
                    'spec1_label_en' => 'Air extraction:',
                    'spec1_value_en' => '1,200 CFM',
                    'spec1_label_ar' => 'قوة السحب:',
                    'spec1_value_ar' => '1,200 CFM',
                    'spec2_label_en' => 'Sound level:',
                    'spec2_value_en' => '< 48 dB',
                    'spec2_label_ar' => 'مستوى الصوت:',
                    'spec2_value_ar' => '< 48 ديسيبل',
                    'spec3_label_en' => 'Control interface:',
                    'spec3_value_en' => 'Touchless Wave Gestures',
                    'spec3_label_ar' => 'واجهة التحكم:',
                    'spec3_value_ar' => 'استشعار إيماءات اليد الذكية',
                    'link' => '/products/hex-hood-kitchen-canopies',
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
                Section::make($isAr ? 'العناوين ونصوص القسم' : 'Headlines & Lead Narrative')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('subtitle_ar')->label($isAr ? 'العنوان الفرعي / الشارة العلوية (العربية)' : 'Header Badge / Subtitle (Arabic)')->required(),
                            TextInput::make('subtitle_en')->label($isAr ? 'العنوان الفرعي / الشارة العلوية (English)' : 'Header Badge / Subtitle (English)')->required(),
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (العربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (English)' : 'Main Headline (English)')->required(),
                            Textarea::make('content_ar')->label($isAr ? 'الوصف التمهيدي (العربية)' : 'Description (Arabic)')->rows(2)->required(),
                            Textarea::make('content_en')->label($isAr ? 'الوصف التمهيدي (English)' : 'Description (English)')->rows(2)->required(),
                            TextInput::make('category_tag_ar')->label($isAr ? 'شارة التصنيف العلوية (العربية)' : 'Top Right Category Tag (Arabic)')->required(),
                            TextInput::make('category_tag_en')->label($isAr ? 'شارة التصنيف العلوية (English)' : 'Top Right Category Tag (English)')->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'بطاقات الشفاطات الثلاثة (Hood Model Cards)' : '3 Hood Model Cards')
                    ->description($isAr ? 'إدارة تفاصيل، صور، شارات ومواصفات موديلات الشفاطات الثلاثة المعروضة' : 'Manage images, badges, series tags, and technical specs for all 3 cards')
                    ->schema([
                        Repeater::make('hoods')
                            ->label($isAr ? 'قائمة الشفاطات' : 'Kitchen Hoods List')
                            ->schema([
                                Grid::make(3)->schema([
                                    FileUpload::make('image_upload')
                                        ->label($isAr ? 'رفع صورة الموديل' : 'Upload Image File')
                                        ->image()
                                        ->directory('sections')
                                        ->disk('public')
                                        ->visibility('public')
                                        ->helperText($isAr ? 'يدعم WebP أو PNG' : 'Supports WebP or PNG'),
                                    TextInput::make('image')->label($isAr ? 'أو مسار الصورة المباشر' : 'Or Direct Image Path')->default('/assets/hood-compact.webp')->required(),
                                    TextInput::make('model_code')->label($isAr ? 'رمز الموديل (مثل: KH6020S)' : 'Model Code (e.g. KH6020S)')->required(),
                                ]),

                                Grid::make(2)->schema([
                                    TextInput::make('image_badge_en')->label($isAr ? 'شارة الصورة (English)' : 'Image Badge (English)')->placeholder('COMPACT BUILT-IN')->required(),
                                    TextInput::make('image_badge_ar')->label($isAr ? 'شارة الصورة (العربية)' : 'Image Badge (Arabic)')->placeholder('تصميم مدمج مخفي')->required(),
                                    TextInput::make('series_tag_en')->label($isAr ? 'شارة السلسلة (English)' : 'Series Tag (English)')->placeholder('SLIM LINE')->required(),
                                    TextInput::make('series_tag_ar')->label($isAr ? 'شارة السلسلة (العربية)' : 'Series Tag (Arabic)')->placeholder('سلسلة سلم لاين')->required(),
                                ]),

                                Grid::make(2)->schema([
                                    TextInput::make('title_en')->label($isAr ? 'اسم الشفاط (English)' : 'Hood Title (English)')->required(),
                                    TextInput::make('title_ar')->label($isAr ? 'اسم الشفاط (العربية)' : 'Hood Title (Arabic)')->required(),
                                    Textarea::make('desc_en')->label($isAr ? 'الوصف الفني (English)' : 'Technical Description (English)')->rows(2)->required(),
                                    Textarea::make('desc_ar')->label($isAr ? 'الوصف الفني (العربية)' : 'Technical Description (Arabic)')->rows(2)->required(),
                                ]),

                                Section::make($isAr ? 'المواصفات الفنية الثلاثة للبطاقة' : '3 Card Technical Specifications')
                                    ->schema([
                                        Grid::make(4)->schema([
                                            TextInput::make('spec1_label_en')->label($isAr ? 'المعيار 1 (English)' : 'Spec 1 Label (EN)')->default('Air extraction:')->required(),
                                            TextInput::make('spec1_value_en')->label($isAr ? 'القيمة 1 (English)' : 'Spec 1 Value (EN)')->default('650 CFM')->required(),
                                            TextInput::make('spec1_label_ar')->label($isAr ? 'المعيار 1 (العربية)' : 'Spec 1 Label (AR)')->default('قوة السحب:')->required(),
                                            TextInput::make('spec1_value_ar')->label($isAr ? 'القيمة 1 (العربية)' : 'Spec 1 Value (AR)')->default('650 CFM')->required(),
                                        ]),
                                        Grid::make(4)->schema([
                                            TextInput::make('spec2_label_en')->label($isAr ? 'المعيار 2 (English)' : 'Spec 2 Label (EN)')->default('Sound level:')->required(),
                                            TextInput::make('spec2_value_en')->label($isAr ? 'القيمة 2 (English)' : 'Spec 2 Value (EN)')->default('< 42 dB')->required(),
                                            TextInput::make('spec2_label_ar')->label($isAr ? 'المعيار 2 (العربية)' : 'Spec 2 Label (AR)')->default('مستوى الصوت:')->required(),
                                            TextInput::make('spec2_value_ar')->label($isAr ? 'القيمة 2 (العربية)' : 'Spec 2 Value (AR)')->default('< 42 ديسيبل')->required(),
                                        ]),
                                        Grid::make(4)->schema([
                                            TextInput::make('spec3_label_en')->label($isAr ? 'المعيار 3 (English)' : 'Spec 3 Label (EN)')->default('Control type:')->required(),
                                            TextInput::make('spec3_value_en')->label($isAr ? 'القيمة 3 (English)' : 'Spec 3 Value (EN)')->default('Digital Touch / Remote')->required(),
                                            TextInput::make('spec3_label_ar')->label($isAr ? 'المعيار 3 (العربية)' : 'Spec 3 Label (AR)')->default('نوع التحكم:')->required(),
                                            TextInput::make('spec3_value_ar')->label($isAr ? 'القيمة 3 (العربية)' : 'Spec 3 Value (AR)')->default('لمس رقمي / تحكم عن بُعد')->required(),
                                        ]),
                                    ])->collapsible(),

                                TextInput::make('link')->label($isAr ? 'رابط صفحة المنتج' : 'Product Page URL')->default('/products/hex-hood-kitchen-canopies')->required(),
                            ])
                            ->defaultItems(3)
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['title_en'] ?? $state['title_ar'] ?? 'Hood Model')),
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
            $imgPath = !empty($item['image_upload']) ? '/storage/' . $item['image_upload'] : ($item['image'] ?? '/assets/hood-compact.webp');
            $hoods[] = [
                'image' => $imgPath,
                'model_code' => $item['model_code'] ?? '',
                'image_badge_en' => $item['image_badge_en'] ?? '',
                'image_badge_ar' => $item['image_badge_ar'] ?? '',
                'series_tag_en' => $item['series_tag_en'] ?? '',
                'series_tag_ar' => $item['series_tag_ar'] ?? '',
                'title_en' => $item['title_en'] ?? '',
                'title_ar' => $item['title_ar'] ?? '',
                'desc_en' => $item['desc_en'] ?? '',
                'desc_ar' => $item['desc_ar'] ?? '',
                'spec1_label_en' => $item['spec1_label_en'] ?? '',
                'spec1_value_en' => $item['spec1_value_en'] ?? '',
                'spec1_label_ar' => $item['spec1_label_ar'] ?? '',
                'spec1_value_ar' => $item['spec1_value_ar'] ?? '',
                'spec2_label_en' => $item['spec2_label_en'] ?? '',
                'spec2_value_en' => $item['spec2_value_en'] ?? '',
                'spec2_label_ar' => $item['spec2_label_ar'] ?? '',
                'spec2_value_ar' => $item['spec2_value_ar'] ?? '',
                'spec3_label_en' => $item['spec3_label_en'] ?? '',
                'spec3_value_en' => $item['spec3_value_en'] ?? '',
                'spec3_label_ar' => $item['spec3_label_ar'] ?? '',
                'spec3_value_ar' => $item['spec3_value_ar'] ?? '',
                'link' => $item['link'] ?? '/products/hex-hood-kitchen-canopies',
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
            'category_tag' => [
                'ar' => $state['category_tag_ar'] ?? 'اعتماد تجاري وسكني فاخر',
                'en' => $state['category_tag_en'] ?? 'Commercial & residential grade',
            ],
            'hoods' => $hoods,
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 6;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم شفاطات المطابخ والستائر بنجاح!' : 'Kitchen Hoods section saved successfully!')
            ->success()
            ->send();
    }
}
