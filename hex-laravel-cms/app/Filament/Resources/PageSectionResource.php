<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PageSectionResource\Pages;
use App\Models\PageSection;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Concerns\Translatable;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class PageSectionResource extends Resource
{
    use Translatable;

    protected static ?string $model = PageSection::class;

    protected static bool $shouldRegisterNavigation = true;

    protected static ?string $navigationIcon = 'heroicon-o-puzzle-piece';

    protected static ?int $navigationSort = 10;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'النظام والإعدادات' : 'System & Settings';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'كافة أقسام الموقع (شامل)' : 'All Page Sections';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'قسم صفحة' : 'Page Section';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'أقسام الصفحات' : 'Page Sections';
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make(__('Section Identification & Localized Content'))
                            ->schema([
                                Forms\Components\Select::make('page')
                                    ->label(__('Page Target'))
                                    ->options([
                                        'home' => 'Home Page (/)',
                                        'about' => 'About Page (/about)',
                                        'catalogue' => 'Catalogue Page (/products)',
                                        'projects' => 'Projects Page (/projects)',
                                        'distributor' => 'Distributor Page (/distributor)',
                                        'cfm_calculator' => 'CFM Calculator (/cfm-calculator)',
                                        'contact' => 'Contact Page (/contact)',
                                        'blog' => 'Engineering Bulletin (/blog)',
                                        'privacy' => 'Privacy & Terms (/privacy)',
                                    ])
                                    ->required(),

                                Forms\Components\TextInput::make('section_key')
                                    ->label(__('Unique Section Key'))
                                    ->required()
                                    ->placeholder('e.g. home_hero, home_engineering_pillars')
                                    ->unique(ignoreRecord: true)
                                    ->maxLength(100),

                                Forms\Components\TextInput::make('title')
                                    ->label(__('Headline / Main Title'))
                                    ->required()
                                    ->maxLength(255),

                                Forms\Components\TextInput::make('subtitle')
                                    ->label(__('Sub-headline / Tagline / Badge'))
                                    ->maxLength(255),

                                Forms\Components\Textarea::make('content')
                                    ->label(__('Lead Narrative / Description'))
                                    ->rows(4),
                            ])->columns(2),

                        Forms\Components\Section::make(__('Section Metadata & Structured Payload (JSON)'))
                            ->description(__('HUD metrics, trust anchors, repeaters, presets, and action pills stored as structured data'))
                            ->schema([
                                Forms\Components\KeyValue::make('meta')
                                    ->label(__('Key-Value Metadata Attributes'))
                                    ->helperText('Supports key-value mapping for hud_metrics, anchors, presets, and button links.')
                                    ->columnSpanFull(),
                            ]),
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make(__('Media & Display Settings'))
                            ->schema([
                                Forms\Components\TextInput::make('media_url')
                                    ->label(__('Media / Visual Asset URL'))
                                    ->placeholder('/assets/hero.webp'),

                                Forms\Components\TextInput::make('sort_order')
                                    ->label(__('Section Rendering Order'))
                                    ->numeric()
                                    ->default(0),

                                Forms\Components\Toggle::make('is_active')
                                    ->label(__('Live in Headless API'))
                                    ->default(true),
                            ]),
                    ])->columnSpan(['lg' => 1]),
            ])->columns(3);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('page')
                    ->label(__('Page'))
                    ->badge()
                    ->color('primary')
                    ->sortable(),

                Tables\Columns\TextColumn::make('section_key')
                    ->label(__('Section Key'))
                    ->searchable()
                    ->weight('bold')
                    ->color('secondary'),

                Tables\Columns\TextColumn::make('title')
                    ->label(__('Title'))
                    ->searchable()
                    ->wrap(),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label(__('Order'))
                    ->sortable(),

                Tables\Columns\IconColumn::make('is_active')
                    ->label(__('Active'))
                    ->boolean(),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label(__('Updated'))
                    ->dateTime('d M Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('page')
                    ->options([
                        'home' => 'Home',
                        'about' => 'About',
                        'catalogue' => 'Catalogue',
                        'projects' => 'Projects',
                        'cfm_calculator' => 'CFM Calculator',
                        'contact' => 'Contact',
                        'privacy' => 'Privacy',
                    ]),
                Tables\Filters\TernaryFilter::make('is_active')
                    ->label(__('Active Only')),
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
            'index' => Pages\ListPageSections::route('/'),
            'create' => Pages\CreatePageSection::route('/create'),
            'edit' => Pages\EditPageSection::route('/{record}/edit'),
        ];
    }
}
