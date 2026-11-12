<?php

namespace App\Filament\Crm\Resources;

use App\Filament\Crm\Resources\DealerApplicationResource\Pages;
use App\Models\DealerApplication;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;

class DealerApplicationResource extends Resource
{
    protected static ?string $model = DealerApplication::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-storefront';

    protected static ?string $navigationGroup = null; // Flat menu item, NO dropdown!

    protected static ?int $navigationSort = 3;

    protected static ?string $navigationLabel = 'Dealer Applications';

    protected static ?string $modelLabel = 'Dealer Application';

    protected static ?string $pluralModelLabel = 'Dealer Applications';

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_dealers');
    }

    public static function canView(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canCreate(): bool
    {
        return false;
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

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getModel()::where('status', 'new')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'warning';
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Company & Representative Details')
                    ->schema([
                        Forms\Components\TextInput::make('company_name')
                            ->label('Company / Showroom Name')
                            ->required(),

                        Forms\Components\TextInput::make('cr_number')
                            ->label('CR Number')
                            ->placeholder('1010xxxxxx'),

                        Forms\Components\TextInput::make('contact_person')
                            ->label('Contact Person')
                            ->required(),

                        Forms\Components\TextInput::make('phone')
                            ->label('Phone / WhatsApp')
                            ->tel()
                            ->required(),

                        Forms\Components\TextInput::make('email')
                            ->label('Email Address')
                            ->email(),

                        Forms\Components\Select::make('region')
                            ->label('Region')
                            ->options([
                                'riyadh' => 'Riyadh Region',
                                'eastern' => 'Eastern Province (Dammam, Khobar, Jubail)',
                                'makkah_jeddah' => 'Western Province (Jeddah, Makkah)',
                                'madinah' => 'Madinah & Yanbu',
                                'qassim' => 'Al Qassim',
                                'southern' => 'Southern Region',
                                'northern' => 'Northern Region',
                            ])
                            ->required(),

                        Forms\Components\TextInput::make('city')
                            ->label('City'),
                    ])->columns(2),

                Forms\Components\Section::make('Official Supporting Documents (Multi-Files)')
                    ->description('Applicant corporate documents and showroom photos (multiple files supported)')
                    ->schema([
                        Forms\Components\FileUpload::make('cr_certificates')
                            ->label('(1) Commercial Registration Certificates (CR)')
                            ->disk('public')
                            ->directory('dealers/cr')
                            ->multiple()
                            ->reorderable()
                            ->openable()
                            ->downloadable()
                            ->previewable()
                            ->afterStateHydrated(function ($component, $state, $record) {
                                if (empty($state) && $record && !empty($record->cr_certificate_path)) {
                                    $component->state([$record->cr_certificate_path]);
                                }
                            }),

                        Forms\Components\FileUpload::make('tax_certificates')
                            ->label('(2) Tax Registration Certificates (VAT / ZATCA)')
                            ->disk('public')
                            ->directory('dealers/tax')
                            ->multiple()
                            ->reorderable()
                            ->openable()
                            ->downloadable()
                            ->previewable()
                            ->afterStateHydrated(function ($component, $state, $record) {
                                if (empty($state) && $record && !empty($record->tax_certificate_path)) {
                                    $component->state([$record->tax_certificate_path]);
                                }
                            }),

                        Forms\Components\FileUpload::make('national_address_certificates')
                            ->label('(3) National Address Certificates (SPL)')
                            ->disk('public')
                            ->directory('dealers/national_address')
                            ->multiple()
                            ->reorderable()
                            ->openable()
                            ->downloadable()
                            ->previewable()
                            ->afterStateHydrated(function ($component, $state, $record) {
                                if (empty($state) && $record && !empty($record->national_address_certificate_path)) {
                                    $component->state([$record->national_address_certificate_path]);
                                }
                            }),

                        Forms\Components\FileUpload::make('additional_documents')
                            ->label('(4) Additional Documents & Showroom Photos')
                            ->disk('public')
                            ->directory('dealers/additional')
                            ->multiple()
                            ->reorderable()
                            ->openable()
                            ->downloadable()
                            ->previewable()
                            ->afterStateHydrated(function ($component, $state, $record) {
                                if (empty($state) && $record && !empty($record->additional_document_path)) {
                                    $component->state([$record->additional_document_path]);
                                }
                            }),
                    ])->columns(2),

                Forms\Components\Section::make('Review & Partnership Stage')
                    ->schema([
                        Forms\Components\Select::make('status')
                            ->label('Application Status')
                            ->options([
                                'new' => 'New (Pending)',
                                'under_review' => 'Under Review',
                                'approved' => 'Approved Official Dealer',
                                'rejected' => 'Rejected',
                            ])
                            ->required()
                            ->default('new'),

                        Forms\Components\Textarea::make('admin_notes')
                            ->label('Internal Review Notes')
                            ->rows(3)
                            ->columnSpanFull(),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('company_name')
                    ->label('Company / Showroom')
                    ->searchable()
                    ->sortable()
                    ->weight('bold')
                    ->description(fn (DealerApplication $record): string => $record->contact_person . ($record->city ? ' • ' . $record->city : '')),

                Tables\Columns\TextColumn::make('phone')
                    ->label('Contact')
                    ->icon('heroicon-m-phone')
                    ->copyable(),

                Tables\Columns\TextColumn::make('region')
                    ->label('Region')
                    ->badge()
                    ->color('info')
                    ->formatStateUsing(fn (?string $state): string => match ($state) {
                        'riyadh' => 'Riyadh',
                        'eastern' => 'Eastern',
                        'makkah_jeddah' => 'Western / Jeddah',
                        'madinah' => 'Madinah',
                        'qassim' => 'Qassim',
                        default => ucfirst($state ?? ''),
                    }),

                Tables\Columns\TextColumn::make('status')
                    ->label('Status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'danger',
                        'under_review' => 'warning',
                        'approved' => 'success',
                        'rejected' => 'gray',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'new' => '● New',
                        'under_review' => '● In Review',
                        'approved' => '● Approved',
                        'rejected' => 'Rejected',
                        default => ucfirst($state),
                    })
                    ->sortable(),

                Tables\Columns\TextColumn::make('created_at')
                    ->label('Applied')
                    ->since()
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->actions([
                Tables\Actions\Action::make('whatsapp')
                    ->label('WhatsApp')
                    ->icon('heroicon-m-chat-bubble-left-ellipsis')
                    ->color('success')
                    ->button()
                    ->size('xs')
                    ->url(fn (DealerApplication $record): string => 'https://wa.me/' . preg_replace('/[^0-9]/', '', $record->phone), shouldOpenInNewTab: true),

                Tables\Actions\Action::make('approve')
                    ->label('Approve')
                    ->icon('heroicon-m-check-badge')
                    ->color('success')
                    ->button()
                    ->size('xs')
                    ->visible(fn (DealerApplication $record): bool => $record->status !== 'approved')
                    ->requiresConfirmation()
                    ->action(function (DealerApplication $record) {
                        $record->update(['status' => 'approved']);
                        Notification::make()->title('Dealer Approved')->success()->send();
                    }),

                Tables\Actions\EditAction::make()
                    ->button()
                    ->size('xs'),

                Tables\Actions\DeleteAction::make()
                    ->button()
                    ->size('xs'),
            ]);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDealerApplications::route('/'),
            'view' => Pages\ViewDealerApplication::route('/{record}'),
            'edit' => Pages\EditDealerApplication::route('/{record}/edit'),
        ];
    }
}
