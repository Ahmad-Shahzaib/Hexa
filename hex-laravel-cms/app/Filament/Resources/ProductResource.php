<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProductResource\Pages;
use App\Models\Product;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;

class ProductResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static ?string $navigationIcon = 'heroicon-o-bolt';

    protected static ?int $navigationSort = 2;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'المنتجات والكتالوج' : 'Products & Catalog';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المنتجات والمعدات' : 'Products';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'منتج' : 'Product';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المنتجات والمعدات' : 'Products';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission([
            'view_products',
            'create_products',
            'edit_products',
            'delete_products',
        ]);
    }

    public static function canView(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('view_products');
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasPermission('create_products');
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('edit_products');
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('delete_products');
    }

    public static function canDeleteAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('delete_products');
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        // Product Details Section Heading (Clear, user-friendly container)
                        Forms\Components\Section::make($isAr ? 'تفاصيل ومعلومات المنتج (Product Details)' : 'Product Details & Description')
                            ->description($isAr
                                ? 'أدخل هنا تفاصيل المنتج الأساسية: الاسم، النبذة الهندسية، الوصف الكامل، والمميزات باللغتين العربية والإنجليزية'
                                : 'Enter core product details: name, engineering overview, full description, and key features in both Arabic and English')
                            ->icon('heroicon-o-document-text')
                            ->schema([
                                Forms\Components\Tabs::make('ProductBilingualDetails')
                                    ->tabs([
                                        Forms\Components\Tabs\Tab::make('العربية')
                                            ->icon('heroicon-m-language')
                                            ->schema([
                                                Forms\Components\TextInput::make('name_ar')
                                                    ->label($isAr ? 'اسم المنتج بالعربية' : 'Product Name (Arabic)')
                                                    ->requiredWithout('name_en')
                                                    ->live(onBlur: true)
                                                    ->afterStateUpdated(function (?string $state, callable $set, callable $get, string $operation) {
                                                        if ($operation === 'create' && empty($get('slug')) && !empty($state)) {
                                                            $set('slug', \Illuminate\Support\Str::slug($state) ?: 'hex-product-' . \Illuminate\Support\Str::random(5));
                                                        }
                                                    })
                                                    ->maxLength(255),

                                                Forms\Components\Textarea::make('intro_ar')
                                                    ->label($isAr ? 'نبذة هندسية عن المنتج (عربي)' : 'Engineering Overview (Arabic)')
                                                    ->rows(3)
                                                    ->requiredWithout('intro_en'),

                                                Forms\Components\Textarea::make('description_ar')
                                                    ->label($isAr ? 'الوصف التفصيلي والاعتمادات (عربي)' : 'Detailed Description (Arabic)')
                                                    ->rows(4)
                                                    ->helperText($isAr ? 'وصف موسع للمشروع والمواصفات الفنية والاعتمادات الرسمية' : 'Comprehensive description of engineering specs and consultant approvals'),

                                                Forms\Components\Repeater::make('features_ar')
                                                    ->label($isAr ? 'المميزات والاعتمادات الهندسية بالعربية' : 'Certified Features & Benefits (Arabic)')
                                                    ->schema([
                                                        Forms\Components\TextInput::make('item')
                                                            ->label($isAr ? 'نقطة الميزة' : 'Feature Point')
                                                            ->required(),
                                                    ])
                                                    ->collapsible()
                                                    ->defaultItems(0),

                                                Forms\Components\TextInput::make('video_title_ar')
                                                    ->label($isAr ? 'عنوان الفيديو التوضيحي بالعربية' : 'Demo Video Title (Arabic)')
                                                    ->placeholder($isAr ? 'مثال: اختبار الأداء وتدفق الهواء والعزل الصوتي' : 'e.g. Acoustic Noise & Airflow Test'),
                                            ]),

                                        Forms\Components\Tabs\Tab::make('English')
                                            ->icon('heroicon-m-globe-alt')
                                            ->schema([
                                                Forms\Components\TextInput::make('name_en')
                                                    ->label($isAr ? 'اسم المنتج بالإنجليزية' : 'Product Name (English)')
                                                    ->requiredWithout('name_ar')
                                                    ->live(onBlur: true)
                                                    ->afterStateUpdated(function (?string $state, callable $set, callable $get, string $operation) {
                                                        if ($operation === 'create' && empty($get('slug')) && !empty($state)) {
                                                            $set('slug', \Illuminate\Support\Str::slug($state));
                                                        }
                                                    })
                                                    ->maxLength(255),

                                                Forms\Components\Textarea::make('intro_en')
                                                    ->label($isAr ? 'نبذة هندسية عن المنتج (إنجليزي)' : 'Engineering Overview (English)')
                                                    ->rows(3)
                                                    ->requiredWithout('intro_ar'),

                                                Forms\Components\Textarea::make('description_en')
                                                    ->label($isAr ? 'الوصف التفصيلي والاعتمادات (إنجليزي)' : 'Detailed Description (English)')
                                                    ->rows(4)
                                                    ->helperText($isAr ? 'وصف موسع باللغة الإنجليزية' : 'Comprehensive description in English'),

                                                Forms\Components\Repeater::make('features_en')
                                                    ->label($isAr ? 'المميزات والاعتمادات الهندسية بالإنجليزية' : 'Certified Features & Benefits (English)')
                                                    ->schema([
                                                        Forms\Components\TextInput::make('item')
                                                            ->label($isAr ? 'نقطة الميزة' : 'Feature Point')
                                                            ->required(),
                                                    ])
                                                    ->collapsible()
                                                    ->defaultItems(0),

                                                Forms\Components\TextInput::make('video_title_en')
                                                    ->label($isAr ? 'عنوان الفيديو التوضيحي بالإنجليزية' : 'Demo Video Title (English)')
                                                    ->placeholder('e.g. Acoustic Noise & Airflow Test'),
                                            ]),
                                    ])
                                    ->columnSpanFull(),
                            ]),

                        // Technical Specifications
                        Forms\Components\Section::make($isAr ? 'المواصفات الفنية المعتمدة (Technical Specifications)' : 'Technical Specifications')
                            ->description($isAr ? 'جدول المقاييس الفنية والقدرات التشغيلية (تدفق الهواء CFM، مستوى الصوت dB، الأبعاد، كفاءة الطاقة)' : 'Technical parameters table (CFM airflow, sound dB, dimensions, energy rating)')
                            ->icon('heroicon-o-table-cells')
                            ->schema([
                                Forms\Components\KeyValue::make('specs')
                                    ->label($isAr ? 'المواصفات التقنية' : 'Technical Specifications Table')
                                    ->keyLabel($isAr ? 'المعيار (مثل: Airflow Capacity, Noise Level)' : 'Parameter (e.g. Airflow Capacity, Noise Level)')
                                    ->valueLabel($isAr ? 'القيمة (مثل: 600 CFM)' : 'Value (e.g. 600 CFM)')
                                    ->reorderable(),
                            ]),

                        // Product Models & Variants
                        Forms\Components\Section::make($isAr ? 'الموديلات والفئات المتوفرة (Available Models & Variants)' : 'Product Models & Variants')
                            ->description($isAr ? 'إضافة موديلات وأقطار وقدرات مختلفة لنفس المنتج (مثل AHS 90, AHS 120) تتيح للمستخدم التبديل بينها في صفحة المنتج' : 'Define sub-models, capacities (CFM), and ideal applications available for this product')
                            ->icon('heroicon-o-cube')
                            ->schema([
                                Forms\Components\Repeater::make('models')
                                    ->label($isAr ? 'قائمة الموديلات والفئات' : 'Models List')
                                    ->schema([
                                        Forms\Components\Grid::make(3)
                                            ->schema([
                                                Forms\Components\TextInput::make('model_code')
                                                    ->label($isAr ? 'رمز الموديل' : 'Model Code')
                                                    ->placeholder('AHS90')
                                                    ->required(),

                                                Forms\Components\TextInput::make('name_ar')
                                                    ->label($isAr ? 'اسم الموديل (عربي)' : 'Model Name (Arabic)')
                                                    ->placeholder('مروحة HEX موديل AHS90 (فائقة الهدوء)')
                                                    ->required(),

                                                Forms\Components\TextInput::make('name_en')
                                                    ->label($isAr ? 'اسم الموديل (إنجليزي)' : 'Model Name (English)')
                                                    ->placeholder('HEX FAN AHS 90 (ABS Ultra Quiet)')
                                                    ->required(),
                                            ]),

                                        Forms\Components\Grid::make(3)
                                            ->schema([
                                                Forms\Components\TextInput::make('capacity')
                                                    ->label($isAr ? 'سعة وتدفق الهواء (Capacity / CFM)' : 'Airflow Capacity (CFM / m³/h)')
                                                    ->placeholder('92 CFM (156 m³/h)'),

                                                Forms\Components\TextInput::make('ideal_for_ar')
                                                    ->label($isAr ? 'الاستخدام والتطبيق المثالي (عربي)' : 'Ideal Application (Arabic)')
                                                    ->placeholder('صالحة لدورة مياه بمقاس 1.5 × 2 متر'),

                                                Forms\Components\TextInput::make('ideal_for_en')
                                                    ->label($isAr ? 'الاستخدام والتطبيق المثالي (إنجليزي)' : 'Ideal Application (English)')
                                                    ->placeholder('Compact unit tailored for small powder rooms (1.5 × 2m)'),
                                            ]),

                                        Forms\Components\KeyValue::make('specs')
                                            ->label($isAr ? 'المواصفات الفنية الخاصة بهذا الموديل (Airflow, Duct Outlet, Cutout...)' : 'Model Specific Specs')
                                            ->keyLabel($isAr ? 'المعيار' : 'Spec')
                                            ->valueLabel($isAr ? 'القيمة' : 'Value'),
                                    ])
                                    ->collapsible()
                                    ->defaultItems(0)
                                    ->itemLabel(fn (array $state): ?string => ($state['model_code'] ?? '') . ' - ' . ($state['name_ar'] ?? $state['name_en'] ?? 'Model Variant')),
                            ]),

                        // Videos & Demos
                        Forms\Components\Section::make($isAr ? 'الفيديوهات المضمنة وشروحات الاختبار' : 'Embedded Videos & Engineering Demos')
                            ->description($isAr ? 'رفع ملفات فيديو أو إضافة روابط لشروحات واختبارات الأداء الميداني' : 'Upload product test videos or link YouTube/Vimeo demonstrations')
                            ->icon('heroicon-o-video-camera')
                            ->schema([
                                Forms\Components\FileUpload::make('video_file')
                                    ->label($isAr ? 'رفع ملف فيديو مباشر من جهازك (MP4, MOV, WebM)' : 'Upload Video File (MP4, MOV, WebM)')
                                    ->disk('public')
                                    ->directory('products/videos')
                                    ->visibility('public')
                                    ->maxSize(102400)
                                    ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/quicktime'])
                                    ->helperText($isAr ? 'ارفع ملف فيديو مباشرة (الحد الأقصى 100 ميغابايت)' : 'Upload MP4 or WebM video file (max 100MB)'),

                                Forms\Components\TextInput::make('video_url')
                                    ->label($isAr ? 'أو رابط فيديو خارجي (YouTube / Vimeo / MP4 URL)' : 'Or External Video Link (YouTube / Vimeo / MP4 URL)')
                                    ->placeholder('https://www.youtube.com/watch?v=...')
                                    ->url(),

                                Forms\Components\Repeater::make('videos')
                                    ->label($isAr ? 'قائمة الفيديوهات الهندسية الإضافية' : 'Additional Engineering Videos')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_ar')
                                            ->label($isAr ? 'عنوان الفيديو (عربي)' : 'Title (Arabic)')
                                            ->required(),
                                        Forms\Components\TextInput::make('title_en')
                                            ->label($isAr ? 'عنوان الفيديو (إنجليزي)' : 'Title (English)')
                                            ->required(),
                                        Forms\Components\TextInput::make('description_ar')
                                            ->label($isAr ? 'نبذة عن الفيديو (عربي)' : 'Video Description (Arabic)')
                                            ->placeholder('اختبار وتوثيق الأداء وجودة التشغيل المعتمدة'),
                                        Forms\Components\TextInput::make('description_en')
                                            ->label($isAr ? 'نبذة عن الفيديو (إنجليزي)' : 'Video Description (English)')
                                            ->placeholder('Engineering performance verification demonstration'),
                                        Forms\Components\FileUpload::make('file')
                                            ->label($isAr ? 'رفع ملف فيديو' : 'Upload Video File')
                                            ->disk('public')
                                            ->directory('products/videos')
                                            ->visibility('public')
                                            ->maxSize(102400)
                                            ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/quicktime']),
                                        Forms\Components\TextInput::make('url')
                                            ->label($isAr ? 'أو رابط الفيديو' : 'Or Video URL')
                                            ->url(),
                                        Forms\Components\TextInput::make('duration')
                                            ->label($isAr ? 'المدة الزمنية (مثال: 2:45)' : 'Duration (e.g. 2:45)')
                                            ->default('2:45'),
                                    ])
                                    ->columns(2)
                                    ->collapsible()
                                    ->defaultItems(0),
                            ]),

                        // Downloadable Resources & Technical Certs
                        Forms\Components\Section::make($isAr ? 'الملفات القابلة للتحميل وشهادات الاعتماد' : 'Downloadable Resources & Technical Certificates')
                            ->description($isAr ? 'إرفاق ملفات PDF، شهادات الجودة SASO، ومخططات CAD القابلة للتحميل' : 'Attach technical datasheets, SASO compliance certificates, and CAD drawings')
                            ->icon('heroicon-o-arrow-down-tray')
                            ->schema([
                                Forms\Components\Repeater::make('downloadable_resources')
                                    ->label($isAr ? 'قائمة الملفات والشهادات القابلة للتنزيل' : 'Downloadable Technical Documents & Certs')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_ar')
                                            ->label($isAr ? 'اسم الملف (عربي)' : 'Document Title (Arabic)')
                                            ->placeholder($isAr ? 'مثال: كتالوج المواصفات الفنية المعتمدة' : 'e.g. Certified Technical Datasheet')
                                            ->required(),
                                        Forms\Components\TextInput::make('title_en')
                                            ->label($isAr ? 'اسم الملف (إنجليزي)' : 'Document Title (English)')
                                            ->placeholder('e.g. Certified Technical Datasheet')
                                            ->required(),

                                        Forms\Components\FileUpload::make('file_upload')
                                            ->label($isAr ? 'رفع الملف مباشرة من جهازك (PDF, DOCX, ZIP, CAD, XLSX)' : 'Upload File Directly (PDF, DOCX, ZIP, CAD, XLSX)')
                                            ->disk('public')
                                            ->directory('products/documents')
                                            ->visibility('public')
                                            ->preserveFilenames()
                                            ->maxSize(51200)
                                            ->acceptedFileTypes([
                                                'application/pdf',
                                                'application/msword',
                                                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                                                'application/vnd.ms-excel',
                                                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                                                'application/zip',
                                                'application/x-zip-compressed',
                                                'application/octet-stream',
                                                'image/vnd.dwg',
                                                'application/acad',
                                            ]),

                                        Forms\Components\TextInput::make('file_url')
                                            ->label($isAr ? 'أو رابط ملف خارجي / مسار مباشر' : 'Or External File URL / Path')
                                            ->placeholder('/downloads/datasheet.pdf'),

                                        Forms\Components\Select::make('file_type')
                                            ->label($isAr ? 'صيغة الملف' : 'File Format')
                                            ->options([
                                                'PDF' => 'PDF Document (.pdf)',
                                                'DOC' => 'Word Document (.docx / .doc)',
                                                'CAD' => 'AutoCAD / BIM (.dwg / .rvt)',
                                                'ZIP' => 'Archive (.zip)',
                                                'XLS' => 'Excel Sheet (.xlsx / .xls)',
                                            ])
                                            ->default('PDF')
                                            ->required(),

                                        Forms\Components\TextInput::make('file_size')
                                            ->label($isAr ? 'حجم الملف' : 'File Size')
                                            ->placeholder('e.g. 2.4 MB')
                                            ->default('2.4 MB'),

                                        Forms\Components\Select::make('category')
                                            ->label($isAr ? 'تصنيف المستند' : 'Document Category')
                                            ->options([
                                                'datasheet' => $isAr ? 'كتالوج ومواصفات (Datasheet)' : 'Datasheet',
                                                'certificate' => $isAr ? 'شهادة اعتماد SASO / SBC' : 'SASO / SBC Certificate',
                                                'manual' => $isAr ? 'دليل التركيب والتشغيل' : 'Installation Manual',
                                                'cad' => $isAr ? 'مخططات هندسية CAD / BIM' : 'CAD / BIM Drawings',
                                            ])
                                            ->default('datasheet')
                                            ->required(),

                                        Forms\Components\TextInput::make('badge_ar')
                                            ->label($isAr ? 'شارة الاعتماد (عربي)' : 'Badge Label (Arabic)')
                                            ->placeholder('مطابق لكود SBC 501')
                                            ->default('مطابق لكود SBC 501'),

                                        Forms\Components\TextInput::make('badge_en')
                                            ->label($isAr ? 'شارة الاعتماد (إنجليزي)' : 'Badge Label (English)')
                                            ->placeholder('SBC 501 Compliant')
                                            ->default('SBC 501 Compliant'),
                                    ])
                                    ->columns(2)
                                    ->collapsible()
                                    ->defaultItems(0),
                            ]),
                    ])->columnSpan(['lg' => 2]),

                // Sidebar Group: Categorization, Identifiers, Images
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'التصنيف والمعرفات' : 'Category & Identifiers')
                            ->icon('heroicon-o-tag')
                            ->schema([
                                Forms\Components\Select::make('category_id')
                                    ->label($isAr ? 'القسم / التصنيف' : 'Category')
                                    ->relationship('category', 'name')
                                    ->required()
                                    ->searchable()
                                    ->preload(),

                                Forms\Components\TextInput::make('slug')
                                    ->label($isAr ? 'المعرّف اللطيف (Slug)' : 'Slug')
                                    ->required()
                                    ->unique(ignoreRecord: true)
                                    ->maxLength(255),

                                Forms\Components\TextInput::make('tag')
                                    ->label($isAr ? 'رمز الموديل / السلسلة' : 'Model / Series Tag')
                                    ->required()
                                    ->placeholder($isAr ? 'مثال: FAN-PRO-200' : 'e.g. FAN-PRO-200')
                                    ->maxLength(100),

                                Forms\Components\Toggle::make('verified')
                                    ->label($isAr ? 'معتمد وفق SASO / SBC 501' : 'SASO / SBC 501 Verified')
                                    ->default(true),

                                Forms\Components\TextInput::make('sort_order')
                                    ->label($isAr ? 'ترتيب الظهور' : 'Sort Order')
                                    ->numeric()
                                    ->default(0),

                                Forms\Components\TextInput::make('source_url')
                                    ->label($isAr ? 'رابط الكتالوج أو المواصفات' : 'Spec Sheet Link')
                                    ->url(),
                            ]),

                        Forms\Components\Section::make($isAr ? 'الوسائط والصور' : 'Media & Photos')
                            ->icon('heroicon-o-photo')
                            ->schema([
                                Forms\Components\FileUpload::make('image_upload')
                                    ->label($isAr ? 'رفع صورة المنتج الرئيسية' : 'Upload Primary Photo')
                                    ->image()
                                    ->disk('public')
                                    ->directory('products/images')
                                    ->visibility('public')
                                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
                                    ->maxSize(10240)
                                    ->helperText($isAr ? 'الصورة الرئيسية للمنتج (الحد الأقصى 10 ميغابايت)' : 'Primary product photo (max 10MB)'),

                                Forms\Components\TextInput::make('image')
                                    ->label($isAr ? 'أو مسار الصورة الافتراضية' : 'Or Image Path')
                                    ->placeholder('/assets/ventilation.webp'),

                                Forms\Components\FileUpload::make('gallery')
                                    ->label($isAr ? 'معرض صور إضافية للمنتج' : 'Product Image Gallery')
                                    ->image()
                                    ->multiple()
                                    ->reorderable()
                                    ->disk('public')
                                    ->directory('products/gallery')
                                    ->visibility('public')
                                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
                                    ->maxSize(10240),
                            ]),
                    ])->columnSpan(['lg' => 1]),
            ])->columns(3);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('image')
                    ->label($isAr ? 'الصورة' : 'Visual')
                    ->circular(false),

                Tables\Columns\TextColumn::make('name')
                    ->label($isAr ? 'اسم المنتج' : 'Product Name')
                    ->formatStateUsing(fn ($record) => $record->getTranslation('name', app()->getLocale(), false) ?: ($record->name_en ?? $record->name_ar ?? ''))
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('slug')
                    ->label($isAr ? 'المعرّف ورابط الصفحة' : 'Slug / Page URL')
                    ->description(fn ($record) => '/products/' . $record->slug)
                    ->color('secondary')
                    ->searchable()
                    ->sortable(),

                Tables\Columns\TextColumn::make('category.name')
                    ->label($isAr ? 'القسم' : 'Category')
                    ->badge()
                    ->color('primary')
                    ->sortable(),

                Tables\Columns\TextColumn::make('tag')
                    ->label($isAr ? 'الرمز' : 'Tag / Code')
                    ->searchable()
                    ->badge()
                    ->color('secondary'),

                Tables\Columns\IconColumn::make('verified')
                    ->label($isAr ? 'مطابق للكود' : 'SBC Compliant')
                    ->boolean(),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label($isAr ? 'الترتيب' : 'Order')
                    ->sortable(),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label($isAr ? 'تاريخ التحديث' : 'Updated')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category')
                    ->relationship('category', 'name')
                    ->label($isAr ? 'تصفية حسب القسم' : 'Filter by Category'),
                Tables\Filters\TernaryFilter::make('verified')
                    ->label($isAr ? 'المنتجات المعتمدة' : 'Verified Products'),
            ])
            ->actions([
                Tables\Actions\Action::make('view_live')
                    ->label($isAr ? 'معاينة في الموقع' : 'View Live')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('success')
                    ->tooltip(fn ($record) => \App\Support\CmsPreviewMapper::frontendUrl() . '/products/' . $record->slug)
                    ->url(fn ($record) => \App\Support\CmsPreviewMapper::frontendUrl() . '/products/' . $record->slug)
                    ->openUrlInNewTab()
                    ->visible(fn (): bool => (bool) auth()->user()?->hasAnyPermission(['view_products', 'edit_products'])),

                Tables\Actions\ViewAction::make()
                    ->label($isAr ? 'عرض' : 'View')
                    ->mutateRecordDataUsing(fn (array $data, Product $record): array => static::fillBilingualData($record, $data))
                    ->visible(fn (Product $record): bool => static::canView($record)),

                Tables\Actions\EditAction::make()
                    ->label($isAr ? 'تفاصيل المنتج' : 'Product Details')
                    ->icon('heroicon-o-pencil-square')
                    ->visible(fn (Product $record): bool => static::canEdit($record)),

                Tables\Actions\DeleteAction::make()
                    ->visible(fn (Product $record): bool => static::canDelete($record)),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make()
                        ->visible(fn (): bool => static::canDeleteAny()),
                ]),
            ])
            ->recordUrl(fn (Product $record): ?string => (static::hasPage('edit') && static::canEdit($record)) 
                ? static::getUrl('edit', ['record' => $record]) 
                : ((static::hasPage('view') && static::canView($record)) ? static::getUrl('view', ['record' => $record]) : null))
            ->recordAction(fn (Product $record): ?string => static::canEdit($record) 
                ? null 
                : (static::canView($record) ? 'view' : null))
            ->defaultSort('sort_order', 'asc');
    }

    public static function fillBilingualData(Product $record, array $data): array
    {
        $data['name_ar'] = $record->getTranslation('name', 'ar', false) ?: '';
        $data['name_en'] = $record->getTranslation('name', 'en', false) ?: '';
        $data['intro_ar'] = $record->getTranslation('intro', 'ar', false) ?: '';
        $data['intro_en'] = $record->getTranslation('intro', 'en', false) ?: '';
        $data['description_ar'] = $record->getTranslation('description', 'ar', false) ?: '';
        $data['description_en'] = $record->getTranslation('description', 'en', false) ?: '';
        $data['video_title_ar'] = $record->getTranslation('video_title', 'ar', false) ?: '';
        $data['video_title_en'] = $record->getTranslation('video_title', 'en', false) ?: '';

        $rawFeatures = $record->features;
        $arFeatures = [];
        $enFeatures = [];

        if (is_array($rawFeatures)) {
            if (isset($rawFeatures['ar']) && is_array($rawFeatures['ar'])) {
                foreach ($rawFeatures['ar'] as $item) {
                    $arFeatures[] = ['item' => is_array($item) ? ($item['item'] ?? '') : (string) $item];
                }
            }
            if (isset($rawFeatures['en']) && is_array($rawFeatures['en'])) {
                foreach ($rawFeatures['en'] as $item) {
                    $enFeatures[] = ['item' => is_array($item) ? ($item['item'] ?? '') : (string) $item];
                }
            }
            if (empty($arFeatures) && empty($enFeatures)) {
                foreach ($rawFeatures as $item) {
                    $val = is_array($item) ? ($item['item'] ?? '') : (string) $item;
                    $arFeatures[] = ['item' => $val];
                    $enFeatures[] = ['item' => $val];
                }
            }
        }

        $data['features_ar'] = $arFeatures;
        $data['features_en'] = $enFeatures;

        return $data;
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProducts::route('/'),
            'create' => Pages\CreateProduct::route('/create'),
            'edit' => Pages\EditProduct::route('/{record}/edit'),
        ];
    }
}
