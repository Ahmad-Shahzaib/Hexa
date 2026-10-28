<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProductResource\Pages;
use App\Models\Product;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Concerns\Translatable;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ProductResource extends Resource
{
    use Translatable;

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

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'المعلومات الأساسية' : 'Core Information')
                            ->schema([
                                Forms\Components\Select::make('category_id')
                                    ->label($isAr ? 'القسم / التصنيف' : 'Category')
                                    ->relationship('category', 'name')
                                    ->required()
                                    ->searchable()
                                    ->preload(),

                                Forms\Components\TextInput::make('name')
                                    ->label($isAr ? 'اسم المنتج' : 'Product Name')
                                    ->required()
                                    ->maxLength(255),

                                Forms\Components\TextInput::make('slug')
                                    ->label($isAr ? 'المعرّف اللطيف (Slug)' : 'Slug')
                                    ->required()
                                    ->unique(ignoreRecord: true)
                                    ->maxLength(255),

                                Forms\Components\TextInput::make('tag')
                                    ->label($isAr ? 'رمز الموديل / السلسلة' : 'Model / Series Tag')
                                    ->required()
                                    ->placeholder($isAr ? 'مثال: HEX FAN PRO 200' : 'e.g. HEX FAN PRO 200')
                                    ->maxLength(100),

                                Forms\Components\Textarea::make('intro')
                                    ->label($isAr ? 'نبذة هندسية عن المنتج' : 'Engineering Overview / Intro')
                                    ->rows(3)
                                    ->required(),
                            ])->columns(2),

                        Forms\Components\Section::make($isAr ? 'المواصفات الفنية والمميزات' : 'Engineering Specifications & Features')
                            ->schema([
                                Forms\Components\KeyValue::make('specs')
                                    ->label($isAr ? 'المواصفات التقنية' : 'Technical Specifications')
                                    ->keyLabel($isAr ? 'المعيار (مثال: تدفق الهواء، الضجيج)' : 'Spec Parameter (e.g. Airflow CFM, Noise dB)')
                                    ->valueLabel($isAr ? 'القيمة (مثال: 600 CFM، < 26 dB)' : 'Value (e.g. 600 CFM, < 26 dB)')
                                    ->reorderable(),

                                Forms\Components\Repeater::make('features')
                                    ->label($isAr ? 'المميزات والاعتمادات' : 'Certified Features & Benefits')
                                    ->schema([
                                        Forms\Components\TextInput::make('item')
                                            ->label($isAr ? 'نقطة الميزة' : 'Feature Bullet')
                                            ->required(),
                                    ])
                                    ->collapsible()
                                    ->defaultItems(2),
                            ]),

                        Forms\Components\Section::make($isAr ? 'الفيديوهات المضمنة وشروحات الاختبار' : 'Embedded Videos & Engineering Demos')
                            ->schema([
                                Forms\Components\FileUpload::make('video_file')
                                    ->label($isAr ? 'رفع ملف فيديو مباشر من جهازك (MP4, MOV, WebM)' : 'Upload Video File From Device (MP4, MOV, WebM)')
                                    ->disk('public')
                                    ->directory('products/videos')
                                    ->visibility('public')
                                    ->maxSize(102400)
                                    ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/quicktime'])
                                    ->helperText($isAr ? 'ارفع ملف فيديو مباشرة بصيغة MP4 أو WebM (الحد الأقصى 100 ميغابايت)' : 'Upload MP4 or WebM video file (max 100MB)'),

                                Forms\Components\TextInput::make('video_url')
                                    ->label($isAr ? 'أو رابط فيديو خارجي (YouTube / Vimeo / MP4 URL)' : 'Or External Video Link (YouTube / Vimeo / MP4 URL)')
                                    ->placeholder('https://www.youtube.com/watch?v=...')
                                    ->url()
                                    ->helperText($isAr ? 'يدعم روابط YouTube و Vimeo أو روابط البث المباشرة' : 'Supports YouTube, Vimeo or external video links'),

                                Forms\Components\TextInput::make('video_title')
                                    ->label($isAr ? 'عنوان الفيديو التوضيحي' : 'Video Title / Demo Label')
                                    ->placeholder($isAr ? 'مثال: اختبار الأداء وتدفق الهواء والعزل الصوتي' : 'e.g. Acoustic Noise & Airflow Smoke Test'),

                                Forms\Components\Repeater::make('videos')
                                    ->label($isAr ? 'قائمة الفيديوهات الهندسية الإضافية (رفع أو روابط)' : 'Additional Engineering Videos (Upload or Link)')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_ar')
                                            ->label($isAr ? 'عنوان الفيديو (عربي)' : 'Title (Arabic)')
                                            ->required(),
                                        Forms\Components\TextInput::make('title_en')
                                            ->label($isAr ? 'عنوان الفيديو (إنجليزي)' : 'Title (English)')
                                            ->required(),
                                        Forms\Components\FileUpload::make('file')
                                            ->label($isAr ? 'رفع ملف فيديو (MP4 / WebM)' : 'Upload Video File (MP4 / WebM)')
                                            ->disk('public')
                                            ->directory('products/videos')
                                            ->visibility('public')
                                            ->maxSize(102400)
                                            ->acceptedFileTypes(['video/mp4', 'video/webm', 'video/quicktime']),
                                        Forms\Components\TextInput::make('url')
                                            ->label($isAr ? 'أو رابط الفيديو' : 'Or Video URL')
                                            ->url(),
                                        Forms\Components\TextInput::make('duration')
                                            ->label($isAr ? 'المدة الزمنية (مثال: 3:45)' : 'Duration (e.g. 3:45)'),
                                    ])
                                    ->columns(2)
                                    ->collapsible()
                                    ->defaultItems(0),
                            ]),

                        Forms\Components\Section::make($isAr ? 'الملفات القابلة للتحميل وشهادات الاعتماد' : 'Downloadable Resources & Technical Certificates')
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
                                            ])
                                            ->helperText($isAr ? 'ارفع ملف PDF أو Word أو Excel أو AutoCAD مباشرة' : 'Upload PDF, DOCX, XLSX, or CAD files directly from computer'),

                                        Forms\Components\TextInput::make('file_url')
                                            ->label($isAr ? 'أو رابط ملف خارجي / مسار مباشر' : 'Or External File URL / Path')
                                            ->placeholder('/downloads/datasheet.pdf أو رابط خارجي')
                                            ->helperText($isAr ? 'اتركه فارغاً إذا قمت برفع ملف أعلاه' : 'Leave empty if you uploaded a file above'),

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
                                    ])
                                    ->columns(2)
                                    ->collapsible()
                                    ->defaultItems(0),
                            ]),
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'الوسائط والشارات' : 'Media & Badges')
                            ->schema([
                                Forms\Components\FileUpload::make('image')
                                    ->label($isAr ? 'رفع صورة المنتج الرئيسية (PNG, JPEG, WebP)' : 'Upload Primary Product Image (PNG, JPEG, WebP)')
                                    ->image()
                                    ->disk('public')
                                    ->directory('products/images')
                                    ->visibility('public')
                                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
                                    ->maxSize(10240)
                                    ->helperText($isAr ? 'الصورة الرئيسية للمنتج (الحد الأقصى 10 ميغابايت)' : 'Primary product photo (max 10MB)'),

                                Forms\Components\FileUpload::make('gallery')
                                    ->label($isAr ? 'معرض صور إضافية للمنتج (رفع صور متعددة)' : 'Product Image Gallery (Upload Multiple Images)')
                                    ->image()
                                    ->multiple()
                                    ->reorderable()
                                    ->disk('public')
                                    ->directory('products/gallery')
                                    ->visibility('public')
                                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
                                    ->maxSize(10240)
                                    ->helperText($isAr ? 'ارفع عدة صور تظهر كمصغرات بجانب الفيديو في المعرض' : 'Upload multiple photos displayed as thumbnails alongside the video'),

                                Forms\Components\TextInput::make('source_url')
                                    ->label($isAr ? 'رابط الكتالوج أو ملف المواصفات' : 'External Source / Spec Sheet Link')
                                    ->url(),

                                Forms\Components\Toggle::make('verified')
                                    ->label($isAr ? 'معتمد وفق SASO / SBC 501' : 'SASO / SBC 501 Verified')
                                    ->default(true),

                                Forms\Components\TextInput::make('sort_order')
                                    ->label($isAr ? 'ترتيب الظهور' : 'Sort Order')
                                    ->numeric()
                                    ->default(0),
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
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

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
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('sort_order', 'asc');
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
