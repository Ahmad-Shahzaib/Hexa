<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ConsultationQuote extends Model
{
    use HasFactory;

    protected $fillable = [
        'source',
        'name',
        'phone',
        'email',
        'city',
        'project_type',
        'suggested_model',
        'calculated_cfm',
        'message',
        'document_path',
        'document_name',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'calculated_cfm' => 'integer',
    ];

    /**
     * Prevent null or empty status values from violating database constraints.
     */
    public function setStatusAttribute($value)
    {
        $this->attributes['status'] = (!empty($value) && $value !== '') 
            ? $value 
            : ($this->attributes['status'] ?? 'new');
    }

    /**
     * Scope for filtering by status.
     */
    public function scopeStatus($query, string $status)
    {
        return $query->where('status', $status);
    }
}
