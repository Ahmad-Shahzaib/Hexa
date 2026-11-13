<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ExternalUserResource\Pages;
use App\Filament\Resources\ExternalUserResource\RelationManagers;
use App\Models\User;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class ExternalUserResource extends Resource
{
    protected static ?string $model = User::class;

    protected static ?string $slug = 'external-users';

    protected static ?string $navigationIcon = 'heroicon-o-identification';

    protected static ?int $navigationSort = 2;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'إدارة المستخدمين' : 'User Management';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المستخدمون الخارجيون (العملاء)' : 'External Users (Customers)';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'عميل مسجل' : 'Registered Customer';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المستخدمون الخارجيون (العملاء)' : 'External Users (Customers)';
    }

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getEloquentQuery()->count() ?: null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'primary';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['view_external_customers', 'manage_external_customers']);
    }

    public static function canView(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('view_external_customers');
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_external_customers');
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_external_customers');
    }

    public static function canDeleteAny(): bool
    {
        return false;
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->where('user_type', User::TYPE_EXTERNAL)
            ->withCount(['quotes', 'savedCalculations']);
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Section::make($isAr ? 'الملف التعريفي للعميل' : 'Customer Profile')
                    ->description($isAr ? 'البيانات المسجلة عبر الموقع الإلكتروني وحالة الحساب' : 'Public site registered data and account status')
                    ->schema([
                        Forms\Components\TextInput::make('name')
                            ->label($isAr ? 'الاسم الكامل' : 'Full Name')
                            ->required()
                            ->maxLength(255),

                        Forms\Components\TextInput::make('email')
                            ->label($isAr ? 'البريد الإلكتروني' : 'Email Address')
                            ->email()
                            ->required()
                            ->maxLength(255),

                        Forms\Components\TextInput::make('company')
                            ->label($isAr ? 'اسم الشركة / المؤسسة' : 'Company Name')
                            ->placeholder($isAr ? 'شركة أو مؤسسة العميل' : 'Customer company / firm')
                            ->maxLength(255),

                        Forms\Components\TextInput::make('phone')
                            ->label($isAr ? 'رقم الهاتف / الجوال' : 'Phone Number')
                            ->tel()
                            ->maxLength(50),

                        Forms\Components\Toggle::make('is_active')
                            ->label($isAr ? 'حالة الحساب نشط' : 'Account Active')
                            ->helperText($isAr ? 'تعطيل الحساب يمنع العميل من تسجيل الدخول وطلب عروض الأسعار' : 'Deactivating blocks customer from logging in or submitting quotes')
                            ->default(true)
                            ->onColor('success')
                            ->offColor('danger'),

                        Forms\Components\DateTimePicker::make('last_login_at')
                            ->label($isAr ? 'آخر تسجيل دخول' : 'Last Login At')
                            ->disabled(),

                        Forms\Components\DateTimePicker::make('created_at')
                            ->label($isAr ? 'تاريخ التسجيل بالموقع' : 'Registration Date')
                            ->disabled(),
                    ])
                    ->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label($isAr ? 'اسم العميل' : 'Customer Name')
                    ->searchable()
                    ->sortable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('email')
                    ->label($isAr ? 'البريد الإلكتروني' : 'Email')
                    ->searchable()
                    ->copyable()
                    ->icon('heroicon-m-envelope'),

                Tables\Columns\TextColumn::make('company')
                    ->label($isAr ? 'الشركة' : 'Company')
                    ->searchable()
                    ->placeholder('—'),

                Tables\Columns\TextColumn::make('phone')
                    ->label($isAr ? 'رقم الهاتف' : 'Phone')
                    ->searchable()
                    ->copyable()
                    ->placeholder('—'),

                Tables\Columns\TextColumn::make('quotes_count')
                    ->label($isAr ? 'الطلبات' : 'Quotes')
                    ->counts('quotes')
                    ->badge()
                    ->color('info')
                    ->sortable(),

                Tables\Columns\TextColumn::make('saved_calculations_count')
                    ->label($isAr ? 'حسابات CFM' : 'CFM Saves')
                    ->counts('savedCalculations')
                    ->badge()
                    ->color('warning')
                    ->sortable(),

                Tables\Columns\IconColumn::make('is_active')
                    ->label($isAr ? 'الحالة' : 'Status')
                    ->boolean()
                    ->trueIcon('heroicon-o-check-circle')
                    ->falseIcon('heroicon-o-no-symbol')
                    ->trueColor('success')
                    ->falseColor('danger')
                    ->sortable(),

                Tables\Columns\TextColumn::make('created_at')
                    ->label($isAr ? 'تاريخ التسجيل' : 'Registered')
                    ->dateTime('d M Y - H:i')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\TernaryFilter::make('is_active')
                    ->label($isAr ? 'حالة الحساب' : 'Account Status')
                    ->placeholder($isAr ? 'جميع العملاء' : 'All Customers')
                    ->trueLabel($isAr ? 'الحسابات النشطة' : 'Active Only')
                    ->falseLabel($isAr ? 'الحسابات المعطلة / المحظورة' : 'Blocked / Inactive'),
            ])
            ->actions([
                Tables\Actions\ViewAction::make()
                    ->visible(fn (User $record): bool => static::canView($record)),
                Tables\Actions\EditAction::make()
                    ->visible(fn (User $record): bool => static::canEdit($record)),

                Tables\Actions\Action::make('toggle_block')
                    ->visible(fn (User $record): bool => static::canEdit($record))
                    ->label(fn (User $record) => $record->is_active 
                        ? ($isAr ? 'حظر / تعطيل' : 'Block / Deactivate') 
                        : ($isAr ? 'إلغاء الحظر' : 'Unblock')
                    )
                    ->icon(fn (User $record) => $record->is_active ? 'heroicon-o-no-symbol' : 'heroicon-o-check')
                    ->color(fn (User $record) => $record->is_active ? 'danger' : 'success')
                    ->requiresConfirmation()
                    ->modalHeading(fn (User $record) => $record->is_active 
                        ? ($isAr ? 'تأكيد حظر العميل' : 'Confirm Customer Block') 
                        : ($isAr ? 'تأكيد تنشيط حساب العميل' : 'Confirm Customer Activation')
                    )
                    ->modalDescription(fn (User $record) => $record->is_active 
                        ? ($isAr ? 'هل أنت متأكد من حظر هذا العميل؟ لن يتمكن من تسجيل الدخول أو استخدام حاسبة CFM المحفوظة.' : 'Are you sure you want to block this customer? They will not be able to log in or save CFM results.')
                        : ($isAr ? 'سيتم إعادة تمكين العميل من الدخول وتقديم الطلبات.' : 'The customer will be re-enabled to log in and submit quote requests.')
                    )
                    ->action(function (User $record) use ($isAr) {
                        $record->is_active = ! $record->is_active;
                        $record->save();

                        Notification::make()
                            ->title($record->is_active 
                                ? ($isAr ? 'تم تنشيط حساب العميل' : 'Customer Account Activated') 
                                : ($isAr ? 'تم حظر / تعطيل حساب العميل' : 'Customer Account Blocked')
                            )
                            ->success()
                            ->send();
                    }),
            ])
            ->bulkActions([
                // No bulk delete to preserve history
            ])
            ->recordUrl(fn (User $record): string => static::canEdit($record)
                ? static::getUrl('edit', ['record' => $record])
                : static::getUrl('view', ['record' => $record]));
    }

    public static function getRelations(): array
    {
        return [
            RelationManagers\QuotesRelationManager::class,
            RelationManagers\CalculationsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListExternalUsers::route('/'),
            'view' => Pages\ViewExternalUser::route('/{record}'),
            'edit' => Pages\EditExternalUser::route('/{record}/edit'),
        ];
    }
}
