<?php

namespace App\Filament\Pages\Settings;

use App\Models\PageSection;
use App\Models\Setting;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Pages\Page;

class GlobalContactPage extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-phone';

    protected static ?int $navigationSort = 1;

    protected static string $view = 'filament.pages.home-section';

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_settings');
    }

    public ?array $data = [];

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'النظام والإعدادات' : 'System & Settings';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'أرقام التواصل والبريد الموحد' : 'Site-Wide Phone & Email';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar'
            ? 'إدارة بيانات التواصل الموحدة (الهاتف، البريد، الواتساب)'
            : 'Manage Site-Wide Contact Info (Phone, Email, WhatsApp)';
    }

    public function mount(): void
    {
        $navbar = Setting::get('global_navbar', []);
        $footer = Setting::get('global_footer', []);

        $phone = Setting::get('site_contact_hotline')
            ?: ($navbar['action_buttons']['phone_pill']['number'] ?? $footer['contact_info']['phone'] ?? '+966 13 800 0000');

        $email = Setting::get('site_contact_email')
            ?: ($footer['contact_info']['email'] ?? 'info@hex.sa');

        $whatsapp = Setting::get('site_contact_whatsapp')
            ?: ($footer['contact_info']['whatsapp'] ?? '+966 55 555 5555');

        $salesEmail = Setting::get('site_contact_sales_email', 'sales@hex-sa.com');
        $labelAr = Setting::get('site_contact_label_ar', 'اتصل بالدعم');
        $labelEn = Setting::get('site_contact_label_en', 'Call Support');

        $addressAr = Setting::get('site_contact_address_ar')
            ?: ($footer['contact_info']['address_ar'] ?? 'شارع سلمة بن كحيل، حي الشعلة، الدمام، المملكة العربية السعودية');

        $addressEn = Setting::get('site_contact_address_en')
            ?: ($footer['contact_info']['address_en'] ?? 'Salma bin Kuhail St, Al-Shu’lah District, Dammam, Kingdom of Saudi Arabia');

        $hoursAr = Setting::get('site_contact_hours_ar')
            ?: ($footer['contact_info']['working_hours_ar'] ?? 'الأحد - الخميس: 8:00 ص - 6:00 م');

        $hoursEn = Setting::get('site_contact_hours_en')
            ?: ($footer['contact_info']['working_hours_en'] ?? 'Sun - Thu: 8:00 AM - 6:00 PM');

        $this->form->fill([
            'phone' => $phone,
            'whatsapp' => $whatsapp,
            'email' => $email,
            'sales_email' => $salesEmail,
            'support_label_ar' => $labelAr,
            'support_label_en' => $labelEn,
            'address_ar' => $addressAr,
            'address_en' => $addressEn,
            'working_hours_ar' => $hoursAr,
            'working_hours_en' => $hoursEn,
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                // Section 1: Phone & WhatsApp
                Section::make($isAr ? 'أرقام الاتصال المباشر والخط الساخن والواتساب' : 'Direct Phone Hotline & WhatsApp')
                    ->description($isAr
                        ? 'تعديل هذا الرقم يحدّث تلقائياً رقم الهاتف في: الهيدر، الفوتر، صفحة اتصل بنا، صفحة الموزعين، والصفحة الرئيسية'
                        : 'Updating this number will instantly update the phone number in Header, Footer, Contact page, Distributor page, and Homepage')
                    ->schema([
                        Grid::make(2)
                            ->schema([
                                TextInput::make('phone')
                                    ->label($isAr ? 'رقم الهاتف الموحد للموقع (Hotline Phone)' : 'Primary Site Phone Hotline')
                                    ->placeholder('+966 13 800 0000')
                                    ->required()
                                    ->helperText($isAr ? 'مثال: +966 13 800 0000 أو 920000000' : 'e.g. +966 13 800 0000 or 920000000'),

                                TextInput::make('whatsapp')
                                    ->label($isAr ? 'رقم الواتساب الموحد (WhatsApp Number)' : 'Official WhatsApp Number')
                                    ->placeholder('+966 55 555 5555')
                                    ->required()
                                    ->helperText($isAr ? 'يستخدم لروابط محادثة واتساب المباشرة في الفوتر وصفحات المنتجات والموزعين' : 'Used for direct WhatsApp chat links in footer, product details, and distributor pages'),
                            ]),

                        Grid::make(2)
                            ->schema([
                                TextInput::make('support_label_ar')
                                    ->label($isAr ? 'تسمية زر الاتصال بالعربية' : 'Call Button Label (Arabic)')
                                    ->default('اتصل بالدعم'),

                                TextInput::make('support_label_en')
                                    ->label($isAr ? 'تسمية زر الاتصال بالإنجليزية' : 'Call Button Label (English)')
                                    ->default('Call Support'),
                            ]),
                    ]),

                // Section 2: Official Emails
                Section::make($isAr ? 'عناوين البريد الإلكتروني الرسمية' : 'Official Email Addresses')
                    ->description($isAr
                        ? 'تعديل البريد هنا يحدّث فورياً عنوان البريد في الفوتر وصفحة اتصل بنا وصفحة الموزعين'
                        : 'Updating email here will instantly reflect in Footer, Contact Us page, and Distributor page')
                    ->schema([
                        Grid::make(2)
                            ->schema([
                                TextInput::make('email')
                                    ->label($isAr ? 'البريد الإلكتروني الرئيسي الموحد (Official Email)' : 'Primary Official Email')
                                    ->email()
                                    ->placeholder('info@hex.sa')
                                    ->required(),

                                TextInput::make('sales_email')
                                    ->label($isAr ? 'بريد المبيعات والموزعين (Sales & Partners Email)' : 'Sales & Partners Email')
                                    ->email()
                                    ->placeholder('sales@hex-sa.com')
                                    ->helperText($isAr ? 'بريد طلب عروض الأسعار وشراكات التوزيع' : 'Email for wholesale quotes & distributor requests'),
                            ]),
                    ]),

                // Section 3: Headquarters & Working Hours
                Section::make($isAr ? 'العنوان والمقر الرئيسي وساعات العمل' : 'Headquarters Address & Working Hours')
                    ->schema([
                        Grid::make(2)
                            ->schema([
                                TextInput::make('address_ar')
                                    ->label($isAr ? 'العنوان الرسمي بالعربية' : 'Physical Address (Arabic)')
                                    ->required(),

                                TextInput::make('address_en')
                                    ->label($isAr ? 'العنوان الرسمي بالإنجليزية' : 'Physical Address (English)')
                                    ->required(),
                            ]),

                        Grid::make(2)
                            ->schema([
                                TextInput::make('working_hours_ar')
                                    ->label($isAr ? 'ساعات العمل الرسمية بالعربية' : 'Working Hours (Arabic)')
                                    ->required(),

                                TextInput::make('working_hours_en')
                                    ->label($isAr ? 'ساعات العمل الرسمية بالإنجليزية' : 'Working Hours (English)')
                                    ->required(),
                            ]),
                    ]),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $isAr = app()->getLocale() === 'ar';
        $state = $this->form->getState();

        // 1. Save single source of truth in settings table
        Setting::set('site_contact_hotline', $state['phone'], 'contact');
        Setting::set('site_contact_whatsapp', $state['whatsapp'], 'contact');
        Setting::set('site_contact_email', $state['email'], 'contact');
        Setting::set('site_contact_sales_email', $state['sales_email'] ?? $state['email'], 'contact');
        Setting::set('site_contact_label_ar', $state['support_label_ar'] ?? 'اتصل بالدعم', 'contact');
        Setting::set('site_contact_label_en', $state['support_label_en'] ?? 'Call Support', 'contact');
        Setting::set('site_contact_address_ar', $state['address_ar'], 'contact');
        Setting::set('site_contact_address_en', $state['address_en'], 'contact');
        Setting::set('site_contact_hours_ar', $state['working_hours_ar'], 'contact');
        Setting::set('site_contact_hours_en', $state['working_hours_en'], 'contact');

        // 2. Cascade update to global_navbar setting
        $navbar = Setting::get('global_navbar', []);
        if (is_array($navbar)) {
            if (!isset($navbar['action_buttons'])) {
                $navbar['action_buttons'] = [];
            }
            if (!isset($navbar['action_buttons']['phone_pill'])) {
                $navbar['action_buttons']['phone_pill'] = [];
            }
            $navbar['action_buttons']['phone_pill']['number'] = $state['phone'];
            if (!empty($state['support_label_en'])) {
                $navbar['action_buttons']['phone_pill']['label'] = $state['support_label_en'];
            }
            Setting::set('global_navbar', $navbar, 'navigation');
        }

        // 3. Cascade update to global_footer setting
        $footer = Setting::get('global_footer', []);
        if (is_array($footer)) {
            if (!isset($footer['contact_info'])) {
                $footer['contact_info'] = [];
            }
            $footer['contact_info']['phone'] = $state['phone'];
            $footer['contact_info']['email'] = $state['email'];
            $footer['contact_info']['whatsapp'] = $state['whatsapp'];
            $footer['contact_info']['address_ar'] = $state['address_ar'];
            $footer['contact_info']['address_en'] = $state['address_en'];
            $footer['contact_info']['working_hours_ar'] = $state['working_hours_ar'];
            $footer['contact_info']['working_hours_en'] = $state['working_hours_en'];
            Setting::set('global_footer', $footer, 'footer');
        }

        // 4. Cascade update to contact_info_cards page_section
        $contactInfoSec = PageSection::where('section_key', 'contact_info_cards')->first();
        if ($contactInfoSec) {
            $meta = $contactInfoSec->meta ?? [];
            $cards = $meta['cards'] ?? [];
            foreach ($cards as &$card) {
                if (($card['key'] ?? '') === 'hotline') {
                    $card['value'] = $state['phone'];
                }
                if (($card['key'] ?? '') === 'email') {
                    $card['value'] = $state['email'];
                }
                if (($card['key'] ?? '') === 'headquarters') {
                    $card['value_ar'] = $state['address_ar'];
                    $card['value_en'] = $state['address_en'];
                }
                if (($card['key'] ?? '') === 'working_hours') {
                    $card['value_ar'] = $state['working_hours_ar'];
                    $card['value_en'] = $state['working_hours_en'];
                }
            }
            $meta['cards'] = $cards;
            $contactInfoSec->meta = $meta;
            $contactInfoSec->save();
        }

        // 5. Cascade update to distributor_contact page_section
        $distSec = PageSection::where('section_key', 'distributor_contact')->first();
        if ($distSec) {
            $meta = $distSec->meta ?? [];
            $meta['hotline'] = $state['phone'];
            $meta['email'] = !empty($state['sales_email']) ? $state['sales_email'] : $state['email'];
            $meta['whatsapp'] = preg_replace('/\D/', '', $state['whatsapp'] ?? '966555555555');
            $distSec->meta = $meta;
            $distSec->save();
        }

        // 6. Cascade update to home_warranty_seal page_section
        $warrantySec = PageSection::where('section_key', 'home_warranty_seal')->first();
        if ($warrantySec) {
            $meta = $warrantySec->meta ?? [];
            $meta['hotline_number'] = $state['phone'];
            $warrantySec->meta = $meta;
            $warrantySec->save();
        }

        Notification::make()
            ->title($isAr
                ? 'تم حفظ بيانات الاتصال الموحدة بنجاح وتحديثها في كامل الموقع!'
                : 'Site-wide contact information updated successfully across the entire site!')
            ->success()
            ->send();

        $this->dispatch('section-saved');
    }
}
