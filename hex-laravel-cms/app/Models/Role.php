<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Role extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'label_ar',
        'label_en',
        'description',
        'description_ar',
        'description_en',
        'is_system',
        'permissions',
    ];

    protected $casts = [
        'is_system' => 'boolean',
        'permissions' => 'array',
    ];

    /**
     * Relationship with Users who hold this role.
     */
    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'role_id');
    }

    /**
     * Localized display label.
     */
    public function getLabelAttribute(): string
    {
        return app()->getLocale() === 'ar'
            ? ($this->label_ar ?: ($this->label_en ?: $this->name))
            : ($this->label_en ?: ($this->label_ar ?: $this->name));
    }

    /**
     * Localized description.
     */
    public function getLocalizedDescriptionAttribute(): ?string
    {
        return app()->getLocale() === 'ar'
            ? ($this->description_ar ?: ($this->description_en ?: $this->description))
            : ($this->description_en ?: ($this->description_ar ?: $this->description));
    }

    /**
     * Check if this role grants a given permission.
     */
    public function hasPermission(string $permission): bool
    {
        $perms = $this->permissions ?? [];
        return in_array('*', $perms, true) || in_array($permission, $perms, true);
    }

    /**
     * Scope to exclude customer/external roles.
     */
    public function scopeInternal($query)
    {
        return $query->where('name', '!=', 'customer');
    }
}
