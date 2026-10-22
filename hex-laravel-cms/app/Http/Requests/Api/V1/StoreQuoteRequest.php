<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'city' => ['nullable', 'string', 'max:100'],
            'project_type' => ['required', 'in:villa,commercial,hospitality,industrial'],
            'source' => ['nullable', 'in:home_consultation,contact_page,cfm_calculator,product_page'],
            'suggested_model' => ['nullable', 'string', 'max:255'],
            'calculated_cfm' => ['nullable', 'integer', 'min:0'],
            'message' => ['nullable', 'string', 'max:5000'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Client / Engineer name is required / الاسم مطلوب',
            'phone.required' => 'Phone or WhatsApp number is required / رقم الجوال مطلوب',
            'project_type.required' => 'Project type selection is required / نوع المشروع مطلوب',
        ];
    }
}
