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
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'الوسائط والشارات' : 'Media & Badges')
                            ->schema([
                                Forms\Components\TextInput::make('image')
                                    ->label($isAr ? 'مسار الصورة' : 'Visual Image Asset Path')
                                    ->default('/assets/ventilation.webp')
                                    ->helperText($isAr ? 'مسار محلي بصيغة WebP أو رابط' : 'Local WebP path or URL'),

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
