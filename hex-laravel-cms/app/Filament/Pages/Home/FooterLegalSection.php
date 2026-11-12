<?php

namespace App\Filament\Pages\Home;

use App\Models\Setting;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Pages\Page;

class FooterLegalSection extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-document-text';

    protected static ?int $navigationSort = 10;

    protected static string $view = 'filament.pages.home-section';

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['edit_home_sections', 'manage_settings']);
    }

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'الصفحة الرئيسية' : 'Home Page';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الفوتر وحقوق النشر' : 'Footer & Legal';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة التذييل السفلي والروابط وحقوق النشر' : 'Manage Global Footer & Legal Notices';
    }

    public function mount(): void
    {
        $setting = Setting::where('key', 'global_footer')->first();
        $val = $setting?->value ?? [];

        $this->form->fill([
            'company_bio_ar' => $val['company_bio']['ar'] ?? 'HEX هي علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات، متخصصة في حلول التهوية الميكانيكية وتدفق المياه وفق كود البناء السعودي SBC.',
            'company_bio_en' => $val['company_bio']['en'] ?? 'HEX is a premier Saudi brand in construction and finishing materials, specializing in mechanical ventilation and water solutions compliant with SBC.',
            'badges' => $val['accreditation_badges'] ?? ['SASO CERTIFIED', 'SBC 501 COMPLIANT', 'ISO 9001', 'CE MARK'],
            'phone' => $val['contact_info']['phone'] ?? '+966 13 800 0000',
            'email' => $val['contact_info']['email'] ?? 'info@hex.sa',
            'address_ar' => $val['contact_info']['address_ar'] ?? 'شارع سلمة بن كحيل، حي الشعلة، الدمام، المملكة العربية السعودية',
            'address_en' => $val['contact_info']['address_en'] ?? 'Salma bin Kuhail St, Al-Shu’lah District, Dammam, Kingdom of Saudi Arabia',
            'working_hours_ar' => $val['contact_info']['working_hours_ar'] ?? 'الأحد - الخميس: 8:00 ص - 6:00 م',
            'working_hours_en' => $val['contact_info']['working_hours_en'] ?? 'Sun - Thu: 8:00 AM - 6:00 PM',
            'quick_links' => $val['quick_links'] ?? [
                ['title_ar' => 'المنتجات المعتمدة', 'title_en' => 'Certified Products', 'url' => '/products'],
                ['title_ar' => 'حاسبة تدفق الهواء CFM', 'title_en' => 'CFM Airflow Calculator', 'url' => '/cfm-calculator'],
                ['title_ar' => 'المشاريع والاعتمادات', 'title_en' => 'Projects & Accreditations', 'url' => '/projects'],
                ['title_ar' => 'النشرة الهندسية', 'title_en' => 'Engineering Bulletin', 'url' => '/blog'],
            ],
            'copyright_ar' => $val['copyright_ar'] ?? '© 2026 HEX Industrial KSA. جميع الحقوق محفوظة.',
            'copyright_en' => $val['copyright_en'] ?? '© 2026 HEX Industrial KSA. All rights reserved.',
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'نبذة الشركة وشارات الاعتماد' : 'Company Bio & Accreditations')
                    ->description($isAr ? 'النبذة الرسمية وشارات المطابقة المعروضة في ذيل الموقع' : 'Official bio narrative and certification tags displayed in the footer')
                    ->schema([
                        Grid::make(2)->schema([
                            Textarea::make('company_bio_ar')->label($isAr ? 'نبذة الشركة (العربية)' : 'Company Bio (Arabic)')->rows(3)->required(),
                            Textarea::make('company_bio_en')->label($isAr ? 'نبذة الشركة (English)' : 'Company Bio (English)')->rows(3)->required(),
                            TagsInput::make('badges')->label($isAr ? 'شارات الاعتماد الرسمية' : 'Accreditation Badges (Tags)')->columnSpanFull(),
                        ]),
                    ]),

                Section::make($isAr ? 'بيانات الاتصال والعناوين' : 'Contact Information & Headquarters')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('phone')->label($isAr ? 'رقم الهاتف / الدعم' : 'Phone Hotline')->required(),
                            TextInput::make('email')->label($isAr ? 'البريد الإلكتروني' : 'Official Email')->email()->required(),
                            TextInput::make('address_ar')->label($isAr ? 'العنوان (العربية)' : 'Physical Address (Arabic)')->required(),
                            TextInput::make('address_en')->label($isAr ? 'العنوان (English)' : 'Physical Address (English)')->required(),
                            TextInput::make('working_hours_ar')->label($isAr ? 'ساعات العمل (العربية)' : 'Working Hours (Arabic)')->required(),
                            TextInput::make('working_hours_en')->label($isAr ? 'ساعات العمل (English)' : 'Working Hours (English)')->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'الروابط السريعة وحقوق النشر' : 'Quick Navigation Links & Legal Copyright')
                    ->schema([
                        Repeater::make('quick_links')
                            ->label($isAr ? 'الروابط السريعة' : 'Footer Quick Links')
                            ->schema([
                                Grid::make(3)->schema([
                                    TextInput::make('title_ar')->label($isAr ? 'العنوان (العربية)' : 'Link Title (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'العنوان (English)' : 'Link Title (English)')->required(),
                                    TextInput::make('url')->label($isAr ? 'الرابط URL' : 'Target URL')->required(),
                                ]),
                            ])
                            ->defaultItems(4)
                            ->collapsible(),

                        Grid::make(2)->schema([
                            TextInput::make('copyright_ar')->label($isAr ? 'حقوق النشر (العربية)' : 'Copyright Notice (Arabic)')->required(),
                            TextInput::make('copyright_en')->label($isAr ? 'حقوق النشر (English)' : 'Copyright Notice (English)')->required(),
                        ]),
                    ]),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $state = $this->form->getState();
        $isAr = app()->getLocale() === 'ar';

        $payload = [
            'company_bio' => [
                'ar' => $state['company_bio_ar'],
                'en' => $state['company_bio_en'],
            ],
            'accreditation_badges' => $state['badges'],
            'quick_links' => $state['quick_links'],
            'contact_info' => [
                'phone' => $state['phone'],
                'email' => $state['email'],
                'address_ar' => $state['address_ar'],
                'address_en' => $state['address_en'],
                'working_hours_ar' => $state['working_hours_ar'],
                'working_hours_en' => $state['working_hours_en'],
            ],
            'copyright_ar' => $state['copyright_ar'],
            'copyright_en' => $state['copyright_en'],
        ];

        Setting::updateOrCreate(
            ['key' => 'global_footer'],
            [
                'group' => 'footer',
                'value' => $payload,
            ]
        );

        if (!empty($state['phone'])) {
            Setting::set('site_contact_hotline', $state['phone'], 'contact');
        }
        if (!empty($state['email'])) {
            Setting::set('site_contact_email', $state['email'], 'contact');
        }

        Notification::make()
            ->title($isAr ? 'تم حفظ إعدادات الفوتر وحقوق النشر بنجاح!' : 'Footer and legal settings saved successfully!')
            ->success()
            ->send();

        $this->dispatch('section-saved');
    }
}
