<?php

namespace App\Filament\Crm\Widgets;

use App\Models\ConsultationQuote;
use Filament\Forms;
use Filament\Notifications\Notification;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentLeadsWidget extends BaseWidget
{
    protected static ?int $sort = 2;

    protected int | string | array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->heading('Recent Inquiries & Leads')
            ->query(
                ConsultationQuote::query()->latest()->limit(8)
            )
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label('Client / Engineer')
                    ->weight('bold')
                    ->searchable()
                    ->icon('heroicon-m-user')
                    ->description(fn (ConsultationQuote $record): ?string => 
                        $record->city 
                            ? ($record->city . ($record->suggested_model ? ' • ' . $record->suggested_model : ''))
                            : $record->suggested_model
                    ),

                Tables\Columns\TextColumn::make('phone')
                    ->label('Contact')
                    ->icon('heroicon-m-phone')
                    ->copyable()
                    ->copyMessage('Phone copied'),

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
                        'cfm_calculator' => 'CFM Tool',
                        'product_page' => 'Product RFQ',
                        default => $state,
                    }),

                Tables\Columns\TextColumn::make('status')
                    ->label('Status')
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
                        'new' => '● New',
                        'contacted' => '● Contacted',
                        'boq_sent' => '● BOQ Sent',
                        'closed' => '● Won',
                        'cancelled' => 'Cancelled',
                        default => ucfirst($state),
                    }),

                Tables\Columns\TextColumn::make('created_at')
                    ->label('Received')
                    ->since()
                    ->sortable(),
            ])
            ->actions([
                Tables\Actions\Action::make('whatsapp')
                    ->label('WhatsApp')
                    ->icon('heroicon-m-chat-bubble-left-ellipsis')
                    ->color('success')
                    ->button()
                    ->size('xs')
                    ->url(fn (ConsultationQuote $record): string => 'https://wa.me/' . preg_replace('/[^0-9]/', '', $record->phone), shouldOpenInNewTab: true),

                Tables\Actions\Action::make('change_stage')
                    ->label('Update')
                    ->icon('heroicon-m-arrow-path')
                    ->color('gray')
                    ->button()
                    ->size('xs')
                    ->form([
                        Forms\Components\Select::make('status')
                            ->label('Pipeline Status')
                            ->options([
                                'new' => 'New Lead',
                                'contacted' => 'Contacted / Review',
                                'boq_sent' => 'BOQ Sent',
                                'closed' => 'Closed Won',
                                'cancelled' => 'Cancelled',
                            ])
                            ->required(),
                        Forms\Components\Textarea::make('admin_notes')
                            ->label('Internal Notes')
                            ->rows(3),
                    ])
                    ->fillForm(fn (ConsultationQuote $record): array => [
                        'status' => $record->status,
                        'admin_notes' => $record->admin_notes,
                    ])
                    ->action(function (ConsultationQuote $record, array $data): void {
                        $record->update($data);
                        Notification::make()
                            ->title('Updated successfully')
                            ->success()
                            ->send();
                    }),
            ]);
    }
}
