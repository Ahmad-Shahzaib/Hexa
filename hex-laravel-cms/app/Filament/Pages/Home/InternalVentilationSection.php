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
                    'ar' => 'أنظمة التهوية الميكانيكية وسحب الهواء فائقة الهدوء',
                    'en' => 'Ultra-Quiet Mechanical Ducted Ventilation & Air Exhaust Systems',
                ],
                'subtitle' => [
                    'ar' => 'AIR QUALITY & DUCTED VENTILATION',
                    'en' => 'AIR QUALITY & DUCTED VENTILATION',
                ],
                'content' => [
                    'ar' => 'محركات ألمانية وتصميم هيدروديناميكي يضمن التخلص من الرطوبة والروائح بأقل مستوى ضوضاء ممكن.',
                    'en' => 'Aerodynamic impellers and quiet EC motors designed to eliminate moisture and odors with zero acoustic intrusion.',
                ],
                'media_url' => '/assets/ventilation.webp',
                'sort_order' => 4,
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
            'media_url' => $section->media_url ?? '/assets/ventilation.webp',
            'models' => $meta['models'] ?? [
                ['name' => 'HEX SILENT-X 150', 'tag_ar' => 'فائقة الهدوء', 'tag_en' => 'Whisper Quiet', 'spec_ar' => '180 CFM | 22 dB | محرك ألماني', 'spec_en' => '180 CFM | 22 dB | German Motor', 'link' => '/products/silent-x-150'],
                ['name' => 'HEX PRO-DUCT 200', 'tag_ar' => 'ضغط استاتيكي عالي', 'tag_en' => 'High Static Pressure', 'spec_ar' => '420 CFM | 31 dB | قنوات ممتدة', 'spec_en' => '420 CFM | 31 dB | Extended Ducts', 'link' => '/products/pro-duct-200'],
                ['name' => 'HEX TURBO-VENT 250', 'tag_ar' => 'أداء صناعي تجاري', 'tag_en' => 'Commercial Heavy Duty', 'spec_ar' => '850 CFM | 38 dB | فئات A+', 'spec_en' => '850 CFM | 38 dB | Class A+', 'link' => '/products/turbo-vent-250'],
            ],
            'is_active' => $section->is_active,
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
                            TextInput::make('subtitle_ar')->label($isAr ? 'العنوان الفرعي (العربية)' : 'Subtitle (Arabic)')->required(),
                            TextInput::make('subtitle_en')->label($isAr ? 'العنوان الفرعي (English)' : 'Subtitle (English)')->required(),
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (العربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (English)' : 'Main Headline (English)')->required(),
                            Textarea::make('content_ar')->label($isAr ? 'الوصف التمهيدي (العربية)' : 'Description (Arabic)')->rows(2)->required(),
                            Textarea::make('content_en')->label($isAr ? 'الوصف التمهيدي (English)' : 'Description (English)')->rows(2)->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'صورة القسم الرئيسية ورفع الملف' : 'Ventilation Visual Mockup & Image Upload')
                    ->description($isAr ? 'ارفع صورة مروحة السحب المركزية أو حدد مسار الصورة' : 'Upload an inline/ceiling ventilation graphic or set the direct image path')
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
                    ]),

                Section::make($isAr ? 'الموديلات المعروضة في القسم' : 'Featured Ventilation Models')
                    ->description($isAr ? 'إدارة الموديلات الثلاثة المعروضة بجانب الصورة الرئيسية' : 'Manage the 3 highlighted equipment models displayed next to the visual')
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
            'models' => $state['models'],
            'features' => $state['features'] ?? [],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 4;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ قسم أنظمة التهوية الميكانيكية بنجاح!' : 'Mechanical Ventilation section saved successfully!')
            ->success()
            ->send();
    }
}
