<?php

namespace App\Filament\Resources;

use App\Filament\Resources\RoleResource\Pages;
use App\Models\Role;
use App\Models\User;
use App\Services\PermissionRegistry;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class RoleResource extends Resource
{
    protected static ?string $model = Role::class;

    protected static ?string $slug = 'roles-permissions';

    protected static ?string $navigationIcon = 'heroicon-o-shield-check';

    protected static ?int $navigationSort = 3;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'إدارة المستخدمين' : 'User Management';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الأدوار والصلاحيات' : 'Roles & Permissions';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'دور إداري وصلاحيات' : 'Role & Permissions';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الأدوار والصلاحيات' : 'Roles & Permissions';
    }

    public static function canViewAny(): bool
    {
        $user = auth()->user();
        return $user && $user->is_active && ($user->role === User::ROLE_ADMIN || $user->hasPermission('manage_roles_permissions'));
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
        return static::canViewAny() && ! ($record instanceof Role && $record->is_system);
    }

    public static function canDeleteAny(): bool
    {
        return false;
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';
        $grouped = PermissionRegistry::getGrouped();

        $permissionSections = [];
        foreach ($grouped as $groupKey => $group) {
            $options = [];
            $descriptions = [];
            foreach ($group['permissions'] as $pKey => $pInfo) {
                $options[$pKey] = $pInfo['label'];
                $descriptions[$pKey] = $pInfo['description'];
            }

            $permissionSections[] = Forms\Components\Section::make($group['title'])
                ->description($group['description'])
                ->icon($group['icon'])
                ->collapsible()
                ->collapsed(false)
                ->schema([
                    Forms\Components\CheckboxList::make('perms_' . $groupKey)
                        ->label('')
                        ->options($options)
                        ->descriptions($descriptions)
                        ->columns(['default' => 1, 'sm' => 2, 'lg' => 3])
                        ->bulkToggleable()
                        ->searchable(),
                ]);
        }

        return $form
            ->schema([
                Forms\Components\Section::make($isAr ? 'البيانات الأساسية للدور الإداري (عربي وإنجليزي)' : 'Bilingual Role Definition (AR & EN)')
                    ->description($isAr ? 'أدخل اسم الدور ووصفه باللغتين العربية والإنجليزية' : 'Enter the role name and description in both Arabic and English tabs')
                    ->schema([
                        Forms\Components\Tabs::make('RoleBilingualDetails')
                            ->tabs([
                                Forms\Components\Tabs\Tab::make('arabic_role')
                                    ->label($isAr ? 'العربية (Arabic)' : 'Arabic (العربية)')
                                    ->icon('heroicon-m-language')
                                    ->schema([
                                        Forms\Components\TextInput::make('label_ar')
                                            ->label($isAr ? 'اسم الدور (باللغة العربية)' : 'Role Name (Arabic)')
                                            ->requiredWithout('label_en')
                                            ->maxLength(150)
                                            ->placeholder('مثال: مشرف التسويق والمحتوى'),

                                        Forms\Components\Textarea::make('description_ar')
                                            ->label($isAr ? 'وصف الدور والمسؤوليات (بالعربية)' : 'Role Description (Arabic)')
                                            ->rows(2)
                                            ->placeholder('اكتب نبذة مختصرة عن نطاق عمل هذا الدور...'),
                                    ]),

                                Forms\Components\Tabs\Tab::make('english_role')
                                    ->label($isAr ? 'الإنجليزية (English)' : 'English')
                                    ->icon('heroicon-m-globe-alt')
                                    ->schema([
                                        Forms\Components\TextInput::make('label_en')
                                            ->label($isAr ? 'اسم الدور (باللغة الإنجليزية)' : 'Role Name (English)')
                                            ->requiredWithout('label_ar')
                                            ->maxLength(150)
                                            ->placeholder('e.g. Marketing & Content Supervisor'),

                                        Forms\Components\Textarea::make('description_en')
                                            ->label($isAr ? 'وصف الدور والمسؤوليات (بالإنجليزية)' : 'Role Description (English)')
                                            ->rows(2)
                                            ->placeholder('Brief overview of responsibilities and access scope...'),
                                    ]),
                            ])
                            ->columnSpanFull(),

                        Forms\Components\Hidden::make('description'),
                    ]),

                Forms\Components\Section::make($isAr ? 'مصفوفة الصلاحيات (حدد الصلاحيات عبر خانات الاختيار)' : 'Permissions Matrix (Assign via Checkboxes)')
                    ->description($isAr ? 'اختر الصلاحيات الممنوحة لهذا الدور بدقة. يمكنك استخدام "تحديد الكل" في كل قسم.' : 'Select the exact permissions granted to this role. You can use "Select All" per module.')
                    ->schema($permissionSections),
            ]);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';
        $totalPermsCount = count(PermissionRegistry::allKeys());

        return $table
            ->columns([
                Tables\Columns\TextColumn::make('label')
                    ->label($isAr ? 'اسم الدور (عربي / إنجليزي)' : 'Role Name (EN / AR)')
                    ->state(fn (Role $record): string => $record->label)
                    ->description(function (Role $record) use ($isAr): ?string {
                        $otherLabel = $isAr ? $record->label_en : $record->label_ar;
                        $desc = $record->localized_description;
                        $parts = array_filter([
                            filled($otherLabel) && $otherLabel !== $record->label ? $otherLabel : null,
                            filled($desc) ? $desc : null,
                        ]);
                        return !empty($parts) ? implode(' • ', $parts) : null;
                    })
                    ->searchable(['label_ar', 'label_en', 'description', 'description_ar', 'description_en'])
                    ->weight('bold'),

                Tables\Columns\TextColumn::make('permissions_count')
                    ->label($isAr ? 'عدد الصلاحيات' : 'Permissions')
                    ->state(function (Role $record) use ($totalPermsCount): string {
                        $count = count($record->permissions ?? []);
                        return "{$count} / {$totalPermsCount}";
                    })
                    ->badge()
                    ->color(fn (Role $record) => count($record->permissions ?? []) > 0 ? 'success' : 'gray'),

                Tables\Columns\TextColumn::make('users_count')
                    ->label($isAr ? 'الموظفون المعينون' : 'Assigned Staff')
                    ->counts('users')
                    ->badge()
                    ->color('info')
                    ->icon('heroicon-m-users'),

                Tables\Columns\IconColumn::make('is_system')
                    ->label($isAr ? 'دور نظام أساسي' : 'System Role')
                    ->boolean()
                    ->trueIcon('heroicon-s-lock-closed')
                    ->falseIcon('heroicon-o-lock-open')
                    ->trueColor('gray')
                    ->falseColor('success')
                    ->tooltip(fn (Role $record) => $record->is_system 
                        ? ($isAr ? 'دور نظام محمي من الحذف' : 'System-locked role') 
                        : ($isAr ? 'دور مخصص قابل للتعديل والحذف' : 'Custom role')),

                Tables\Columns\TextColumn::make('updated_at')
                    ->label($isAr ? 'آخر تحديث' : 'Last Updated')
                    ->dateTime('d M Y, h:i A')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->actions([
                Tables\Actions\EditAction::make()
                    ->label($isAr ? 'تعديل الصلاحيات' : 'Edit Permissions'),

                Tables\Actions\DeleteAction::make()
                    ->label($isAr ? 'حذف الدور' : 'Delete Role')
                    ->visible(fn (Role $record) => ! $record->is_system)
                    ->before(function (Tables\Actions\DeleteAction $action, Role $record) use ($isAr) {
                        if ($record->users()->count() > 0) {
                            Notification::make()
                                ->danger()
                                ->title($isAr ? 'لا يمكن حذف هذا الدور' : 'Cannot delete role')
                                ->body($isAr 
                                    ? 'هذا الدور معين حالياً لموظفين في النظام. يرجى نقل الموظفين إلى دور آخر أولاً.' 
                                    : 'This role is currently assigned to active staff members. Reassign them first.')
                                ->send();
                            $action->halt();
                        }
                    }),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListRoles::route('/'),
            'create' => Pages\CreateRole::route('/create'),
            'edit' => Pages\EditRole::route('/{record}/edit'),
        ];
    }

    /**
     * Normalize bilingual role labels/descriptions, auto-generate unique slug on create, and pack permission checkboxes.
     */
    public static function packRolePayload(array $data, bool $isCreate = false): array
    {
        $labelAr = trim((string) ($data['label_ar'] ?? ''));
        $labelEn = trim((string) ($data['label_en'] ?? ''));
        $data['label_ar'] = $labelAr !== '' ? $labelAr : $labelEn;
        $data['label_en'] = $labelEn !== '' ? $labelEn : $labelAr;

        if ($isCreate && empty($data['name'])) {
            $base = Str::slug($data['label_en'] ?: $data['label_ar'], '_');
            if ($base === '') {
                $base = 'role_' . substr(md5(($data['label_ar'] ?? '') . microtime(true)), 0, 8);
            }
            $base = substr($base, 0, 45);
            $slug = $base;
            $counter = 2;
            while (Role::where('name', $slug)->exists()) {
                $slug = $base . '_' . $counter;
                $counter++;
            }
            $data['name'] = $slug;
        } else {
            unset($data['name']);
        }

        $descAr = trim((string) ($data['description_ar'] ?? ''));
        $descEn = trim((string) ($data['description_en'] ?? ''));
        $data['description'] = $descEn !== '' ? $descEn : $descAr;

        $perms = [];
        foreach (array_keys(PermissionRegistry::getGrouped()) as $groupKey) {
            if (!empty($data['perms_' . $groupKey])) {
                $perms = array_merge($perms, (array) $data['perms_' . $groupKey]);
            }
            unset($data['perms_' . $groupKey]);
        }
        $data['permissions'] = array_values(array_unique($perms));

        return $data;
    }
}
