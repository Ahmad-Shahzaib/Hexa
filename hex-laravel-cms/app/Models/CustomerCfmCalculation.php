<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CustomerCfmCalculation extends Model
{
    use HasFactory;

    protected $table = 'customer_cfm_calculations';

    protected $fillable = [
        'user_id',
        'room_type',
        'room_name',
        'length',
        'width',
        'height',
        'unit',
        'volume_m3',
        'required_ach',
        'calculated_cfm',
        'suggested_model',
        'notes',
    ];

    protected $casts = [
        'length' => 'float',
        'width' => 'float',
        'height' => 'float',
        'volume_m3' => 'float',
        'required_ach' => 'float',
        'calculated_cfm' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
