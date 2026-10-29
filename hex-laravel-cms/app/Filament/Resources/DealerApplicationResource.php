<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DealerApplicationResource\Pages;
use App\Models\DealerApplication;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class DealerApplicationResource extends Resource
{
    protected static ?string $model = DealerApplication::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-storefront';

    protected static ?int $navigationSort = 2;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'إدارة العملاء (CRM)' : 'CRM';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'طلبات اعتماد الموزعين' : 'Distributor Applications';
    }

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getModel()::where('status', 'new')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'warning';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'طلب موزع معتمد' : 'Distributor Application';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'طلبات اعتماد الموزعين' : 'Distributor Applications';
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make(__('بيانات المنشأة والمفوض | Company & Authorized Representative'))
                    ->schema([
                        Forms\Components\TextInput::make('company_name')
                            ->label(__('Company / Showroom Name (اسم المنشأة)'))
                            ->required()
                            ->maxLength(255),

                        Forms\Components\TextInput::make('cr_number')
                            ->label(__('CR Number (رقم السجل التجاري)'))
                            ->placeholder('1010xxxxxx / 2050xxxxxx')
                            ->maxLength(50),

                        Forms\Components\TextInput::make('contact_person')
                            ->label(__('Contact Person / Representative (اسم المسؤول المعني)'))
                            ->required()
                            ->maxLength(255),

                        Forms\Components\Select::make('role')
                            ->label(__('Role in Company (الصفة / المنصب)'))
                            ->options([
                                'owner' => 'المالك / المدير العام (Owner / GM)',
                                'procurement' => 'مدير المشتريات والتوريد (Procurement Director)',
                                'sales_manager' => 'مدير المبيعات والمعارض (Sales Manager)',
                                'commercial_agent' => 'وكيل وممثل تجاري (Commercial Agent)',
                            ])
                            ->default('owner'),

                        Forms\Components\TextInput::make('phone')
                            ->label(__('Phone / WhatsApp (رقم الجوال أو واتساب)'))
                            ->tel()
                            ->required()
                            ->maxLength(50),

                        Forms\Components\TextInput::make('email')
                            ->label(__('Corporate Email (البريد الإلكتروني التجاري)'))
                            ->email()
                            ->maxLength(255),

                        Forms\Components\Select::make('region')
                            ->label(__('Territory Region (منطقة التوزيع الرئيسية)'))
                            ->options([
                                'riyadh' => 'منطقة الرياض والمحافظات التابعة',
                                'eastern' => 'المنطقة الشرقية (الدمام، الخبر، الجبيل، الأحساء)',
                                'makkah_jeddah' => 'منطقة مكة المكرمة وجدة والطائف',
                                'madinah' => 'منطقة المدينة المنورة وينبع',
                                'qassim' => 'منطقة القصيم (بريدة، عنيزة، الرس)',
                                'southern' => 'المنطقة الجنوبية (عسير، أبها، جازان، نجران)',
                                'northern' => 'المنطقة الشمالية (تبوك، الجوف، حائل)',
                            ]),

                        Forms\Components\TextInput::make('city')
                            ->label(__('City & Showroom Address (المدينة والحي / موقع المعرض)'))
                            ->maxLength(255),
                    ])->columns(2),

                Forms\Components\Section::make(__('النشاط التجاري والقدرة التوزيعية | Business Profile & Capacity'))
                    ->schema([
                        Forms\Components\Select::make('business_type')
                            ->label(__('Business Model (طبيعة النشاط)'))
                            ->options([
                                'sanitary_showroom' => 'معارض أدوات صحية وسباكة وتشطيب',
                                'building_materials' => 'تجارة مواد بناء ومقاولات عامة',
                                'hvac_contractor' => 'مقاولات تكييف وتهوية كهروميكانيكية MEP',
                                'distributor_hub' => 'موزع جملة ومستودعات إقليمية',
                            ]),

                        Forms\Components\Select::make('branches_count')
                            ->label(__('Number of Branches (عدد الفروع)'))
                            ->options([
                                '1' => 'فرع واحد (معرض رئيسي)',
                                '2-4' => '2 إلى 4 فروع في نفس المنطقة',
                                '5-10' => '5 إلى 10 فروع في مناطق متعددة',
                                '10+' => 'سلسلة تجارية (أكثر من 10 معارض)',
                            ]),

                        Forms\Components\Select::make('expected_monthly_volume')
                            ->label(__('Expected Monthly Volume (حجم المشتريات الشهري التقديري)'))
                            ->options([
                                '25k_50k' => '25,000 - 50,000 ريال',
                                '50k_100k' => '50,000 - 100,000 ريال',
                                '100k_250k' => '100,000 - 250,000 ريال',
                                '250k_plus' => 'أكثر من 250,000 ريال شهرياً',
                            ]),

                        Forms\Components\Select::make('has_existing_showroom')
                            ->label(__('Showroom POS Stand Request (طلب أجنحة عرض ديكورية)'))
                            ->options([
                                'yes' => 'نعم، أرغب في تجهيز ستاندات عرض تفاعلية مجاناً',
                                'no' => 'لدي مساحة عرض مخصصة مسبقاً',
                            ])
                            ->default('yes'),

                        Forms\Components\TagsInput::make('categories')
                            ->label(__('Target Categories (الأنظمة المراد توزيعها)'))
                            ->placeholder('e.g. water_systems, ventilation, finishing_materials')
                            ->columnSpanFull(),

                        Forms\Components\Textarea::make('notes')
                            ->label(__('Notes & Territory Protection Requests (ملاحظات إضافية)'))
                            ->rows(3)
                            ->columnSpanFull(),
                    ])->columns(2),

                Forms\Components\Section::make(__('الوثائق والتراخيص الرسمية المعتمدة | Official Supporting Documents'))
                    ->description(__('الوثائق الرقمية المعتمدة للمنشأة للتأكد من مطابقة شروط التوزيع التجاري'))
                    ->schema([
                        // (1) Commercial Registration Certificate
                        Forms\Components\FileUpload::make('cr_certificate_path')
                            ->label(__('(1) شهادة السجل التجاري (Commercial Registration Certificate)'))
                            ->disk('public')
                            ->directory('dealers/cr')
                            ->acceptedFileTypes(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'])
                            ->maxSize(10240)
                            ->openable()
                            ->downloadable()
                            ->helperText(__('شهادة سارية من وزارة التجارة بصيغة PDF أو صورة واضحة (بحد أقصى 10MB)')),

                        // (2) Tax Registration Certificate
                        Forms\Components\FileUpload::make('tax_certificate_path')
                            ->label(__('(2) شهادة التسجيل الضريبي (Tax Registration Certificate / VAT / ZATCA)'))
                            ->disk('public')
                            ->directory('dealers/tax')
                            ->acceptedFileTypes(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'])
                            ->maxSize(10240)
                            ->openable()
                            ->downloadable()
                            ->helperText(__('شهادة التسجيل في ضريبة القيمة المضافة من هيئة الزكاة والضريبة والجمارك ZATCA')),

                        // (3) National Address Certificate
                        Forms\Components\FileUpload::make('national_address_certificate_path')
                            ->label(__('(3) شهادة العنوان الوطني (National Address Certificate / SPL)'))
                            ->disk('public')
                            ->directory('dealers/national_address')
                            ->acceptedFileTypes(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/webp'])
                            ->maxSize(15360)
                            ->openable()
                            ->downloadable()
                            ->helperText(__('شهادة إثبات العنوان الوطني المعتمد للمنشأة من البريد السعودي سبل')),

                        // (4) Additional Supporting Documents or Showroom Photos
                        Forms\Components\FileUpload::make('additional_document_path')
                            ->label(__('(4) وثائق ومرفقات إضافية أو صور المعرض (Additional Documents / Showroom Photos)'))
                            ->disk('public')
                            ->directory('dealers/additional')
                            ->acceptedFileTypes(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/webp', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip'])
                            ->maxSize(25600)
                            ->openable()
                            ->downloadable()
                            ->helperText(__('ملف، مستند، أو صور للمعرض وصالة العرض، أو رخص تجارية إضافية (بحد أقصى 25MB)')),
                    ])->columns(1),

                Forms\Components\Section::make(__('المراجعة الإدارية والاعتماد التجاري | Administrative Review'))
                    ->schema([
                        Forms\Components\Select::make('status')
                            ->label(__('Application Status (حالة الطلب)'))
                            ->options([
                                'new' => 'New Application (جديد قيد الانتظار)',
                                'under_review' => 'Under Technical & Legal Review (قيد التدقيق والدراسة)',
                                'approved' => 'Approved Authorized Distributor (معتمد كموزع رسمي)',
                                'rejected' => 'Rejected / Not Qualified (مرفوض / غير مؤهل)',
                            ])
                            ->required()
                            ->default('new'),

                        Forms\Components\Textarea::make('admin_notes')
                            ->label(__('Internal Partnership Notes (ملاحظات إدارة التوزيع التجاري)'))
                            ->placeholder('أدخل ملاحظات الدراسة الميدانية للموقع، شروط السداد والائتمان، ومسؤول التوزيع المعين...')
                            ->rows(3)
                            ->columnSpanFull(),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('id')
                    ->label('#')
                    ->sortable(),

                Tables\Columns\TextColumn::make('created_at')
                    ->label(__('Date'))
                    ->dateTime('d M Y H:i')
                    ->sortable(),

                Tables\Columns\TextColumn::make('company_name')
                    ->label(__('Company / Showroom'))
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('contact_person')
                    ->label(__('Contact Person'))
                    ->searchable(),

                Tables\Columns\TextColumn::make('phone')
                    ->label(__('Phone / WhatsApp'))
                    ->searchable()
                    ->copyable(),

                Tables\Columns\TextColumn::make('region')
                    ->label(__('Region'))
                    ->badge(),

                Tables\Columns\TextColumn::make('cr_number')
                    ->label(__('CR Number'))
                    ->default('—'),

                // Official Documents Icons
                Tables\Columns\IconColumn::make('cr_certificate_path')
                    ->label(__('CR Doc'))
                    ->boolean()
                    ->trueIcon('heroicon-o-document-check')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('success')
                    ->falseColor('gray'),

                Tables\Columns\IconColumn::make('tax_certificate_path')
                    ->label(__('Tax Doc'))
                    ->boolean()
                    ->trueIcon('heroicon-o-document-check')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('success')
                    ->falseColor('gray'),

                Tables\Columns\IconColumn::make('national_address_certificate_path')
                    ->label(__('National Address'))
                    ->boolean()
                    ->trueIcon('heroicon-o-document-check')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('success')
                    ->falseColor('gray'),

                Tables\Columns\IconColumn::make('additional_document_path')
                    ->label(__('Extra Docs / Photos'))
                    ->boolean()
                    ->trueIcon('heroicon-o-paper-clip')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('info')
                    ->falseColor('gray'),

                Tables\Columns\SelectColumn::make('status')
                    ->label(__('Status'))
                    ->options([
                        'new' => 'New (جديد)',
                        'under_review' => 'Under Review (قيد التدقيق)',
                        'approved' => 'Approved (معتمد كموزع)',
                        'rejected' => 'Rejected (مرفوض)',
                    ])
                    ->selectablePlaceholder(false)
                    ->rules(['required', 'in:new,under_review,approved,rejected'])
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                Tables\Filters\SelectFilter::make('status')
                    ->options([
                        'new' => 'New Application (جديد)',
                        'under_review' => 'Under Review (قيد التدقيق)',
                        'approved' => 'Approved (معتمد)',
                        'rejected' => 'Rejected (مرفوض)',
                    ]),
                Tables\Filters\SelectFilter::make('region')
                    ->options([
                        'riyadh' => 'منطقة الرياض',
                        'eastern' => 'المنطقة الشرقية',
                        'makkah_jeddah' => 'منطقة مكة وجدة',
                        'madinah' => 'المدينة المنورة',
                        'qassim' => 'القصيم',
                        'southern' => 'المنطقة الجنوبية',
                        'northern' => 'المنطقة الشمالية',
                    ]),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDealerApplications::route('/'),
            'edit' => Pages\EditDealerApplication::route('/{record}/edit'),
            'view' => Pages\ViewDealerApplication::route('/{record}'),
        ];
    }
}
