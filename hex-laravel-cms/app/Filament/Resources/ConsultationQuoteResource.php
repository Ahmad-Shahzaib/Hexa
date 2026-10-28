<?php

namespace App\Filament\Resources;

use App\Exports\ConsultationQuotesExport;
use App\Filament\Resources\ConsultationQuoteResource\Pages;
use App\Models\ConsultationQuote;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Maatwebsite\Excel\Facades\Excel;

class ConsultationQuoteResource extends Resource
{
    protected static ?string $model = ConsultationQuote::class;

    protected static ?string $navigationIcon = 'heroicon-o-inbox-stack';

    protected static ?int $navigationSort = 1;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'إدارة العملاء والتواصل' : 'CRM & Contact';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'طلبات التسعير والاستشارات' : 'Quote Inquiries';
    }

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getModel()::where('status', 'new')->count() ?: null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'danger';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'طلب استشارة' : 'Consultation Quote';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'طلبات التسعير والاستشارات' : 'Consultation Quotes & BOQ Leads';
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make(__('Inquiry Overview'))
                    ->schema([
                        Forms\Components\TextInput::make('name')
                            ->label(__('Contact / Engineer Name'))
                            ->required(),

                        Forms\Components\TextInput::make('phone')
                            ->label(__('Phone / WhatsApp'))
                            ->tel()
                            ->required(),

                        Forms\Components\TextInput::make('email')
                            ->label(__('Email Address'))
                            ->email(),

                        Forms\Components\TextInput::make('city')
                            ->label(__('City / Region'))
                            ->placeholder('e.g. Riyadh, Dammam, Jeddah'),

                        Forms\Components\Select::make('project_type')
                            ->label(__('Project Type'))
                            ->options([
                                'villa' => 'فيلا سكنية خاصة (Private Villa)',
                                'commercial' => 'مجمع تجاري / مطاعم (Commercial / Dining)',
                                'hospitality' => 'فندقي أو سكني ضخم (Mega Hospitality)',
                                'industrial' => 'مستودع أو منشأة صناعية (Industrial / Warehouse)',
                            ])
                            ->required(),

                        Forms\Components\Select::make('source')
                            ->label(__('Lead Source Channel'))
                            ->options([
                                'home_consultation' => 'Home Page Quick Form',
                                'contact_page' => 'Contact & Consultation Page',
                                'cfm_calculator' => 'CFM Interactive Calculator',
                                'product_page' => 'Product Detail RFQ',
                                'project_page' => 'Project Page RFQ / Showcase',
                            ])
                            ->required(),
                    ])->columns(2),

                Forms\Components\Section::make(__('Engineering Sizing & Equipment Recommendation'))
                    ->schema([
                        Forms\Components\TextInput::make('calculated_cfm')
                            ->label(__('Calculated CFM Capacity'))
                            ->numeric()
                            ->suffix('CFM'),

                        Forms\Components\TextInput::make('suggested_model')
                            ->label(__('Matched Equipment Model'))
                            ->placeholder('e.g. HEX FAN PRO 200'),

                        Forms\Components\Textarea::make('message')
                            ->label(__('Client Requirements / Project Notes'))
                            ->rows(3)
                            ->columnSpanFull(),

                        Forms\Components\FileUpload::make('document_path')
                            ->label(app()->getLocale() === 'ar' ? 'المستند أو جدول الكميات المرفق من العميل (BOQ / Specs)' : 'Attached Client Document / BOQ / Specs')
                            ->disk('public')
                            ->directory('quotes/documents')
                            ->visibility('public')
                            ->openable()
                            ->downloadable()
                            ->columnSpanFull(),
                    ])->columns(2),

                Forms\Components\Section::make(__('Internal Sales & BOQ Processing'))
                    ->schema([
                        Forms\Components\Select::make('status')
                            ->label(__('Inquiry Status'))
                            ->options([
                                'new' => 'New Lead (جديد)',
                                'contacted' => 'Contacted / Under Review (تم التواصل)',
                                'boq_sent' => 'BOQ & Pricing Sent (تم إرسال جدول الكميات)',
                                'closed' => 'Closed Won / Completed (مغلق بنجاح)',
                                'cancelled' => 'Cancelled / Unqualified (ملغي)',
                            ])
                            ->required()
                            ->default('new'),

                        Forms\Components\Textarea::make('admin_notes')
                            ->label(__('Engineering & Sales Notes'))
                            ->placeholder('Add internal follow-up notes, engineer assigned, or quotation reference numbers...')
                            ->rows(4)
                            ->columnSpanFull(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('id')
                    ->label('#')
                    ->sortable(),

                Tables\Columns\TextColumn::make('created_at')
                    ->label(__('Date'))
                    ->dateTime('d M Y H:i')
                    ->sortable(),

                Tables\Columns\TextColumn::make('name')
                    ->label(__('Client / Engineer'))
                    ->searchable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('phone')
                    ->label(__('Phone'))
                    ->searchable()
                    ->copyable(),

                Tables\Columns\IconColumn::make('document_path')
                    ->label(app()->getLocale() === 'ar' ? 'مرفق' : 'Attachment')
                    ->boolean()
                    ->trueIcon('heroicon-o-paper-clip')
                    ->falseIcon('heroicon-o-minus')
                    ->color(fn ($state) => $state ? 'success' : 'gray'),

                Tables\Columns\TextColumn::make('project_type')
                    ->label(__('Sector'))
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'villa' => 'success',
                        'commercial' => 'info',
                        'hospitality' => 'danger',
                        'industrial' => 'warning',
                        default => 'gray',
                    }),

                Tables\Columns\TextColumn::make('calculated_cfm')
                    ->label(__('CFM'))
                    ->suffix(' CFM')
                    ->sortable(),

                Tables\Columns\TextColumn::make('suggested_model')
                    ->label(__('Equipment'))
                    ->searchable(),

                Tables\Columns\TextColumn::make('source')
                    ->label(__('Source'))
                    ->badge()
                    ->color('secondary')
                    ->toggleable(isToggledHiddenByDefault: true),

                Tables\Columns\TextColumn::make('status')
                    ->label(__('Status'))
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'danger',
                        'contacted' => 'warning',
                        'boq_sent' => 'primary',
                        'closed' => 'success',
                        'cancelled' => 'gray',
                        default => 'gray',
                    })
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')
                    ->options([
                        'new' => 'New',
                        'contacted' => 'Contacted',
                        'boq_sent' => 'BOQ Sent',
                        'closed' => 'Closed',
                        'cancelled' => 'Cancelled',
                    ]),

                Tables\Filters\SelectFilter::make('project_type')
                    ->options([
                        'villa' => 'Villa',
                        'commercial' => 'Commercial',
                        'hospitality' => 'Hospitality',
                        'industrial' => 'Industrial',
                    ]),

                Tables\Filters\SelectFilter::make('source')
                    ->options([
                        'home_consultation' => 'Home Quick Form',
                        'contact_page' => 'Contact Page',
                        'cfm_calculator' => 'CFM Calculator',
                        'product_page' => 'Product RFQ',
                    ]),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('created_at', 'desc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListConsultationQuotes::route('/'),
            'create' => Pages\CreateConsultationQuote::route('/create'),
            'view' => Pages\ViewConsultationQuote::route('/{record}'),
            'edit' => Pages\EditConsultationQuote::route('/{record}/edit'),
        ];
    }
}
