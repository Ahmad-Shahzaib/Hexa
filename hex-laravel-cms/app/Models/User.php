<?php

namespace App\Models;

use Filament\Models\Contracts\FilamentUser;
use Filament\Models\Contracts\HasAvatar;
use Filament\Panel;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements FilamentUser, HasAvatar
{
    use HasApiTokens, HasFactory, Notifiable;

    public const TYPE_INTERNAL = 'internal';
    public const TYPE_EXTERNAL = 'external';

    public const ROLE_ADMIN = 'admin';
    public const ROLE_CONTENT_EDITOR = 'content_editor';
    public const ROLE_SALES = 'sales';
    public const ROLE_AUTHOR = 'author';
    public const ROLE_CUSTOMER = 'customer';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'name_ar',
        'name_en',
        'email',
        'password',
        'user_type',
        'role',
        'role_id',
        'custom_permissions',
        'company',
        'job_title_ar',
        'job_title_en',
        'phone',
        'is_active',
        'avatar_url',
        'last_login_at',
    ];

    /**
     * Localized display name based on active locale.
     */
    public function getLocalizedNameAttribute(): string
    {
        if (app()->getLocale() === 'ar') {
            return $this->name_ar ?: ($this->name_en ?: $this->name);
        }

        return $this->name_en ?: ($this->name_ar ?: $this->name);
    }

    /**
     * Localized job title based on active locale.
     */
    public function getLocalizedJobTitleAttribute(): ?string
    {
        if (app()->getLocale() === 'ar') {
            return $this->job_title_ar ?: $this->job_title_en;
        }

        return $this->job_title_en ?: $this->job_title_ar;
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
            'custom_permissions' => 'array',
        ];
    }

    /**
     * Scope query to only internal staff users.
     */
    public function scopeInternal($query)
    {
        return $query->where('user_type', self::TYPE_INTERNAL);
    }

    /**
     * Scope query to only external customers.
     */
    public function scopeExternal($query)
    {
        return $query->where('user_type', self::TYPE_EXTERNAL);
    }

    /**
     * Determine if user is internal staff.
     */
    public function isInternal(): bool
    {
        return $this->user_type === self::TYPE_INTERNAL;
    }

    /**
     * Determine if user is an external customer.
     */
    public function isCustomer(): bool
    {
        return $this->user_type === self::TYPE_EXTERNAL || $this->role === self::ROLE_CUSTOMER;
    }

    /**
     * Role checks
     */
    public function isAdmin(): bool
    {
        return $this->role === self::ROLE_ADMIN;
    }

    public function isContentEditor(): bool
    {
        return $this->role === self::ROLE_CONTENT_EDITOR;
    }

    public function isSales(): bool
    {
        return $this->role === self::ROLE_SALES;
    }

    public function isAuthor(): bool
    {
        return $this->role === self::ROLE_AUTHOR;
    }

    public function hasRole(string|array $roles): bool
    {
        if (is_array($roles)) {
            return in_array($this->role, $roles, true);
        }
        return $this->role === $roles;
    }

    /**
     * Check if user has a specific permission.
     * Admin always has full wildcard clearance (*).
     * Checked against custom user permissions, linked Role model, and fallback default presets.
     */
    public function hasPermission(string $permission): bool
    {
        if (! $this->is_active) {
            return false;
        }

        // Admin has universal full permissions
        if ($this->role === self::ROLE_ADMIN) {
            return true;
        }

        // 1. Direct user custom permissions override
        $custom = $this->custom_permissions ?? [];
        if (in_array('*', $custom, true) || in_array($permission, $custom, true)) {
            return true;
        }

        // 2. Role relation permissions (authoritative when role_id is assigned)
        if ($this->roleRelation) {
            return $this->roleRelation->hasPermission($permission);
        }

        // 3. Fallback to default preset only when no Role model is linked
        $defaults = \App\Services\PermissionRegistry::defaultRolePermissions($this->role);
        return in_array($permission, $defaults, true);
    }

    /**
     * Check if user has at least one of the specified permissions.
     */
    public function hasAnyPermission(array $permissions): bool
    {
        foreach ($permissions as $permission) {
            if ($this->hasPermission($permission)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Get all active permissions for this user (role + custom).
     */
    public function getAllPermissions(): array
    {
        if ($this->role === self::ROLE_ADMIN) {
            return \App\Services\PermissionRegistry::allKeys();
        }

        $perms = [];
        if ($this->roleRelation) {
            $perms = $this->roleRelation->permissions ?? [];
        } else {
            $perms = \App\Services\PermissionRegistry::defaultRolePermissions($this->role);
        }

        $custom = $this->custom_permissions ?? [];
        return array_values(array_unique(array_merge($perms, $custom)));
    }

    /**
     * Relationships
     */
    public function roleRelation(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Role::class, 'role_id');
    }

    public function quotes(): HasMany
    {
        return $this->hasMany(ConsultationQuote::class, 'user_id');
    }

    public function savedCalculations(): HasMany
    {
        return $this->hasMany(CustomerCfmCalculation::class, 'user_id');
    }

    public function pdfExports(): HasMany
    {
        return $this->hasMany(CustomerPdfExport::class, 'user_id');
    }

    /**
     * Determine if user can access the Filament admin/crm panel.
     * Only active internal staff can access. Deactivated users cannot log in.
     */
    public function canAccessPanel(Panel $panel): bool
    {
        return (bool) $this->is_active && $this->user_type === self::TYPE_INTERNAL;
    }

    /**
     * Get the user's avatar URL for Filament topbar & profile.
     */
    public function getFilamentAvatarUrl(): ?string
    {
        if (!empty($this->avatar_url)) {
            return str_starts_with($this->avatar_url, 'http') || str_starts_with($this->avatar_url, '/')
                ? $this->avatar_url
                : asset('storage/' . $this->avatar_url);
        }

        return asset('assets/hex-avatar.png');
    }
}
