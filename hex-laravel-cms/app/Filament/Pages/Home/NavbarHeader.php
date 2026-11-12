<?php

namespace App\Filament\Pages\Home;

use App\Models\Setting;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Pages\Page;

class NavbarHeader extends Page implements HasForms
{
    use InteractsWithForms;

    protected static ?string $navigationIcon = 'heroicon-o-bars-3';

    protected static ?int $navigationSort = 1;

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
        return app()->getLocale() === 'ar' ? 'الهيدر وشريط التنقل' : 'Navbar & Header';
    }

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'إدارة الهيدر وشريط التنقل العلوي' : 'Manage Global Navbar & Header';
    }

    public function mount(): void
    {
        $setting = Setting::where('key', 'global_navbar')->first();
        $val = $setting?->value ?? [];

        $this->form->fill([
            'logo' => $val['brand']['logo_dark'] ?? '/assets/hex-logo.png',
            'tagline_ar' => $val['brand']['tagline_ar'] ?? 'صناعي سعودي',
            'tagline_en' => $val['brand']['tagline_en'] ?? 'INDUSTRIAL KSA',
            'phone_number' => $val['action_buttons']['phone_pill']['number'] ?? '+966 13 800 0000',
            'phone_label' => $val['action_buttons']['phone_pill']['label'] ?? 'Call Support',
            'quote_title_ar' => $val['action_buttons']['quote_pill']['title_ar'] ?? 'طلب تسعيرة',
            'quote_title_en' => $val['action_buttons']['quote_pill']['title_en'] ?? 'Request a Quote',
            'quote_url' => $val['action_buttons']['quote_pill']['url'] ?? '/contact',
            'menu_items' => $val['menu_items'] ?? [
                ['key' => 'nav_home', 'title_ar' => 'الرئيسية', 'title_en' => 'Home', 'url' => '/', 'badge_ar' => '', 'badge_en' => ''],
                ['key' => 'nav_about', 'title_ar' => 'حول HEX', 'title_en' => 'About HEX', 'url' => '/about', 'badge_ar' => '', 'badge_en' => ''],
                ['key' => 'nav_projects', 'title_ar' => 'المشاريع', 'title_en' => 'Projects', 'url' => '/projects', 'badge_ar' => '', 'badge_en' => ''],
                ['key' => 'nav_products', 'title_ar' => 'المنتجات', 'title_en' => 'Products', 'url' => '/products', 'badge_ar' => 'معتمد', 'badge_en' => 'Certified'],
                ['key' => 'nav_distributor', 'title_ar' => 'كن موزعاً', 'title_en' => 'Become a Distributor', 'url' => '/contact', 'badge_ar' => '', 'badge_en' => ''],
                ['key' => 'nav_cfm', 'title_ar' => 'حاسبة CFM', 'title_en' => 'CFM Calculator', 'url' => '/cfm-calculator', 'badge_ar' => '', 'badge_en' => ''],
                ['key' => 'nav_contact', 'title_ar' => 'اتصل بنا', 'title_en' => 'Contact Us', 'url' => '/contact', 'badge_ar' => '', 'badge_en' => ''],
            ],
        ]);
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'شعار العلامة التجارية والهوية' : 'Brand Identity & Logo')
                    ->description($isAr ? 'تخصيص شعار HEX والنصوص المرافقة في أعلى الموقع' : 'Configure official HEX brand logo and top navigation tagline')
                    ->schema([
                        Grid::make(4)->schema([
                            FileUpload::make('logo_upload')
                                ->label($isAr ? 'رفع شعار جديد' : 'Upload Brand Logo')
                                ->image()
                                ->directory('sections')
                                ->disk('public')
                                ->visibility('public')
                                ->helperText($isAr ? 'رفع ملف PNG أو SVG أو WebP' : 'Upload PNG, SVG, or WebP logo file'),
                            TextInput::make('logo')
                                ->label($isAr ? 'أو مسار الشعار المباشر' : 'Or Direct Image Path')
                                ->default('/assets/hex-logo.png')
                                ->helperText($isAr ? 'يستخدم كبديل إذا لم يتم رفع ملف جديد' : 'Fallback path if no file is uploaded'),
                            TextInput::make('tagline_ar')
                                ->label($isAr ? 'الشعار اللفظي (بالعربية)' : 'Brand Tagline (Arabic)')
                                ->required(),
                            TextInput::make('tagline_en')
                                ->label($isAr ? 'الشعار اللفظي (بالإنجليزية)' : 'Brand Tagline (English)')
                                ->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'أزرار الإجراء السريع والدعم' : 'Quick Action & Support Buttons')
                    ->description($isAr ? 'إدارة رقم هاتف الدعم وأزرار طلب التسعيرة السريعة' : 'Manage hotline phone number and direct quote action pills')
                    ->schema([
                        Grid::make(2)->schema([
                            TextInput::make('phone_number')
                                ->label($isAr ? 'رقم الهاتف السريع / الدعم' : 'Support Phone Number')
                                ->tel()
                                ->required(),
                            TextInput::make('phone_label')
                                ->label($isAr ? 'نص زر الاتصال' : 'Phone Button Label')
                                ->required(),
                            TextInput::make('quote_title_ar')
                                ->label($isAr ? 'نص زر طلب التسعيرة (بالعربية)' : 'Quote Button Label (Arabic)')
                                ->required(),
                            TextInput::make('quote_title_en')
                                ->label($isAr ? 'نص زر طلب التسعيرة (بالإنجليزية)' : 'Quote Button Label (English)')
                                ->required(),
                            TextInput::make('quote_url')
                                ->label($isAr ? 'رابط زر طلب التسعيرة' : 'Quote Button Target URL')
                                ->default('/contact')
                                ->required(),
                        ]),
                    ]),

                Section::make($isAr ? 'عناصر شريط القائمة الرئيسية' : 'Navigation Menu Items')
                    ->description($isAr ? 'إضافة أو تعديل الروابط والشارات في شريط القائمة الرئيسي' : 'Manage navigation links, badges, and target pages in header')
                    ->schema([
                        Repeater::make('menu_items')
                            ->label($isAr ? 'قائمة الروابط' : 'Menu Links List')
                            ->schema([
                                Grid::make(5)->schema([
                                    TextInput::make('key')->label($isAr ? 'المعرّف' : 'Item Key')->required(),
                                    TextInput::make('title_ar')->label($isAr ? 'العنوان (العربية)' : 'Title (Arabic)')->required(),
                                    TextInput::make('title_en')->label($isAr ? 'العنوان (English)' : 'Title (English)')->required(),
                                    TextInput::make('url')->label($isAr ? 'الرابط URL' : 'Target URL')->required(),
                                    TextInput::make('badge_ar')->label($isAr ? 'شارة بالعربية (مثل: معتمد)' : 'Badge (Arabic)'),
                                    TextInput::make('badge_en')->label($isAr ? 'شارة بالإنجليزية (مثل: Certified)' : 'Badge (English)'),
                                ]),
                            ])
                            ->collapsible()
                            ->itemLabel(fn (array $state): ?string => ($state['title_ar'] ?? '') . ' / ' . ($state['title_en'] ?? ''))
                            ->defaultItems(7),
                    ]),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $state = $this->form->getState();
        $isAr = app()->getLocale() === 'ar';

        $logoPath = !empty($state['logo_upload']) ? '/storage/' . $state['logo_upload'] : ($state['logo'] ?? '/assets/hex-logo.png');

        $payload = [
            'brand' => [
                'logo_dark' => $logoPath,
                'logo_light' => $logoPath,
                'tagline_ar' => $state['tagline_ar'],
                'tagline_en' => $state['tagline_en'],
            ],
            'menu_items' => $state['menu_items'],
            'action_buttons' => [
                'phone_pill' => [
                    'number' => $state['phone_number'],
                    'label' => $state['phone_label'],
                    'icon' => 'call',
                ],
                'quote_pill' => [
                    'title_ar' => $state['quote_title_ar'],
                    'title_en' => $state['quote_title_en'],
                    'url' => $state['quote_url'],
                ],
                'theme_toggle' => ['enabled' => true, 'default' => 'auto'],
                'language_switch' => ['locales' => ['ar', 'en'], 'default' => 'ar'],
            ],
        ];

        Setting::updateOrCreate(
            ['key' => 'global_navbar'],
            [
                'group' => 'navigation',
                'value' => $payload,
            ]
        );

        if (!empty($state['phone_number'])) {
            Setting::set('site_contact_hotline', $state['phone_number'], 'contact');
        }

        Notification::make()
            ->title($isAr ? 'تم حفظ إعدادات شريط التنقل بنجاح!' : 'Navbar settings saved successfully!')
            ->success()
            ->send();
    }
}
