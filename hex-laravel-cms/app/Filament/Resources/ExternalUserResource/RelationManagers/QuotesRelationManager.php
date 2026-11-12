<?php

namespace App\Filament\Resources\ExternalUserResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class QuotesRelationManager extends RelationManager
{
    protected static string $relationship = 'quotes';

    public static function getTitle(\Illuminate\Database\Eloquent\Model $ownerRecord, string $pageClass): string
    {
        return app()->getLocale() === 'ar' ? 'طلبات التسعير والاستشارات الفنية' : 'Inquiries & Consultation Quotes';
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\TextInput::make('name')
                    ->label($isAr ? 'الاسم' : 'Name')
                    ->disabled(),
                Forms\Components\TextInput::make('phone')
                    ->label($isAr ? 'الهاتف' : 'Phone')
                    ->disabled(),
                Forms\Components\TextInput::make('project_type')
                    ->label($isAr ? 'نوع المشروع' : 'Project Type')
                    ->disabled(),
                Forms\Components\TextInput::make('calculated_cfm')
                    ->label($isAr ? 'قيمة CFM المحسوبة' : 'Calculated CFM')
                    ->disabled(),
                Forms\Components\TextInput::make('suggested_model')
                    ->label($isAr ? 'الموديل المقترح' : 'Suggested Model')
                    ->disabled(),
                Forms\Components\Select::make('status')
                    ->label($isAr ? 'حالة الطلب' : 'Status')
                    ->options([
                        'new' => $isAr ? 'جديد' : 'New',
                        'contacted' => $isAr ? 'تم التواصل' : 'Contacted',
                        'boq_sent' => $isAr ? 'أُرسل جدول الكميات' : 'BOQ Sent',
                        'closed' => $isAr ? 'مغلق' : 'Closed',
                        'cancelled' => $isAr ? 'ملغي' : 'Cancelled',
                    ]),
                Forms\Components\Textarea::make('message')
                    ->label($isAr ? 'الرسالة' : 'Message')
                    ->disabled()
                    ->columnSpanFull(),
                Forms\Components\Textarea::make('admin_notes')
                    ->label($isAr ? 'ملاحظات فريق المبيعات' : 'Sales / Admin Notes')
                    ->columnSpanFull(),
            ]);
    }

    public function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->recordTitleAttribute('name')
            ->columns([
                Tables\Columns\TextColumn::make('created_at')
                    ->label($isAr ? 'تاريخ الطلب' : 'Date')
                    ->dateTime('d M Y - H:i')
                    ->sortable(),

                Tables\Columns\TextColumn::make('source')
                    ->label($isAr ? 'المصدر' : 'Source')
                    ->badge()
                    ->color('info'),

                Tables\Columns\TextColumn::make('project_type')
                    ->label($isAr ? 'المشروع' : 'Project')
                    ->badge(),

                Tables\Columns\TextColumn::make('calculated_cfm')
                    ->label($isAr ? 'تدفق CFM' : 'CFM')
                    ->formatStateUsing(fn ($state) => $state ? "{$state} CFM" : '—'),

                Tables\Columns\TextColumn::make('suggested_model')
                    ->label($isAr ? 'الموديل' : 'Model')
                    ->placeholder('—'),

                Tables\Columns\TextColumn::make('status')
                    ->label($isAr ? 'الحالة' : 'Status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'new' => 'danger',
                        'contacted' => 'warning',
                        'boq_sent' => 'info',
                        'closed' => 'success',
                        default => 'gray',
                    }),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make()
                    ->visible(fn (): bool => (bool) auth()->user()?->hasPermission('manage_quotes')),
            ]);
    }
}
