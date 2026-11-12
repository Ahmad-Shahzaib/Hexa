<?php

namespace App\Filament\Crm\Resources;

use App\Exports\ConsultationQuotesExport;
use App\Filament\Crm\Resources\LeadResource\Pages;
use App\Models\ConsultationQuote;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Maatwebsite\Excel\Facades\Excel;

class LeadResource extends Resource
{
    protected static ?string $model = ConsultationQuote::class;

    protected static ?string $navigationGroup = null; // Flat menu item, NO dropdown!

    protected static ?string $navigationIcon = 'heroicon-o-inbox-stack';

    protected static ?string $navigationLabel = 'Leads & Inquiries';

    protected static ?string $modelLabel = 'Lead';

    protected static ?string $pluralModelLabel = 'Leads & Inquiries';

    protected static ?int $navigationSort = 2;

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['view_quotes', 'manage_quotes']);
    }

    public static function canView(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_quotes');
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_quotes');
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_quotes');
    }

    public static function canDeleteAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_quotes');
    }

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getModel()::where('status', 'new')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'danger';
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make('Client Information')
                            ->description('Contact coordinates received from customer')
                            ->schema([
                                Forms\Components\TextInput::make('name')
                                    ->label('Client / Engineer Name')
                                    ->required(),

                                Forms\Components\TextInput::make('phone')
                                    ->label('Phone / WhatsApp')
                                    ->tel()
                                    ->required()
                                    ->suffixAction(
                                        Forms\Components\Actions\Action::make('whatsapp')
                                            ->icon('heroicon-m-chat-bubble-left-ellipsis')
                                            ->color('success')
                                            ->url(fn ($state) => $state ? 'https://wa.me/' . preg_replace('/[^0-9]/', '', $state) : null, shouldOpenInNewTab: true)
                                    ),

                                Forms\Components\TextInput::make('email')
                                    ->label('Email Address')
                                    ->email(),

                                Forms\Components\TextInput::make('city')
                                    ->label('City / Region')
                                    ->placeholder('e.g. Riyadh, Jeddah, Dammam'),
                            ])->columns(2),

                        Forms\Components\Section::make('Project & Engineering Requirements')
                            ->schema([
                                Forms\Components\Select::make('project_type')
                                    ->label('Project Type')
                                    ->options([
                                        'villa' => 'Residential Villa',
                                        'commercial' => 'Commercial / Dining',
                                        'hospitality' => 'Hospitality / Mega Project',
                                        'industrial' => 'Industrial / Warehouse',
                                    ])
                                    ->required(),

                                Forms\Components\Select::make('source')
                                    ->label('Lead Source Channel')
                                    ->options([
                                        'home_consultation' => 'Home Page Quick Form',
                                        'contact_page' => 'Contact Page Consultation',
                                        'cfm_calculator' => 'CFM Interactive Calculator',
                                        'product_page' => 'Product Detail RFQ',
                                        'project_page' => 'Project Showcase RFQ',
                                    ])
                                    ->required(),

                                Forms\Components\TextInput::make('calculated_cfm')
                                    ->label('Calculated Airflow (CFM)')
                                    ->numeric()
                                    ->suffix('CFM'),

                                Forms\Components\TextInput::make('suggested_model')
                                    ->label('Suggested Equipment Model')
                                    ->placeholder('e.g. HEX INDUSTRIAL FAN 250'),

                                Forms\Components\Textarea::make('message')
                                    ->label('Customer Message / Project Scope')
                                    ->rows(3)
                                    ->columnSpanFull(),

                                Forms\Components\FileUpload::make('document_path')
                                    ->label('Attached BOQ or Engineering Specs')
                                    ->disk('public')
                                    ->directory('quotes/documents')
                                    ->visibility('public')
                                    ->openable()
                                    ->downloadable()
                                    ->columnSpanFull(),
                            ])->columns(2),
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make('CRM Pipeline Status')
                            ->schema([
                                Forms\Components\Select::make('status')
                                    ->label('Current Lead Stage')
                                    ->options([
                                        'new' => '1. New (Fresh Lead)',
                                        'contacted' => '2. Contacted / In Review',
                                        'boq_sent' => '3. BOQ / Quote Sent',
                                        'closed' => '4. Closed Won (Deal Completed)',
                                        'cancelled' => '5. Cancelled / Unqualified',
                                    ])
                                    ->required()
                                    ->default('new'),

                                Forms\Components\Textarea::make('admin_notes')
                                    ->label('Internal Sales Notes & Follow-up Log')
                                    ->placeholder('Record call summaries, quotation amounts, or assigned engineer notes...')
                                    ->rows(8),
                            ]),

                        Forms\Components\Section::make('System Metadata')
                            ->schema([
                                Forms\Components\Placeholder::make('created_at')
                                    ->label('Received At')
                                    ->content(fn (?ConsultationQuote $record): string => $record?->created_at ? $record->created_at->format('Y-m-d H:i') : '-'),

                                Forms\Components\Placeholder::make('updated_at')
                                    ->label('Last Updated')
                                    ->content(fn (?ConsultationQuote $record): string => $record?->updated_at ? $record->updated_at->format('Y-m-d H:i') : '-'),
                            ]),
                    ])->columnSpan(['lg' => 1]),
            ])->columns(3);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label('Client / Engineer')
                    ->searchable()
                    ->sortable()
                    ->weight('bold')
                    ->description(fn (ConsultationQuote $record): ?string => 
                        $record->city 
                            ? ($record->city . ($record->suggested_model ? ' • ' . $record->suggested_model : ''))
                            : $record->suggested_model
                    ),

                Tables\Columns\TextColumn::make('phone')
                    ->label('Contact')
                    ->searchable()
                    ->icon('heroicon-m-phone')
                    ->copyable()
                    ->copyMessage('Phone copied to clipboard'),

                Tables\Columns\TextColumn::make('project_type')
                    ->label('Sector')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'villa' => 'success',
                        'commercial' => 'info',
                        'hospitality' => 'warning',
                        'industrial' => 'danger',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'villa' => 'Villa',
                        'commercial' => 'Commercial',
                        'hospitality' => 'Hospitality',
                        'industrial' => 'Industrial',
                        default => ucfirst($state),
                    }),

                Tables\Columns\TextColumn::make('source')
                    ->label('Channel')
                    ->badge()
                    ->color('gray')
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'home_consultation' => 'Home Form',
                        'contact_page' => 'Contact Page',
                        'cfm_calculator' => 'CFM Calc',
                        'product_page' => 'Product RFQ',
                        default => $state,
                    })
                    ->toggleable(),

                Tables\Columns\TextColumn::make('status')
                    ->label('Pipeline Stage')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'danger',
                        'contacted' => 'warning',
                        'boq_sent' => 'info',
                        'closed' => 'success',
                        'cancelled' => 'gray',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'new' => '● New Lead',
                        'contacted' => '● Contacted',
                        'boq_sent' => '● BOQ Sent',
                        'closed' => '● Closed Won',
                        'cancelled' => 'Cancelled',
                        default => ucfirst($state),
                    })
                    ->sortable(),

                Tables\Columns\IconColumn::make('document_path')
                    ->label('BOQ')
                    ->boolean()
                    ->trueIcon('heroicon-o-paper-clip')
                    ->falseIcon('heroicon-o-minus')
                    ->color(fn ($state) => $state ? 'success' : 'gray')
                    ->tooltip(fn ($record) => $record->document_path ? 'Has attached BOQ file' : 'No attachment')
                    ->action(
                        Tables\Actions\Action::make('download_boq')
                            ->url(fn (ConsultationQuote $record) => $record->document_path ? asset('storage/' . $record->document_path) : null, shouldOpenInNewTab: true)
                    ),

                Tables\Columns\TextColumn::make('created_at')
                    ->label('Received')
                    ->since()
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                Tables\Filters\SelectFilter::make('status')
                    ->label('Pipeline Stage')
                    ->options([
                        'new' => 'New Lead',
                        'contacted' => 'Contacted / Review',
                        'boq_sent' => 'BOQ Sent',
                        'closed' => 'Closed Won',
                        'cancelled' => 'Cancelled',
                    ]),

                Tables\Filters\SelectFilter::make('project_type')
                    ->label('Sector')
                    ->options([
                        'villa' => 'Residential Villa',
                        'commercial' => 'Commercial',
                        'hospitality' => 'Hospitality',
                        'industrial' => 'Industrial',
                    ]),

                Tables\Filters\SelectFilter::make('source')
                    ->label('Channel')
                    ->options([
                        'home_consultation' => 'Home Page Form',
                        'contact_page' => 'Contact Page',
                        'cfm_calculator' => 'CFM Calculator',
                        'product_page' => 'Product RFQ',
                    ]),
            ])
            ->actions([
                Tables\Actions\Action::make('whatsapp')
                    ->label('WhatsApp')
                    ->icon('heroicon-m-chat-bubble-left-ellipsis')
                    ->color('success')
                    ->button()
                    ->size('xs')
                    ->url(fn (ConsultationQuote $record): string => 'https://wa.me/' . preg_replace('/[^0-9]/', '', $record->phone), shouldOpenInNewTab: true),

                Tables\Actions\ViewAction::make()
                    ->button()
                    ->size('xs'),

                Tables\Actions\Action::make('change_stage')
                    ->visible(fn (): bool => (bool) auth()->user()?->hasPermission('manage_quotes'))
                    ->label('Update Stage')
                    ->icon('heroicon-m-arrow-path')
                    ->color('primary')
                    ->button()
                    ->size('xs')
                    ->form([
                        Forms\Components\Select::make('status')
                            ->label('Pipeline Status')
                            ->options([
                                'new' => '1. New Lead (Fresh)',
                                'contacted' => '2. Contacted / Under Review',
                                'boq_sent' => '3. BOQ / Quote Sent',
                                'closed' => '4. Closed Won (Completed)',
                                'cancelled' => '5. Cancelled / Unqualified',
                            ])
                            ->required(),
                        Forms\Components\Textarea::make('admin_notes')
                            ->label('Sales Follow-up Notes')
                            ->placeholder('Record call summaries, quote references, or assigned engineer notes...')
                            ->rows(3),
                    ])
                    ->fillForm(fn (ConsultationQuote $record): array => [
                        'status' => $record->status,
                        'admin_notes' => $record->admin_notes,
                    ])
                    ->action(function (ConsultationQuote $record, array $data): void {
                        $record->update($data);
                        Notification::make()
                            ->title('Pipeline Stage Updated')
                            ->success()
                            ->send();
                    }),

                Tables\Actions\EditAction::make()
                    ->button()
                    ->size('xs'),

                Tables\Actions\DeleteAction::make()
                    ->label('Delete')
                    ->button()
                    ->size('xs'),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\BulkAction::make('mark_contacted')
                        ->visible(fn (): bool => (bool) auth()->user()?->hasPermission('manage_quotes'))
                        ->label('Mark as Contacted')
                        ->icon('heroicon-m-phone')
                        ->color('warning')
                        ->action(fn ($records) => $records->each->update(['status' => 'contacted'])),

                    Tables\Actions\BulkAction::make('mark_closed')
                        ->visible(fn (): bool => (bool) auth()->user()?->hasPermission('manage_quotes'))
                        ->label('Mark as Closed Won')
                        ->icon('heroicon-m-check-badge')
                        ->color('success')
                        ->action(fn ($records) => $records->each->update(['status' => 'closed'])),

                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->recordUrl(fn (ConsultationQuote $record): ?string => static::canEdit($record) ? static::getUrl('edit', ['record' => $record]) : null)
            ->recordAction(fn (ConsultationQuote $record): ?string => static::canEdit($record) ? null : 'view')
            ->headerActions([
                Tables\Actions\Action::make('export')
                    ->label('Export Leads (Excel)')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->color('success')
                    ->action(function () {
                        if (class_exists(ConsultationQuotesExport::class)) {
                            return Excel::download(new ConsultationQuotesExport, 'hex-leads-' . now()->format('Y-m-d') . '.xlsx');
                        }
                        Notification::make()
                            ->title('Export not available')
                            ->warning()
                            ->send();
                    }),
            ]);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListLeads::route('/'),
            'create' => Pages\CreateLead::route('/create'),
            'edit' => Pages\EditLead::route('/{record}/edit'),
        ];
    }
}
