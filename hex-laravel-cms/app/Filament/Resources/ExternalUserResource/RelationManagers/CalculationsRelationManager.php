<?php

namespace App\Filament\Resources\ExternalUserResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class CalculationsRelationManager extends RelationManager
{
    protected static string $relationship = 'savedCalculations';

    public static function getTitle(\Illuminate\Database\Eloquent\Model $ownerRecord, string $pageClass): string
    {
        return app()->getLocale() === 'ar' ? 'حسابات تدفق الهواء المحفوظة (CFM)' : 'Saved CFM Airflow Calculations';
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\TextInput::make('room_name')
                    ->label($isAr ? 'اسم الغرفة / الفراغ' : 'Room / Space Name')
                    ->disabled(),
                Forms\Components\TextInput::make('room_type')
                    ->label($isAr ? 'نوع الاستخدام' : 'Room Type')
                    ->disabled(),
                Forms\Components\TextInput::make('calculated_cfm')
                    ->label($isAr ? 'تدفق الهواء المطلوب (CFM)' : 'Required CFM')
                    ->disabled(),
                Forms\Components\TextInput::make('suggested_model')
                    ->label($isAr ? 'الموديل الموصى به' : 'Suggested Model')
                    ->disabled(),
                Forms\Components\TextInput::make('volume_m3')
                    ->label($isAr ? 'الحجم (م³)' : 'Volume (m³)')
                    ->disabled(),
                Forms\Components\TextInput::make('required_ach')
                    ->label($isAr ? 'مرات تبديل الهواء (ACH)' : 'Air Changes/Hour (ACH)')
                    ->disabled(),
                Forms\Components\Textarea::make('notes')
                    ->label($isAr ? 'ملاحظات' : 'Notes')
                    ->columnSpanFull()
                    ->disabled(),
            ]);
    }

    public function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->recordTitleAttribute('room_name')
            ->columns([
                Tables\Columns\TextColumn::make('created_at')
                    ->label($isAr ? 'تاريخ الحفظ' : 'Saved Date')
                    ->dateTime('d M Y - H:i')
                    ->sortable(),

                Tables\Columns\TextColumn::make('room_name')
                    ->label($isAr ? 'اسم الغرفة' : 'Room Name')
                    ->placeholder('—')
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('room_type')
                    ->label($isAr ? 'نوع الغرفة' : 'Room Type')
                    ->badge(),

                Tables\Columns\TextColumn::make('dimensions')
                    ->label($isAr ? 'الأبعاد (ط × ع × ا)' : 'Dimensions')
                    ->state(fn ($record) => "{$record->length} × {$record->width} × {$record->height} m"),

                Tables\Columns\TextColumn::make('calculated_cfm')
                    ->label($isAr ? 'تدفق CFM' : 'CFM')
                    ->weight('bold')
                    ->color('primary')
                    ->formatStateUsing(fn ($state) => "{$state} CFM"),

                Tables\Columns\TextColumn::make('suggested_model')
                    ->label($isAr ? 'الموديل المقترح' : 'Suggested Model')
                    ->badge()
                    ->color('success'),
            ])
            ->actions([
                Tables\Actions\ViewAction::make(),
            ]);
    }
}
