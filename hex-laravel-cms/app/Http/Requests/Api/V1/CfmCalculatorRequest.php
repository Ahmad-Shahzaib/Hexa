<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class CfmCalculatorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'length' => ['required', 'numeric', 'min:0.5', 'max:200'],
            'width' => ['required', 'numeric', 'min:0.5', 'max:200'],
            'height' => ['required', 'numeric', 'min:1.0', 'max:50'],
            'ach' => ['required', 'integer', 'min:1', 'max:60'],
        ];
    }

    public function messages(): array
    {
        return [
            'length.required' => 'Room length is required / طول الغرفة مطلوب',
            'width.required' => 'Room width is required / عرض الغرفة مطلوب',
            'height.required' => 'Ceiling height is required / ارتفاع السقف مطلوب',
            'ach.required' => 'Air Changes per Hour (ACH) is required / معدل تبديل الهواء بالساعة مطلوب',
        ];
    }
}
