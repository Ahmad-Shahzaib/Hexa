<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class DealerApplication extends Model
{
    use HasFactory;

    protected $fillable = [
        'company_name',
        'cr_number',
        'contact_person',
        'role',
        'phone',
        'email',
        'region',
        'city',
        'business_type',
        'branches_count',
        'categories',
        'expected_monthly_volume',
        'has_existing_showroom',
        'notes',
        'cr_certificate_path',
        'cr_certificate_name',
        'tax_certificate_path',
        'tax_certificate_name',
        'national_address_certificate_path',
        'national_address_certificate_name',
        'additional_document_path',
        'additional_document_name',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'categories' => 'array',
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

    protected $appends = [
        'cr_certificate_url',
        'tax_certificate_url',
        'national_address_certificate_url',
        'additional_document_url',
    ];

    public function getCrCertificateUrlAttribute(): ?string
    {
        return $this->cr_certificate_path ? Storage::disk('public')->url($this->cr_certificate_path) : null;
    }

    public function getTaxCertificateUrlAttribute(): ?string
    {
        return $this->tax_certificate_path ? Storage::disk('public')->url($this->tax_certificate_path) : null;
    }

    public function getNationalAddressCertificateUrlAttribute(): ?string
    {
        return $this->national_address_certificate_path ? Storage::disk('public')->url($this->national_address_certificate_path) : null;
    }

    public function getAdditionalDocumentUrlAttribute(): ?string
    {
        return $this->additional_document_path ? Storage::disk('public')->url($this->additional_document_path) : null;
    }

    /**
     * Scope for filtering by status.
     */
    public function scopeStatus($query, string $status)
    {
        return $query->where('status', $status);
    }
}
