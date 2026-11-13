<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectResource\Pages;
use App\Models\Project;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class ProjectResource extends Resource
{
    protected static ?string $model = Project::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-office-2';

    protected static ?int $navigationSort = 2;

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
        return app()->getLocale() === 'ar' ? 'المشاريع المنفذة' : 'Projects';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['view_projects', 'manage_projects']);
    }

    public static function canView(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('view_projects');
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_projects');
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_projects');
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_projects');
    }

    public static function canDeleteAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_projects');
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        // Bilingual Arabic and English Tabs
                        Forms\Components\Tabs::make('ProjectDetails')
                            ->tabs([
                                Forms\Components\Tabs\Tab::make('arabic_content')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'المحتوى بالعربية (Arabic)' : 'Arabic Content')
                                    ->icon('heroicon-m-language')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_ar')
                                            ->label(fn () => app()->getLocale() === 'ar' ? 'عنوان المشروع بالعربية' : 'Project Title (Arabic)')
                                            ->placeholder(fn () => app()->getLocale() === 'ar' ? 'مجمعات الفلل السكنية والقصور الفاخرة' : 'e.g. مجمعات الفلل السكنية والقصور الفاخرة')
                                            ->requiredWithout('title_en')
                                            ->live(onBlur: true)
                                            ->afterStateUpdated(function (?string $state, \Filament\Forms\Set $set, \Filament\Forms\Get $get): void {
                                                if (blank($get('slug')) && filled($state)) {
                                                    $slug = \Illuminate\Support\Str::slug($state);
                                                    $set('slug', $slug !== '' ? $slug : 'project-' . time());
                                                }
                                            })
                                            ->maxLength(255),

                                        Forms\Components\Textarea::make('description_ar')
                                            ->label(fn () => app()->getLocale() === 'ar' ? 'الوصف الهندسي بالعربية' : 'Engineering Description (Arabic)')
                                            ->placeholder(fn () => app()->getLocale() === 'ar' ? 'تطبيق أنظمة التهوية والمضخات...' : 'Arabic description details...')
                                            ->rows(5)
                                            ->requiredWithout('description_en'),
                                    ]),

                                Forms\Components\Tabs\Tab::make('english_content')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'المحتوى بالإنجليزية (English)' : 'English Content')
                                    ->icon('heroicon-m-globe-alt')
                                    ->schema([
                                        Forms\Components\TextInput::make('title_en')
                                            ->label(fn () => app()->getLocale() === 'ar' ? 'عنوان المشروع بالإنجليزية' : 'Project Title in English')
                                            ->placeholder('Luxury Residential Compounds & Palace Estates')
                                            ->requiredWithout('title_ar')
                                            ->live(onBlur: true)
                                            ->afterStateUpdated(function (?string $state, \Filament\Forms\Set $set, \Filament\Forms\Get $get): void {
                                                if (blank($get('slug')) && filled($state)) {
                                                    $slug = \Illuminate\Support\Str::slug($state);
                                                    $set('slug', $slug !== '' ? $slug : 'project-' . time());
                                                }
                                            })
                                            ->maxLength(255),

                                        Forms\Components\Textarea::make('description_en')
                                            ->label(fn () => app()->getLocale() === 'ar' ? 'الوصف الهندسي بالإنجليزية' : 'Engineering Description in English')
                                            ->placeholder('Deployment of whisper-quiet concealed ventilation...')
                                            ->rows(5)
                                            ->requiredWithout('description_ar'),
                                    ]),
                            ]),

                        Forms\Components\Section::make(fn () => app()->getLocale() === 'ar' ? 'تصنيف ومواصفات المشروع' : 'Project Specifications')
                            ->schema([
                                Forms\Components\Grid::make(2)->schema([
                                    Forms\Components\TextInput::make('slug')
                                        ->label(fn () => app()->getLocale() === 'ar' ? 'المعرّف اللطيف (Slug)' : 'URL Slug')
                                        ->placeholder('luxury-residential-compounds')
                                        ->required()
                                        ->unique(ignoreRecord: true)
                                        ->maxLength(255),

                                    Forms\Components\Select::make('sector_tag')
                                        ->label(fn () => app()->getLocale() === 'ar' ? 'قطاع المشروع' : 'Sector')
                                        ->options(fn () => app()->getLocale() === 'ar' ? [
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
                                ]),

                                Forms\Components\TextInput::make('client_name')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'الجهة المالكة أو العميل' : 'Client / Developer Entity')
                                    ->placeholder('ROSHN, Red Sea Global, NEOM, Private Developers')
                                    ->maxLength(255),
                            ]),
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make(fn () => app()->getLocale() === 'ar' ? 'الوسائط والعرض' : 'Showcase Media & Settings')
                            ->schema([
                                Forms\Components\TextInput::make('image')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'مسار صورة المشروع' : 'Project Image URL')
                                    ->placeholder('/assets/project-residential.webp')
                                    ->helperText(fn () => app()->getLocale() === 'ar' ? 'مسار الصورة المحفوظة أو رابط Asset' : 'WebP asset URL or image path'),

                                Forms\Components\FileUpload::make('image_upload')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'رفع صورة جديدة للمشروع' : 'Upload New Project Image')
                                    ->disk('public')
                                    ->directory('projects')
                                    ->image()
                                    ->maxSize(15360),

                                Forms\Components\TextInput::make('sort_order')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'ترتيب الظهور' : 'Sort Order')
                                    ->numeric()
                                    ->default(0),

                                Forms\Components\Toggle::make('is_featured')
                                    ->label(fn () => app()->getLocale() === 'ar' ? 'مشروع مميز' : 'Featured Project')
                                    ->default(true),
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
                    ->label(fn () => app()->getLocale() === 'ar' ? 'الصورة' : 'Image')
                    ->square(),

                // Adaptive Project Title Column (Shows Title in active language, with other language as subtext)
                Tables\Columns\TextColumn::make('title')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'عنوان المشروع' : 'Project Title')
                    ->state(fn (Project $record): string => app()->getLocale() === 'ar'
                        ? ($record->title_ar ?: $record->title_en ?: '')
                        : ($record->title_en ?: $record->title_ar ?: '')
                    )
                    ->description(fn (Project $record): ?string => app()->getLocale() === 'ar'
                        ? ($record->title_en ?: null)
                        : ($record->title_ar ?: null)
                    )
                    ->searchable(query: function (Builder $query, string $search): Builder {
                        return $query->where('title->ar', 'like', "%{$search}%")
                            ->orWhere('title->en', 'like', "%{$search}%");
                    })
                    ->weight('bold')
                    ->wrap(),

                // Explicit Arabic Title Column (toggleable in table settings)
                Tables\Columns\TextColumn::make('title_ar')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)')
                    ->searchable()
                    ->wrap()
                    ->toggleable(isToggledHiddenByDefault: true),

                // Explicit English Title Column (toggleable in table settings)
                Tables\Columns\TextColumn::make('title_en')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)')
                    ->searchable()
                    ->wrap()
                    ->toggleable(isToggledHiddenByDefault: true),

                Tables\Columns\TextColumn::make('sector_tag')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'القطاع' : 'Sector')
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'RESIDENTIAL' => app()->getLocale() === 'ar' ? 'سكني فاخر' : 'Residential',
                        'COMMERCIAL' => app()->getLocale() === 'ar' ? 'تجاري ومطاعم' : 'Commercial',
                        'HEAVY INDUSTRIAL' => app()->getLocale() === 'ar' ? 'صناعي ثقيل' : 'Heavy Industrial',
                        'HOSPITALITY' => app()->getLocale() === 'ar' ? 'فندقة وبنية تحتية' : 'Hospitality',
                        default => $state,
                    })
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
                    ->label(fn () => app()->getLocale() === 'ar' ? 'الجهة المالكة' : 'Client / Developer')
                    ->searchable(),

                Tables\Columns\IconColumn::make('is_featured')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'مميز' : 'Featured')
                    ->boolean(),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'الترتيب' : 'Order')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('sector_tag')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'تصفية حسب القطاع' : 'Filter by Sector')
                    ->options(fn () => app()->getLocale() === 'ar' ? [
                        'RESIDENTIAL' => 'سكني فاخر',
                        'COMMERCIAL' => 'تجاري ومطاعم',
                        'HEAVY INDUSTRIAL' => 'صناعي ثقيل ومستودعات',
                        'HOSPITALITY' => 'فندقة وبنية تحتية',
                    ] : [
                        'RESIDENTIAL' => 'Residential',
                        'COMMERCIAL' => 'Commercial',
                        'HEAVY INDUSTRIAL' => 'Heavy Industrial',
                        'HOSPITALITY' => 'Hospitality',
                    ]),
                Tables\Filters\TernaryFilter::make('is_featured')
                    ->label(fn () => app()->getLocale() === 'ar' ? 'المشاريع المميزة فقط' : 'Featured Only'),
            ])
            ->actions([
                Tables\Actions\ViewAction::make()
                    ->label(fn () => app()->getLocale() === 'ar' ? 'عرض' : 'View')
                    ->mutateRecordDataUsing(fn (array $data, Project $record): array => static::fillBilingualData($record, $data))
                    ->visible(fn (Project $record): bool => static::canView($record)),
                Tables\Actions\EditAction::make()
                    ->label(fn () => app()->getLocale() === 'ar' ? 'تعديل' : 'Edit')
                    ->visible(fn (Project $record): bool => static::canEdit($record)),
                Tables\Actions\DeleteAction::make()
                    ->label(fn () => app()->getLocale() === 'ar' ? 'حذف' : 'Delete')
                    ->visible(fn (Project $record): bool => static::canDelete($record)),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make()
                        ->label(fn () => app()->getLocale() === 'ar' ? 'حذف المحدد' : 'Delete Selected')
                        ->visible(fn (): bool => static::canDeleteAny()),
                ]),
            ])
            ->recordUrl(fn (Project $record): ?string => (static::hasPage('edit') && static::canEdit($record)) 
                ? static::getUrl('edit', ['record' => $record]) 
                : ((static::hasPage('view') && static::canView($record)) ? static::getUrl('view', ['record' => $record]) : null))
            ->recordAction(fn (Project $record): ?string => static::canEdit($record) 
                ? null 
                : (static::canView($record) ? 'view' : null))
            ->defaultSort('sort_order', 'asc');
    }

    public static function fillBilingualData(Project $record, array $data): array
    {
        $data['title_ar'] = $record->getTranslation('title', 'ar', false) ?: '';
        $data['title_en'] = $record->getTranslation('title', 'en', false) ?: '';
        $data['description_ar'] = $record->getTranslation('description', 'ar', false) ?: '';
        $data['description_en'] = $record->getTranslation('description', 'en', false) ?: '';

        return $data;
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
