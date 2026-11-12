<?php

namespace App\Filament\Widgets;

use App\Models\ConsultationQuote;
use Filament\Forms;
use Filament\Notifications\Notification;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentQuotesTableWidget extends BaseWidget
{
    protected static ?int $sort = 2;

    protected int | string | array $columnSpan = 'full';

    public static function canView(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['view_quotes', 'manage_quotes']);
    }

    public function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->heading($isAr ? 'أحدث استشارات وطلبات التسعير (CRM Live)' : 'Recent Consultation Inquiries & Leads')
            ->query(
                ConsultationQuote::query()->latest()->limit(6)
            )
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label($isAr ? 'العميل / الاستشاري' : 'Client / Engineer')
                    ->weight('bold')
                    ->searchable()
                    ->icon('heroicon-m-user')
                    ->description(fn (ConsultationQuote $record): ?string => 
                        $record->city 
                            ? ($record->city . ($record->suggested_model ? ' • ' . $record->suggested_model : ''))
                            : $record->suggested_model
                    ),

                Tables\Columns\TextColumn::make('phone')
                    ->label($isAr ? 'التواصل' : 'Contact')
                    ->icon('heroicon-m-phone')
                    ->copyable()
                    ->copyMessage($isAr ? 'تم نسخ الرقم' : 'Phone copied'),

                Tables\Columns\TextColumn::make('project_type')
                    ->label($isAr ? 'القطاع' : 'Sector')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'villa' => 'success',
                        'commercial' => 'info',
                        'hospitality' => 'warning',
                        'industrial' => 'danger',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'villa' => $isAr ? 'فيلا سكنية' : 'Villa',
                        'commercial' => $isAr ? 'تجاري / مطاعم' : 'Commercial',
                        'hospitality' => $isAr ? 'فندقي ضخم' : 'Hospitality',
                        'industrial' => $isAr ? 'منشأة صناعية' : 'Industrial',
                        default => ucfirst($state),
                    }),

                Tables\Columns\TextColumn::make('source')
                    ->label($isAr ? 'المصدر' : 'Source')
                    ->badge()
                    ->color(fn (?string $state): string => match ($state) {
                        'product_page' => 'primary',
                        'cfm_calculator' => 'info',
                        'contact_page' => 'success',
                        'home_consultation' => 'warning',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (?string $state): string => match ($state) {
                        'home_consultation' => $isAr ? 'حجز استشارة' : 'Consultation',
                        'contact_page' => $isAr ? 'تواصل معنا' : 'Contact Us',
                        'cfm_calculator' => $isAr ? 'حاسبة CFM' : 'CFM Calc',
                        'product_page' => $isAr ? 'طلب منتج' : 'Product RFQ',
                        'project_page' => $isAr ? 'طلب مشروع' : 'Project RFQ',
                        default => $state ? ucfirst(str_replace('_', ' ', $state)) : 'Direct',
                    }),

                Tables\Columns\TextColumn::make('status')
                    ->label($isAr ? 'المرحلة' : 'Status')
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
                        'new' => $isAr ? '● جديد' : '● New',
                        'contacted' => $isAr ? '● تم التواصل' : '● Contacted',
                        'boq_sent' => $isAr ? '● أرسل التسعير' : '● BOQ Sent',
                        'closed' => $isAr ? '● معتمد / منجز' : '● Closed Won',
                        'cancelled' => $isAr ? 'ملغي' : 'Cancelled',
                        default => ucfirst($state),
                    }),

                Tables\Columns\TextColumn::make('created_at')
                    ->label($isAr ? 'تاريخ الورود' : 'Received')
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
                    ->visible(fn (): bool => (bool) auth()->user()?->hasPermission('manage_quotes'))
                    ->label($isAr ? 'تحديث الحالة' : 'Update')
                    ->icon('heroicon-m-arrow-path')
                    ->color('primary')
                    ->button()
                    ->size('xs')
                    ->form([
                        Forms\Components\Select::make('status')
                            ->label($isAr ? 'حالة الطلب في CRM' : 'Pipeline Status')
                            ->options([
                                'new' => 'New Lead (جديد)',
                                'contacted' => 'Contacted / Review (تم التواصل والدراسة)',
                                'boq_sent' => 'BOQ Sent (تم إرسال عرض السعر وجدول الكميات)',
                                'closed' => 'Closed Won (تم التعاقد والاعتماد بنجاح)',
                                'cancelled' => 'Cancelled (ملغي / غير مؤهل)',
                            ])
                            ->required(),
                        Forms\Components\Textarea::make('admin_notes')
                            ->label($isAr ? 'ملاحظات المتابعة الهندسية' : 'Sales Follow-up Notes')
                            ->rows(3),
                    ])
                    ->fillForm(fn (ConsultationQuote $record): array => [
                        'status' => $record->status,
                        'admin_notes' => $record->admin_notes,
                    ])
                    ->action(function (ConsultationQuote $record, array $data): void {
                        $record->update($data);
                        Notification::make()
                            ->title(app()->getLocale() === 'ar' ? 'تم تحديث مرحلة الطلب بنجاح' : 'Stage updated successfully')
                            ->success()
                            ->send();
                    }),
            ]);
    }
}
