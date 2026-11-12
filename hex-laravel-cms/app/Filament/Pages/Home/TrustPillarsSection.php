<?php

namespace App\Filament\Pages\Home;

use App\Models\PageSection;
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

class TrustPillarsSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-shield-check';

    protected static ?int $navigationSort = 3;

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
        return app()->getLocale() === 'ar' ? 'ركائز التفوق والاعتمادات' : 'Trust & Accreditations';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة ركائز التفوق الهندسي والاعتمادات' : 'Manage Trust & Engineering Accreditations';
    }

    public function mount(): void
    {
        $section = PageSection::firstOrCreate(
            ['section_key' => 'home_engineering_pillars'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'نؤمن بأن جودة الاختيار تعتمد على عمق التجربة',
                    'en' => 'We Believe the Quality of Choice Depends on the Depth of Experience',
                ],
                'subtitle' => [
                    'ar' => 'أكثر من 1,500 مشروع نوعي في مختلف مدن المملكة، من الرياض وجدة والدمام إلى نيوم.',
                    'en' => 'Over 1,500 flagship projects across KSA, from Riyadh, Jeddah, and Dammam to NEOM.',
                ],
                'content' => [
                    'ar' => 'معايير هندسية صارمة تُطبق في كل وحدة ومكون لتجاوز التوقعات في المشاريع السعودية الكبرى.',
                    'en' => 'Strict MEP engineering standards applied across every unit to exceed performance benchmarks.',
                ],
                'sort_order' => 2,
                'is_active' => true,
            ]
        );

        $meta = $section->meta ?? [];

        $this->form->fill([
            'title_ar' => $section->getTranslation('title', 'ar', false),
            'title_en' => $section->getTranslation('title', 'en', false),
            'subtitle_ar' => $section->getTranslation('subtitle', 'ar', false),
            'subtitle_en' => $section->getTranslation('subtitle', 'en', false),
            'units_badge_ar' => $meta['units_badge_ar'] ?? '50,000+ وحدة مثبتة سنوياً',
            'units_badge_en' => $meta['units_badge_en'] ?? '50,000+ Units Installed Annually',

            'badges' => $meta['badges'] ?? [
                ['icon' => 'approval', 'title_ar' => 'اعتماد استشاري', 'title_en' => 'Consultant Approved', 'desc_ar' => 'معتمد لدى كبرى المكاتب الاستشارية والهندسية السعودية.', 'desc_en' => 'Approved by top engineering consulting firms across KSA.'],
                ['icon' => 'verified_user', 'title_ar' => 'مطابقة SASO', 'title_en' => 'SASO Certified', 'desc_ar' => 'مطابق لكافة اللوائح الفنية لهيئة المواصفات السعودية.', 'desc_en' => 'Compliant with all SASO technical regulations.'],
                ['icon' => 'inventory_2', 'title_ar' => 'توريد مباشر', 'title_en' => 'Direct Showroom Supply', 'desc_ar' => 'مستودعات مركزية في الرياض وجدة والدمام لتوريد فوري.', 'desc_en' => 'Central hubs in Riyadh, Jeddah, and Dammam for immediate delivery.'],
                ['icon' => 'military_tech', 'title_ar' => 'ستانلس ستيل 304', 'title_en' => 'Stainless Steel 304', 'desc_ar' => 'سبيكة مقاومة للأملاح والصدأ تدوم لعقود.', 'desc_en' => 'Corrosion-resistant medical grade SUS 304 alloy.'],
            ],

            'components_strip' => $meta['components_strip'] ?? [
                ['icon' => 'filter_alt', 'title_ar' => 'فلاتر مياه ذكية', 'title_en' => 'Smart Water Filters', 'sub_ar' => 'تنقية ميكرونية 5 مراحل', 'sub_en' => '5-Stage Micro Filtration'],
                ['icon' => 'mode_fan', 'title_ar' => 'مراوح سحب سقفية', 'title_en' => 'Ceiling Exhaust Fans', 'sub_ar' => 'محركات صامتة EC', 'sub_en' => 'Whisper EC Silent Motors'],
                ['icon' => 'volume_off', 'title_ar' => 'مواسير عزل صوتي', 'title_en' => 'Acoustic Insulation Pipes', 'sub_ar' => 'ثلاثية الطبقات وكاتمة للصوت', 'sub_en' => 'Triple-Layer Soundproof'],
                ['icon' => 'grid_view', 'title_ar' => 'صفايات أرضية فاخرة', 'title_en' => 'Luxury Floor Drains', 'sub_ar' => 'صمام مغناطيسي مانع للروائح', 'sub_en' => 'Magnetic Odor Barrier'],
            ],
            'is_active' => $section->is_active,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'العنوان والتعريف بالخبرة' : 'Headline & Experience Track Record')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('title_ar')->label($isAr ? 'العنوان الرئيسي (بالعربية)' : 'Main Headline (Arabic)')->required(),
                            TextInput::make('title_en')->label($isAr ? 'العنوان الرئيسي (بالإنجليزية)' : 'Main Headline (English)')->required(),
                            Textarea::make('subtitle_ar')->label($isAr ? 'الوصف الفرعي (بالعربية)' : 'Subtitle (Arabic)')->rows(2)->required(),
                            Textarea::make('subtitle_en')->label($isAr ? 'الوصف الفرعي (بالإنجليزية)' : 'Subtitle (English)')->rows(2)->required(),
                            TextInput::make('units_badge_ar')->label($isAr ? 'شارة عدد الوحدات (بالعربية)' : 'Units Badge (Arabic)')->default('50,000+ وحدة مثبتة سنوياً'),
                            TextInput::make('units_badge_en')->label($isAr ? 'شارة عدد الوحدات (بالإنجليزية)' : 'Units Badge (English)')->default('50,000+ Units Installed Annually'),
                        ]),
                    ]),

                Section::make($isAr ? 'بطاقات الاعتماد الأربعة' : '4 Core Trust Badges')
                    ->description($isAr ? 'تخصيص البطاقات الأربعة التي توضح اعتمادات ومزايا HEX' : 'Configure the 4 core accreditation badges showcasing engineering superiority')
                    ->schema([
                        Repeater::make('badges')
                            ->label($isAr ? 'بطاقات الاعتماد' : 'Trust Badges List')
                            ->schema([
                                Grid::make(5)->schema([
                                    TextInput::make('icon')->label($isAr ? 'رمز الأيقونة' : 'Icon Key')->default('approval')->required(),
                                    TextInput::make('title_ar')->label($isAr ? 'العنوان (العربية)' : 'Title (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'العنوان (English)' : 'Title (English)')->required(),
                                    TextInput::make('desc_ar')->label($isAr ? 'الوصف (العربية)' : 'Description (Arabic)')->required(),
                                    TextInput::make('desc_en')->label($isAr ? 'الوصف (English)' : 'Description (English)')->required(),
                                ]),
                            ])
                            ->defaultItems(4)
                            ->collapsible(),
                    ]),

                Section::make($isAr ? 'شريط المكونات السريعة' : '4 Quick Component Strip')
                    ->description($isAr ? 'المكونات الفنية السريعة المعروضة أسفل ركائز الثقة' : 'Quick component cards displayed underneath the trust pillars')
                    ->schema([
                        Repeater::make('components_strip')
                            ->label($isAr ? 'المكونات السريعة' : 'Quick Components List')
                            ->schema([
                                Grid::make(5)->schema([
                                    TextInput::make('icon')->label($isAr ? 'رمز الأيقونة' : 'Icon Key')->default('filter_alt')->required(),
                                    TextInput::make('title_ar')->label($isAr ? 'العنوان (العربية)' : 'Title (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'العنوان (English)' : 'Title (English)')->required(),
                                    TextInput::make('sub_ar')->label($isAr ? 'الوصف المختصر (العربية)' : 'Short Spec (Arabic)')->required(),
                                    TextInput::make('sub_en')->label($isAr ? 'الوصف المختصر (English)' : 'Short Spec (English)')->required(),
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

        $section = PageSection::firstOrNew(['section_key' => 'home_engineering_pillars']);
        $section->page = 'home';
        $section->setTranslation('title', 'ar', $state['title_ar']);
        $section->setTranslation('title', 'en', $state['title_en']);
        $section->setTranslation('subtitle', 'ar', $state['subtitle_ar']);
        $section->setTranslation('subtitle', 'en', $state['subtitle_en']);

        $section->meta = [
            'units_badge_ar' => $state['units_badge_ar'],
            'units_badge_en' => $state['units_badge_en'],
            'badges' => $state['badges'],
            'components_strip' => $state['components_strip'],
        ];

        $section->is_active = $state['is_active'];
        $section->sort_order = 2;
        $section->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ ركائز التفوق والاعتمادات بنجاح!' : 'Trust & Accreditations saved successfully!')
            ->success()
            ->send();
    }
}
