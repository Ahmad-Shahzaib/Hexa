<?php

namespace App\Filament\Resources;

use App\Filament\Resources\InternalUserResource\Pages;
use App\Models\User;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;

class InternalUserResource extends Resource
{
    protected static ?string $model = User::class;

    protected static ?string $slug = 'internal-users';

    protected static ?string $navigationIcon = 'heroicon-o-user-group';

    protected static ?int $navigationSort = 1;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'إدارة المستخدمين' : 'User Management';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المستخدمون الداخليون (فريق العمل)' : 'Internal Users (Staff)';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'مستخدم داخلي' : 'Staff Member';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المستخدمون الداخليون' : 'Internal Users';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['view_internal_users', 'manage_internal_users']);
    }

    public static function canView(Model $record): bool
    {
        return static::canViewAny();
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_internal_users');
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_internal_users');
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('manage_internal_users');
    }

    public static function canDeleteAny(): bool
    {
        return false;
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->where('user_type', User::TYPE_INTERNAL);
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Section::make($isAr ? 'بيانات حساب الموظف (عربي وإنجليزي)' : 'Staff Login & Bilingual Identity (EN & AR)')
                    ->description($isAr ? 'أدخل بيانات الموظف باللغتين العربية والإنجليزية وحدد صلاحياته الإدارية' : 'Enter staff details in both Arabic and English tabs and manage login credentials & role assignments')
                    ->schema([
                        Forms\Components\Tabs::make('StaffBilingualIdentity')
                            ->tabs([
                                Forms\Components\Tabs\Tab::make('arabic_identity')
                                    ->label($isAr ? 'العربية (Arabic)' : 'Arabic (العربية)')
                                    ->icon('heroicon-m-language')
                                    ->schema([
                                        Forms\Components\TextInput::make('name_ar')
                                            ->label($isAr ? 'الاسم الكامل (بالعربية)' : 'Full Name (Arabic)')
                                            ->placeholder('مثال: أحمد الشهري')
                                            ->requiredWithout('name_en')
                                            ->maxLength(255),

                                        Forms\Components\TextInput::make('job_title_ar')
                                            ->label($isAr ? 'المسمى الوظيفي (بالعربية)' : 'Job Title / Position (Arabic)')
                                            ->placeholder('مثال: مدير المبيعات الهندسية')
                                            ->maxLength(255),
                                    ])
                                    ->columns(2),

                                Forms\Components\Tabs\Tab::make('english_identity')
                                    ->label($isAr ? 'الإنجليزية (English)' : 'English')
                                    ->icon('heroicon-m-globe-alt')
                                    ->schema([
                                        Forms\Components\TextInput::make('name_en')
                                            ->label($isAr ? 'الاسم الكامل (بالإنجليزية)' : 'Full Name (English)')
                                            ->placeholder('e.g. Ahmed Al-Shehri')
                                            ->requiredWithout('name_ar')
                                            ->maxLength(255),

                                        Forms\Components\TextInput::make('job_title_en')
                                            ->label($isAr ? 'المسمى الوظيفي (بالإنجليزية)' : 'Job Title / Position (English)')
                                            ->placeholder('e.g. Engineering Sales Manager')
                                            ->maxLength(255),
                                    ])
                                    ->columns(2),
                            ])
                            ->columnSpanFull(),

                        Forms\Components\Hidden::make('name'),

                        Forms\Components\TextInput::make('email')
                            ->label($isAr ? 'البريد الإلكتروني المهني' : 'Work Email Address')
                            ->email()
                            ->required()
                            ->unique(User::class, 'email', ignoreRecord: true)
                            ->maxLength(255),

                        Forms\Components\TextInput::make('password')
                            ->label($isAr ? 'كلمة المرور' : 'Password')
                            ->password()
                            ->revealable()
                            ->dehydrateStateUsing(fn ($state) => filled($state) ? Hash::make($state) : null)
                            ->dehydrated(fn ($state) => filled($state))
                            ->required(fn (string $context): bool => $context === 'create')
                            ->helperText($isAr ? 'اترك الحقل فارغاً في حال عدم الرغبة بتغيير كلمة المرور' : 'Leave blank to keep existing password when editing'),

                        Forms\Components\Select::make('role_id')
                            ->label($isAr ? 'الدور الإداري المخصص' : 'Assigned Role')
                            ->required()
                            ->options(fn () => \App\Models\Role::all()->mapWithKeys(fn ($r) => [$r->id => $r->label_en . ' / ' . $r->label_ar]))
                            ->reactive()
                            ->afterStateUpdated(function ($state, callable $set) {
                                $role = \App\Models\Role::find($state);
                                if ($role) {
                                    $set('role', $role->name);
                                }
                            })
                            ->default(fn () => \App\Models\Role::where('name', User::ROLE_CONTENT_EDITOR)->first()?->id)
                            ->native(false),

                        Forms\Components\Hidden::make('role')
                            ->default(User::ROLE_CONTENT_EDITOR),

                        Forms\Components\TextInput::make('phone')
                            ->label($isAr ? 'رقم الهاتف / الجوال' : 'Phone Number')
                            ->tel()
                            ->maxLength(50),

                        Forms\Components\Toggle::make('is_active')
                            ->label($isAr ? 'حالة الحساب نشطة' : 'Account Active')
                            ->helperText($isAr ? 'عند التعطيل لن يتمكن المستخدم من تسجيل الدخول (دون حذفه)' : 'When deactivated, user is prevented from logging in without deletion')
                            ->default(true)
                            ->onColor('success')
                            ->offColor('danger'),
                    ])
                    ->columns(2),

                Forms\Components\Section::make($isAr ? 'صلاحيات مخصصة إضافية للموظف (خانات اختيار)' : 'Custom Direct Permissions (Checkboxes)')
                    ->description($isAr ? 'يمكنك منح هذا الموظف صلاحيات إضافية محددة عبر خانات الاختيار، تتجاوز أو تكمل صلاحيات دوره الأساسي' : 'Grant additional granular permissions directly to this staff member via checkboxes')
                    ->collapsible()
                    ->collapsed(fn (?User $record) => empty($record?->custom_permissions))
                    ->schema([
                        Forms\Components\CheckboxList::make('custom_permissions')
                            ->label($isAr ? 'الصلاحيات الإضافية الممنوحة' : 'Direct Permissions Granted')
                            ->options(\App\Services\PermissionRegistry::flatOptions())
                            ->descriptions(function () {
                                $descriptions = [];
                                foreach (\App\Services\PermissionRegistry::getGrouped() as $group) {
                                    foreach ($group['permissions'] as $key => $info) {
                                        $descriptions[$key] = $info['description'];
                                    }
                                }
                                return $descriptions;
                            })
                            ->columns(['default' => 1, 'sm' => 2, 'lg' => 3])
                            ->bulkToggleable()
                            ->searchable(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label($isAr ? 'الاسم (عربي / إنجليزي)' : 'Name (EN / AR)')
                    ->state(fn (User $record): string => $record->localized_name)
                    ->description(function (User $record) use ($isAr): ?string {
                        $otherName = $isAr ? $record->name_en : $record->name_ar;
                        $job = $record->localized_job_title;
                        $parts = array_filter([
                            filled($otherName) && $otherName !== $record->localized_name ? $otherName : null,
                            filled($job) ? $job : null,
                        ]);
                        return !empty($parts) ? implode(' • ', $parts) : null;
                    })
                    ->searchable(['name', 'name_ar', 'name_en', 'job_title_ar', 'job_title_en'])
                    ->sortable()
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('email')
                    ->label($isAr ? 'البريد الإلكتروني' : 'Email')
                    ->searchable()
                    ->copyable()
                    ->icon('heroicon-m-envelope'),

                Tables\Columns\TextColumn::make('role')
                    ->label($isAr ? 'الدور الوظيفي' : 'Role')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        User::ROLE_ADMIN => $isAr ? 'مدير نظام (Admin)' : 'Admin',
                        User::ROLE_CONTENT_EDITOR => $isAr ? 'محرر محتوى' : 'Content Editor',
                        User::ROLE_SALES => $isAr ? 'مبيعات (Sales)' : 'Sales',
                        User::ROLE_AUTHOR => $isAr ? 'كاتب (Author)' : 'Author',
                        default => $state,
                    })
                    ->color(fn (string $state): string => match ($state) {
                        User::ROLE_ADMIN => 'danger',
                        User::ROLE_CONTENT_EDITOR => 'warning',
                        User::ROLE_SALES => 'success',
                        User::ROLE_AUTHOR => 'info',
                        default => 'gray',
                    }),

                Tables\Columns\TextColumn::make('permissions_count')
                    ->label($isAr ? 'الصلاحيات الفعالة' : 'Active Permissions')
                    ->state(fn (User $record) => count($record->getAllPermissions()) . ' / ' . count(\App\Services\PermissionRegistry::allKeys()))
                    ->badge()
                    ->color('gray'),

                Tables\Columns\IconColumn::make('is_active')
                    ->label($isAr ? 'الحالة' : 'Status')
                    ->boolean()
                    ->trueIcon('heroicon-o-check-circle')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('success')
                    ->falseColor('danger')
                    ->sortable(),

                Tables\Columns\TextColumn::make('last_login_at')
                    ->label($isAr ? 'آخر دخول' : 'Last Login')
                    ->dateTime('d M Y - H:i')
                    ->placeholder('—')
                    ->sortable(),

                Tables\Columns\TextColumn::make('created_at')
                    ->label($isAr ? 'تاريخ الإنشاء' : 'Created')
                    ->date('d M Y')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('role')
                    ->label($isAr ? 'تصفية حسب الدور' : 'Filter by Role')
                    ->options([
                        User::ROLE_ADMIN => $isAr ? 'مدير النظام (Admin)' : 'Admin',
                        User::ROLE_CONTENT_EDITOR => $isAr ? 'محرر محتوى (Content Editor)' : 'Content Editor',
                        User::ROLE_SALES => $isAr ? 'المبيعات (Sales)' : 'Sales',
                        User::ROLE_AUTHOR => $isAr ? 'كاتب (Author)' : 'Author',
                    ]),

                Tables\Filters\TernaryFilter::make('is_active')
                    ->label($isAr ? 'حالة التفعيل' : 'Active Status')
                    ->placeholder($isAr ? 'الكل' : 'All')
                    ->trueLabel($isAr ? 'الحسابات النشطة فقط' : 'Active only')
                    ->falseLabel($isAr ? 'الحسابات المعطلة' : 'Deactivated only'),
            ])
            ->actions([
                Tables\Actions\ViewAction::make()
                    ->label($isAr ? 'عرض' : 'View')
                    ->visible(fn (User $record): bool => static::canView($record)),
                Tables\Actions\EditAction::make()
                    ->visible(fn (User $record): bool => static::canEdit($record)),

                Tables\Actions\Action::make('toggle_status')
                    ->visible(fn (User $record): bool => static::canEdit($record))
                    ->label(fn (User $record) => $record->is_active 
                        ? ($isAr ? 'تعطيل' : 'Deactivate') 
                        : ($isAr ? 'تفعيل' : 'Activate')
                    )
                    ->icon(fn (User $record) => $record->is_active ? 'heroicon-o-no-symbol' : 'heroicon-o-check')
                    ->color(fn (User $record) => $record->is_active ? 'danger' : 'success')
                    ->requiresConfirmation()
                    ->modalHeading(fn (User $record) => $record->is_active 
                        ? ($isAr ? 'تأكيد تعطيل الحساب' : 'Confirm Deactivation') 
                        : ($isAr ? 'تأكيد تفعيل الحساب' : 'Confirm Activation')
                    )
                    ->modalDescription(fn (User $record) => $record->is_active 
                        ? ($isAr ? 'هل أنت متأكد من تعطيل هذا الحساب؟ لن يتم حذفه ولكن سيُمنع الموظف من تسجيل الدخول.' : 'Are you sure you want to deactivate this account? It will not be deleted, but the employee will not be able to log in.')
                        : ($isAr ? 'سيتم إعادة تمكين الموظف من تسجيل الدخول واستخدام لوحة التحكم.' : 'The employee will be allowed to log into the admin panel again.')
                    )
                    ->action(function (User $record) use ($isAr) {
                        // Prevent disabling self
                        if ($record->id === auth()->id()) {
                            Notification::make()
                                ->title($isAr ? 'تعذر الإجراء' : 'Action Denied')
                                ->body($isAr ? 'لا يمكنك تعطيل حسابك الشخصي الحالي.' : 'You cannot deactivate your own account.')
                                ->danger()
                                ->send();
                            return;
                        }

                        $record->is_active = ! $record->is_active;
                        $record->save();

                        Notification::make()
                            ->title($record->is_active 
                                ? ($isAr ? 'تم تفعيل الحساب' : 'Account Activated') 
                                : ($isAr ? 'تم تعطيل الحساب بنجاح' : 'Account Deactivated')
                            )
                            ->success()
                            ->send();
                    }),
            ])
            ->bulkActions([
                // Intentionally no bulk delete action to honor requirement "Deactivate option (don't delete)"
            ])
            ->recordUrl(fn (User $record): ?string => static::canEdit($record) ? static::getUrl('edit', ['record' => $record]) : null)
            ->recordAction(fn (User $record): ?string => static::canEdit($record) ? null : 'view');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListInternalUsers::route('/'),
            'create' => Pages\CreateInternalUser::route('/create'),
            'edit' => Pages\EditInternalUser::route('/{record}/edit'),
        ];
    }

    /**
     * Keep primary name and role slug synced with bilingual form fields.
     */
    public static function normalizeStaffPayload(array $data): array
    {
        $nameEn = trim((string) ($data['name_en'] ?? ''));
        $nameAr = trim((string) ($data['name_ar'] ?? ''));

        if ($nameEn !== '' || $nameAr !== '') {
            $data['name'] = $nameEn !== '' ? $nameEn : $nameAr;
        }

        if (!empty($data['role_id'])) {
            $role = \App\Models\Role::find($data['role_id']);
            if ($role) {
                $data['role'] = $role->name;
            }
        }

        return $data;
    }
}
