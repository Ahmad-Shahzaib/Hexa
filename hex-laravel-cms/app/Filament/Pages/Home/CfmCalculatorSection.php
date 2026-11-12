<?php

namespace App\Filament\Pages\Home;

use App\Models\PageSection;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Pages\Page;

class CfmCalculatorSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-calculator';

    protected static ?int $navigationSort = 8;

    protected static string $view = 'filament.pages.home-section';

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['edit_home_sections', 'manage_calculator_config']);
    }

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'حاسبة تدفق الهواء' : 'CFM Airflow Calculator';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة حاسبة تدفق الهواء ومحاكي كود البناء' : 'Manage CFM Airflow Calculator & Sizing Engine';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_cfm_calculator_teaser'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'حساب ومحاكاة تدفق الهواء CFM لمشروعك فورياً',
                    'en' => 'Instant Airflow CFM Simulation for Your Project',
                ],
                'subtitle' => [
                    'ar' => 'INTERACTIVE ENGINEERING SIMULATOR',
                    'en' => 'INTERACTIVE ENGINEERING SIMULATOR',
                ],
                'content' => [
                    'ar' => 'احسب حجم المساحة (م³)، واختر نوع المنشأة للحصول على سعة السحب المطلوبة والموديل المطابق فورياً وفق كود البناء السعودي SBC 501.',
                    'en' => 'Calculate net room volume and air changes per hour (ACH) to determine exact CFM and matched HEX equipment.',
                ],
                'media_url' => '/assets/calculator-preview.webp',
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
            'preset_length' => $meta['default_presets']['length'] ?? 4.0,
            'preset_width' => $meta['default_presets']['width'] ?? 3.5,
            'preset_height' => $meta['default_presets']['height'] ?? 3.0,
            'preset_ach' => $meta['default_presets']['ach'] ?? 18,
            'cta_label_ar' => $meta['cta']['label_ar'] ?? 'فتح الحاسبة الهندسية الكاملة',
            'cta_label_en' => $meta['cta']['label_en'] ?? 'Launch Full Engineering Calculator',
            'cta_url' => $meta['cta']['url'] ?? '/cfm-calculator',
            'is_active' => $section->is_active,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'العناوين ونصوص المحاكي' : 'Calculator Headlines & Description')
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

                Section::make($isAr ? 'القيم الافتراضية الأولية للحاسبة' : 'Default Sizing Room Presets')
                    ->description($isAr ? 'تحديد الأبعاد ومعدل تدوير الهواء ACH الافتراضي عند فتح الموقع' : 'Configure starting dimensions and default Air Changes per Hour (ACH)')
                    ->schema([
                        Grid::make(4)->schema([
                            TextInput::make('preset_length')->label($isAr ? 'الطول الافتراضي (م)' : 'Default Length (m)')->numeric()->default(4.0)->required(),
                            TextInput::make('preset_width')->label($isAr ? 'العرض الافتراضي (م)' : 'Default Width (m)')->numeric()->default(3.5)->required(),
                            TextInput::make('preset_height')->label($isAr ? 'الارتفاع الافتراضي (م)' : 'Default Height (m)')->numeric()->default(3.0)->required(),
                            TextInput::make('preset_ach')->label($isAr ? 'تغيير الهواء بالساعة (ACH)' : 'Default ACH (Air Changes/hr)')->numeric()->default(18)->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'زر الانتقال للحاسبة الكاملة' : 'Full Calculator Launch Button')
                    ->schema([
                        Grid::make(3)->schema([
                            TextInput::make('cta_label_ar')->label($isAr ? 'نص الزر (العربية)' : 'Button Label (Arabic)')->required(),
                            TextInput::make('cta_label_en')->label($isAr ? 'نص الزر (English)' : 'Button Label (English)')->required(),
                            TextInput::make('cta_url')->label($isAr ? 'الرابط URL' : 'Target URL')->default('/cfm-calculator')->required(),
                        ]),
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

        $section = PageSection::firstOrNew(['section_key' => 'home_cfm_calculator_teaser']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);
        $section->setTranslation('content', 'ar', $state['content_ar']);
        $section->setTranslation('content', 'en', $state['content_en']);

        $section->meta = [
            'default_presets' => [
                'length' => (float) $state['preset_length'],
                'width' => (float) $state['preset_width'],
                'height' => (float) $state['preset_height'],
                'ach' => (int) $state['preset_ach'],
            ],
            'cta' => [
                'label_ar' => $state['cta_label_ar'],
                'label_en' => $state['cta_label_en'],
                'url' => $state['cta_url'],
            ],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 7;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ إعدادات حاسبة تدفق الهواء بنجاح!' : 'CFM Calculator settings saved successfully!')
            ->success()
            ->send();
    }
}
