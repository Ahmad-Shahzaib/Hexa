<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CategoryResource\Pages;
use App\Models\Category;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;

class CategoryResource extends Resource
{
    protected static ?string $model = Category::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    protected static ?int $navigationSort = 1;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'المنتجات والكتالوج' : 'Products & Catalog';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الأقسام والتصنيفات' : 'Categories';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'قسم' : 'Category';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الأقسام والتصنيفات' : 'Categories';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_categories');
    }

    public static function canView(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_categories');
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_categories');
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_categories');
    }

    public static function canDeleteAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_categories');
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Section::make($isAr ? 'تفاصيل القسم' : 'Category Details')
                    ->description($isAr
                        ? 'أدخل اسم القسم بالعربية والإنجليزية من خلال علامتي التبويب. المعرّف والأيقونة والترتيب مشتركة بين اللغتين.'
                        : 'Enter the category name in Arabic and English using the tabs. Slug, icon, and order are shared.')
                    ->schema([
                        Forms\Components\Tabs::make('category-name-languages')
                            ->tabs([
                                Forms\Components\Tabs\Tab::make('العربية')
                                    ->icon('heroicon-o-language')
                                    ->schema([
                                        Forms\Components\TextInput::make('name_ar')
                                            ->label('اسم القسم بالعربية')
                                            ->requiredWithout('name_en')
                                            ->live(onBlur: true)
                                            ->afterStateUpdated(function (?string $state, callable $set, callable $get, string $operation) {
                                                if ($operation === 'create' && empty($get('slug')) && !empty($state)) {
                                                    $set('slug', \Illuminate\Support\Str::slug($state) ?: 'cat-' . \Illuminate\Support\Str::random(5));
                                                }
                                            })
                                            ->maxLength(255),
                                    ]),
                                Forms\Components\Tabs\Tab::make('English')
                                    ->icon('heroicon-o-globe-alt')
                                    ->schema([
                                        Forms\Components\TextInput::make('name_en')
                                            ->label('Category name in English')
                                            ->requiredWithout('name_ar')
                                            ->live(onBlur: true)
                                            ->afterStateUpdated(function (?string $state, callable $set, callable $get, string $operation) {
                                                if ($operation === 'create' && empty($get('slug')) && !empty($state)) {
                                                    $set('slug', \Illuminate\Support\Str::slug($state));
                                                }
                                            })
                                            ->maxLength(255),
                                    ]),
                            ])
                            ->columnSpanFull(),

                        Forms\Components\TextInput::make('slug')
                            ->label($isAr ? 'المعرّف اللطيف (Slug)' : 'Slug')
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->maxLength(255),

                        Forms\Components\TextInput::make('icon')
                            ->label($isAr ? 'معرّف الأيقونة' : 'Icon Identifier')
                            ->default('category')
                            ->helperText($isAr ? 'مثال: water_drop, air, soup_kitchen, roof_fan' : 'e.g. water_drop, air, soup_kitchen, roof_fan'),

                        Forms\Components\TextInput::make('sort_order')
                            ->label($isAr ? 'ترتيب الظهور' : 'Sort Order')
                            ->numeric()
                            ->default(0),

                        Forms\Components\Toggle::make('is_active')
                            ->label($isAr ? 'الحالة نشطة' : 'Active Status')
                            ->default(true),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label($isAr ? 'الاسم' : 'Name')
                    ->searchable()
                    ->sortable(),

                Tables\Columns\TextColumn::make('slug')
                    ->label($isAr ? 'المعرّف' : 'Slug')
                    ->searchable(),

                Tables\Columns\TextColumn::make('icon')
                    ->label($isAr ? 'الأيقونة' : 'Icon')
                    ->badge()
                    ->color('secondary'),

                Tables\Columns\TextColumn::make('products_count')
                    ->label($isAr ? 'المنتجات' : 'Products')
                    ->counts('products')
                    ->sortable(),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label($isAr ? 'الترتيب' : 'Order')
                    ->sortable(),

                Tables\Columns\IconColumn::make('is_active')
                    ->label($isAr ? 'نشط' : 'Active')
                    ->boolean(),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label($isAr ? 'تاريخ التحديث' : 'Updated')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\TernaryFilter::make('is_active')
                    ->label($isAr ? 'النشطة فقط' : 'Active Only'),
            ])
            ->actions([
                Tables\Actions\EditAction::make()
                    ->visible(fn (Category $record): bool => static::canEdit($record)),
                Tables\Actions\DeleteAction::make()
                    ->visible(fn (Category $record): bool => static::canDelete($record)),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make()
                        ->visible(fn (): bool => static::canDeleteAny()),
                ]),
            ])
            ->defaultSort('sort_order', 'asc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListCategories::route('/'),
            'create' => Pages\CreateCategory::route('/create'),
            'edit' => Pages\EditCategory::route('/{record}/edit'),
        ];
    }
}
