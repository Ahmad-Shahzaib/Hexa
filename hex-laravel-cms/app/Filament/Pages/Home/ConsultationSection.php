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

class ConsultationSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-chat-bubble-bottom-center-text';

    protected static ?int $navigationSort = 9;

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
        return app()->getLocale() === 'ar' ? 'الضمان والاستشارة الهندسية' : 'Warranty & Consultation';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة ختم الضمان الذهبي ونموذج الاستشارة الهندسية' : 'Manage Golden Warranty & Engineering Consultation';
    }

    public function mount(): void
    {
        $warrantySection = PageSection::firstOrCreate(
            ['section_key' => 'home_warranty_seal'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'ضمان HEX الذهبي: استبدال فوري لمدة 5 سنوات دون انتظار الصيانة',
                    'en' => 'HEX Golden Warranty: 5-Year Immediate Replacement Guarantee',
                ],
                'subtitle' => [
                    'ar' => '5 YEARS IMMEDIATE REPLACEMENT',
                    'en' => '5 YEARS IMMEDIATE REPLACEMENT',
                ],
                'content' => [
                    'ar' => 'ثقتنا في جودة تصنيع وحدات HEX تمنحك استبدالاً فورياً من أقرب موزع معتمد في المملكة، دون انتظار الفحص أو تعطّل مشروعك.',
                    'en' => 'Our unwavering trust in manufacturing quality gives you zero-downtime immediate showroom replacement across KSA.',
                ],
                'sort_order' => 8,
                'is_active' => true,
            ]
        );

        $formSection = PageSection::firstOrCreate(
            ['section_key' => 'home_consultation_form'],
            [
                'page' => 'home',
                'title' => [
                    'ar' => 'طلب استشارة هندسية ومراجعة المخططات التنفيذية',
                    'en' => 'Request Engineering Consultation & Blueprint Technical Review',
                ],
                'subtitle' => [
                    'ar' => 'أدخل بيانات المشروع وسيتواصل معك مهندس معتمد لمراجعة المخططات وتقديم كراسة المواصفات الفنية.',
                    'en' => 'Submit your project parameters and an accredited MEP engineer will review your blueprints and provide certified specs.',
                ],
                'content' => [
                    'ar' => 'أدخل بيانات المشروع وسيتواصل معك مهندس معتمد لمراجعة المخططات وتقديم كراسة المواصفات الفنية.',
                    'en' => 'Submit your project parameters and an accredited MEP engineer will review your blueprints and provide certified specs.',
                ],
                'sort_order' => 9,
                'is_active' => true,
            ]
        );

        $wMeta = $warrantySection->meta ?? [];

        $this->form->fill([
            // Warranty fields
            'warranty_title_ar' => $warrantySection->getTranslation('title', 'ar', false),
            'warranty_title_en' => $warrantySection->getTranslation('title', 'en', false),
            'warranty_content_ar' => $warrantySection->getTranslation('content', 'ar', false),
            'warranty_content_en' => $warrantySection->getTranslation('content', 'en', false),
            'hotline_number' => $wMeta['hotline_number'] ?? '+966 13 800 0000',
            'hotline_label_ar' => $wMeta['hotline_label_ar'] ?? 'الخط الساخن للمهندسين',
            'hotline_label_en' => $wMeta['hotline_label_en'] ?? 'Engineers Direct Hotline',

            // Consultation form fields
            'form_title_ar' => $formSection->getTranslation('title', 'ar', false),
            'form_title_en' => $formSection->getTranslation('title', 'en', false),
            'form_subtitle_ar' => $formSection->getTranslation('subtitle', 'ar', false),
            'form_subtitle_en' => $formSection->getTranslation('subtitle', 'en', false),
            'form_content_ar' => $formSection->getTranslation('content', 'ar', false),
            'form_content_en' => $formSection->getTranslation('content', 'en', false),

            'is_active' => $formSection->is_active,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'بطاقة الضمان الذهبي والخط الساخن' : '5-Year Golden Warranty Card & Direct Hotline')
                    ->description($isAr ? 'تخصيص سياسة الاستبدال الفوري ورقم الهاتف المباشر للمهندسين' : 'Configure immediate replacement guarantee narrative and engineering hotline')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('warranty_title_ar')->label($isAr ? 'عنوان الضمان (العربية)' : 'Warranty Headline (Arabic)')->required(),
                            TextInput::make('warranty_title_en')->label($isAr ? 'عنوان الضمان (English)' : 'Warranty Headline (English)')->required(),
                            Textarea::make('warranty_content_ar')->label($isAr ? 'تفاصيل سياسة الضمان (العربية)' : 'Warranty Narrative (Arabic)')->rows(2)->required(),
                            Textarea::make('warranty_content_en')->label($isAr ? 'تفاصيل سياسة الضمان (English)' : 'Warranty Narrative (English)')->rows(2)->required(),
                            TextInput::make('hotline_number')->label($isAr ? 'رقم الخط الساخن المباشر' : 'Hotline Phone Number')->default('+966 13 800 0000')->required(),
                            TextInput::make('hotline_label_ar')->label($isAr ? 'تسمية الخط الساخن (العربية)' : 'Hotline Label (Arabic)')->default('الخط الساخن للمهندسين')->required(),
                            TextInput::make('hotline_label_en')->label($isAr ? 'تسمية الخط الساخن (English)' : 'Hotline Label (English)')->default('Engineers Direct Hotline')->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'نموذج الاستشارة الهندسية وجداول الكميات' : 'Engineering Consultation & BOQ Form')
                    ->description($isAr ? 'عناوين ونصوص النموذج المربوط بجدول الاستشارات في قاعدة البيانات' : 'Form headlines and introduction connected to CRM database')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('form_title_ar')->label($isAr ? 'عنوان النموذج الرئيسي (العربية)' : 'Form Title (Arabic)')->required(),
                            TextInput::make('form_title_en')->label($isAr ? 'عنوان النموذج الرئيسي (English)' : 'Form Title (English)')->required(),
                            Textarea::make('form_subtitle_ar')->label($isAr ? 'الوصف التمهيدي والتفاصيل (العربية)' : 'Form Subtitle (Arabic)')->rows(2)->required(),
                            Textarea::make('form_subtitle_en')->label($isAr ? 'الوصف التمهيدي والتفاصيل (English)' : 'Form Subtitle (English)')->rows(2)->required(),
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

        // 1. Save Warranty
        $wSection = PageSection::firstOrNew(['section_key' => 'home_warranty_seal']);
        $wSection->page = 'home';
        $wSection->setTranslation('title', 'ar', $state['warranty_title_ar']);
        $wSection->setTranslation('title', 'en', $state['warranty_title_en']);
        $wSection->setTranslation('subtitle', 'ar', '5 YEARS IMMEDIATE REPLACEMENT');
        $wSection->setTranslation('subtitle', 'en', '5 YEARS IMMEDIATE REPLACEMENT');
        $wSection->setTranslation('content', 'ar', $state['warranty_content_ar']);
        $wSection->setTranslation('content', 'en', $state['warranty_content_en']);
        $wSection->meta = [
            'hotline_number' => $state['hotline_number'],
            'hotline_label_ar' => $state['hotline_label_ar'],
            'hotline_label_en' => $state['hotline_label_en'] ?? 'Engineers Direct Hotline',
        ];
        $wSection->sort_order = 8;
        $wSection->is_active = $state['is_active'];
        $wSection->save();

        // 2. Save Consultation Form
        $fSection = PageSection::firstOrNew(['section_key' => 'home_consultation_form']);
        $fSection->page = 'home';
        $fSection->setTranslation('title', 'ar', $state['form_title_ar']);
        $fSection->setTranslation('title', 'en', $state['form_title_en']);
        $fSection->setTranslation('subtitle', 'ar', $state['form_subtitle_ar']);
        $fSection->setTranslation('subtitle', 'en', $state['form_subtitle_en']);
        $fSection->setTranslation('content', 'ar', $state['form_subtitle_ar']);
        $fSection->setTranslation('content', 'en', $state['form_subtitle_en']);
        $fSection->meta = [
            'form_endpoint' => '/api/v1/quotes',
            'source' => 'home_consultation',
        ];
        $fSection->sort_order = 9;
        $fSection->is_active = $state['is_active'];
        $fSection->save();

        Notification::make()
            ->title($isAr ? 'تم حفظ إعدادات الضمان ونموذج الاستشارة بنجاح!' : 'Warranty & Consultation settings saved successfully!')
            ->success()
            ->send();
    }
}
