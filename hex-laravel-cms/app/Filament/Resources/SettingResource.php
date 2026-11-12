<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SettingResource\Pages;
use App\Models\Setting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;

class SettingResource extends Resource
{
    protected static ?string $model = Setting::class;

    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';

    protected static ?int $navigationSort = 1;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'النظام والإعدادات' : 'System & Settings';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الإعدادات العامة' : 'General Settings';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'إعداد' : 'Setting';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الإعدادات العامة' : 'Global Settings';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_settings');
    }

    public static function canView(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canCreate(): bool
    {
        return static::canViewAny();
    }

    public static function canEdit(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canDelete(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canDeleteAny(): bool
    {
        return static::canViewAny();
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make(__('Configuration Parameter'))
                    ->schema([
                        Forms\Components\TextInput::make('key')
                            ->label(__('Setting Key'))
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->placeholder('e.g. global_navbar, global_footer, contact_hotline'),

                        Forms\Components\Select::make('group')
                            ->label(__('Config Group'))
                            ->options([
                                'navigation' => 'Navigation Menus',
                                'footer' => 'Footer & Legal',
                                'contact' => 'Contact & Operations',
                                'general' => 'General Settings',
                            ])
                            ->default('general')
                            ->required(),

                        Forms\Components\Textarea::make('value')
                            ->label(__('Structured Value / JSON Payload'))
                            ->helperText('Accepts raw JSON or JSON array for navbar menus, phone pills, footer blocks')
                            ->rows(10)
                            ->columnSpanFull()
                            ->afterStateHydrated(function ($component, $state) {
                                if (is_array($state)) {
                                    $component->state(json_encode($state, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
                                }
                            })
                            ->dehydrateStateUsing(function ($state) {
                                if (is_string($state)) {
                                    $decoded = json_decode($state, true);
                                    return json_last_error() === JSON_ERROR_NONE ? $decoded : $state;
                                }
                                return $state;
                            }),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('key')
                    ->label(__('Setting Key'))
                    ->searchable()
                    ->weight('bold')
                    ->sortable(),

                Tables\Columns\TextColumn::make('group')
                    ->label(__('Group'))
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'navigation' => 'primary',
                        'footer' => 'secondary',
                        'contact' => 'success',
                        default => 'gray',
                    })
                    ->sortable(),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label(__('Last Updated'))
                    ->dateTime('d M Y H:i')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('group')
                    ->options([
                        'navigation' => 'Navigation',
                        'footer' => 'Footer',
                        'contact' => 'Contact',
                        'general' => 'General',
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
            ->defaultSort('group', 'asc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSettings::route('/'),
            'create' => Pages\CreateSetting::route('/create'),
            'edit' => Pages\EditSetting::route('/{record}/edit'),
        ];
    }
}
