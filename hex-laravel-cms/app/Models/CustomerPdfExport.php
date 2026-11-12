<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CustomerPdfExport extends Model
{
    use HasFactory;

    protected $table = 'customer_pdf_exports';

    protected $fillable = [
        'user_id',
        'report_title',
        'room_type',
        'room_name',
        'length',
        'width',
        'height',
        'volume_m3',
        'required_ach',
        'calculated_cfm',
        'suggested_model',
        'matched_models',
        'pdf_path',
    ];

    protected $casts = [
        'length' => 'float',
        'width' => 'float',
        'height' => 'float',
        'volume_m3' => 'float',
        'required_ach' => 'float',
        'calculated_cfm' => 'integer',
        'matched_models' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
