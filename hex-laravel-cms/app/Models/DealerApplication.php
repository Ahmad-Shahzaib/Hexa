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
        'cr_certificates',
        'tax_certificates',
        'national_address_certificates',
        'additional_documents',
        'attachments',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'categories' => 'array',
        'cr_certificates' => 'array',
        'tax_certificates' => 'array',
        'national_address_certificates' => 'array',
        'additional_documents' => 'array',
        'attachments' => 'array',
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
        'cr_certificates_urls',
        'tax_certificates_urls',
        'national_address_certificates_urls',
        'additional_documents_urls',
        'attachments_urls',
    ];

    public function getCrCertificatesUrlsAttribute(): array
    {
        $paths = $this->cr_certificates;
        if (!is_array($paths)) {
            return $this->cr_certificate_path ? [Storage::disk('public')->url($this->cr_certificate_path)] : [];
        }
        return array_values(array_filter(array_map(function ($item) {
            $path = is_array($item) ? ($item['path'] ?? null) : $item;
            return $path ? Storage::disk('public')->url($path) : null;
        }, $paths)));
    }

    public function getTaxCertificatesUrlsAttribute(): array
    {
        $paths = $this->tax_certificates;
        if (!is_array($paths)) {
            return $this->tax_certificate_path ? [Storage::disk('public')->url($this->tax_certificate_path)] : [];
        }
        return array_values(array_filter(array_map(function ($item) {
            $path = is_array($item) ? ($item['path'] ?? null) : $item;
            return $path ? Storage::disk('public')->url($path) : null;
        }, $paths)));
    }

    public function getNationalAddressCertificatesUrlsAttribute(): array
    {
        $paths = $this->national_address_certificates;
        if (!is_array($paths)) {
            return $this->national_address_certificate_path ? [Storage::disk('public')->url($this->national_address_certificate_path)] : [];
        }
        return array_values(array_filter(array_map(function ($item) {
            $path = is_array($item) ? ($item['path'] ?? null) : $item;
            return $path ? Storage::disk('public')->url($path) : null;
        }, $paths)));
    }

    public function getAdditionalDocumentsUrlsAttribute(): array
    {
        $paths = $this->additional_documents;
        if (!is_array($paths)) {
            return $this->additional_document_path ? [Storage::disk('public')->url($this->additional_document_path)] : [];
        }
        return array_values(array_filter(array_map(function ($item) {
            $path = is_array($item) ? ($item['path'] ?? null) : $item;
            return $path ? Storage::disk('public')->url($path) : null;
        }, $paths)));
    }

    public function getAttachmentsUrlsAttribute(): array
    {
        $items = $this->attachments;
        if (!is_array($items)) {
            return [];
        }
        return array_values(array_map(function ($att) {
            if (is_array($att)) {
                $path = $att['path'] ?? null;
                $att['url'] = $path ? Storage::disk('public')->url($path) : null;
                return $att;
            }
            return [
                'path' => $att,
                'url' => Storage::disk('public')->url($att),
            ];
        }, $items));
    }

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
