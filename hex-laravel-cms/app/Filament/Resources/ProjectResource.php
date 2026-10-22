<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectResource\Pages;
use App\Models\Project;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Concerns\Translatable;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ProjectResource extends Resource
{
    use Translatable;

    protected static ?string $model = Project::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-office-2';

    protected static ?int $navigationSort = 1;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'المشاريع والاعتمادات' : 'Projects & Accreditations';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المشاريع المنفذة' : 'Projects';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'مشروع' : 'Project';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المشاريع والاعتمادات' : 'Projects';
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Section::make($isAr ? 'مواصفات المشروع' : 'Project Specification')
                    ->schema([
                        Forms\Components\TextInput::make('title')
                            ->label($isAr ? 'عنوان المشروع' : 'Project Title')
                            ->required()
                            ->maxLength(255),

                        Forms\Components\TextInput::make('slug')
                            ->label($isAr ? 'المعرّف اللطيف (Slug)' : 'Slug')
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->maxLength(255),

                        Forms\Components\Select::make('sector_tag')
                            ->label($isAr ? 'قطاع المشروع' : 'Sector')
                            ->options($isAr ? [
                                'RESIDENTIAL' => 'سكني فاخر (Residential)',
                                'COMMERCIAL' => 'تجاري ومطاعم (Commercial)',
                                'HEAVY INDUSTRIAL' => 'صناعي ثقيل ومستودعات (Heavy Industrial)',
                                'HOSPITALITY' => 'فندقة وبنية تحتية (Hospitality)',
                            ] : [
                                'RESIDENTIAL' => 'Residential',
                                'COMMERCIAL' => 'Commercial',
                                'HEAVY INDUSTRIAL' => 'Heavy Industrial',
                                'HOSPITALITY' => 'Hospitality',
                            ])
                            ->required(),

                        Forms\Components\TextInput::make('client_name')
                            ->label($isAr ? 'الجهة المالكة / العميل' : 'Client / Developer Entity')
                            ->placeholder($isAr ? 'مثال: Red Sea Global, ROSHN, NEOM' : 'e.g. Red Sea Global, ROSHN, NEOM')
                            ->maxLength(255),

                        Forms\Components\Textarea::make('description')
                            ->label($isAr ? 'الوصف الهندسي للمشروع' : 'Engineering Project Description')
                            ->rows(4)
                            ->required(),

                        Forms\Components\TextInput::make('image')
                            ->label($isAr ? 'مسار صورة المشروع' : 'Project Visual / Showcase URL')
                            ->default('/assets/project-residential.webp')
                            ->helperText($isAr ? 'مسار الصورة بصيغة WebP أو رابط' : 'WebP image path or asset URL'),

                        Forms\Components\TextInput::make('sort_order')
                            ->label($isAr ? 'ترتيب الظهور' : 'Sort Order')
                            ->numeric()
                            ->default(0),

                        Forms\Components\Toggle::make('is_featured')
                            ->label($isAr ? 'مشروع مميز' : 'Featured Project')
                            ->default(true),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('image')
                    ->label($isAr ? 'الصورة' : 'Showcase'),

                Tables\Columns\TextColumn::make('title')
                    ->label($isAr ? 'العنوان' : 'Title')
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('sector_tag')
                    ->label($isAr ? 'القطاع' : 'Sector')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'RESIDENTIAL' => 'success',
                        'COMMERCIAL' => 'info',
                        'HEAVY INDUSTRIAL' => 'warning',
                        'HOSPITALITY' => 'danger',
                        default => 'gray',
                    })
                    ->sortable(),

                Tables\Columns\TextColumn::make('client_name')
                    ->label($isAr ? 'العميل' : 'Client')
                    ->searchable(),

                Tables\Columns\IconColumn::make('is_featured')
                    ->label($isAr ? 'مميز' : 'Featured')
                    ->boolean(),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label($isAr ? 'الترتيب' : 'Order')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('sector_tag')
                    ->label($isAr ? 'تصفية حسب القطاع' : 'Sector Filter')
                    ->options($isAr ? [
                        'RESIDENTIAL' => 'سكني',
                        'COMMERCIAL' => 'تجاري',
                        'HEAVY INDUSTRIAL' => 'صناعي ثقيل',
                        'HOSPITALITY' => 'فندقة',
                    ] : [
                        'RESIDENTIAL' => 'Residential',
                        'COMMERCIAL' => 'Commercial',
                        'HEAVY INDUSTRIAL' => 'Heavy Industrial',
                        'HOSPITALITY' => 'Hospitality',
                    ]),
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
            'index' => Pages\ListProjects::route('/'),
            'create' => Pages\CreateProject::route('/create'),
            'edit' => Pages\EditProject::route('/{record}/edit'),
        ];
    }
}
