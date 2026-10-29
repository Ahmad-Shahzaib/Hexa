<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function prepareForValidation(): void
    {
        $projectType = strtolower((string) ($this->input('project_type') ?? 'villa'));
        $mappedType = 'villa';
        if (str_contains($projectType, 'commercial') || str_contains($projectType, 'تجاري') || str_contains($projectType, 'مكتب')) {
            $mappedType = 'commercial';
        } elseif (str_contains($projectType, 'hospitality') || str_contains($projectType, 'فندق') || str_contains($projectType, 'مطعم') || str_contains($projectType, 'كافيه')) {
            $mappedType = 'hospitality';
        } elseif (str_contains($projectType, 'industrial') || str_contains($projectType, 'صناعي') || str_contains($projectType, 'مصنع') || str_contains($projectType, 'distributor') || str_contains($projectType, 'موزع')) {
            $mappedType = 'industrial';
        }

        $rawSource = (string) ($this->input('source') ?? 'contact_page');
        $validSources = ['home_consultation', 'contact_page', 'cfm_calculator', 'product_page', 'project_page'];
        $mappedSource = in_array($rawSource, $validSources, true) ? $rawSource : 'contact_page';

        $this->merge([
            'name' => $this->input('name') ?? $this->input('full_name'),
            'city' => $this->input('city') ?? $this->input('project_city'),
            'message' => $this->input('message') ?? $this->input('notes'),
            'project_type' => $mappedType,
            'source' => $mappedSource,
        ]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'city' => ['nullable', 'string', 'max:100'],
            'project_type' => ['required', 'in:villa,commercial,hospitality,industrial'],
            'source' => ['nullable', 'string', 'max:50'],
            'suggested_model' => ['nullable', 'string', 'max:255'],
            'calculated_cfm' => ['nullable', 'integer', 'min:0'],
            'message' => ['nullable', 'string', 'max:5000'],
            'document' => ['nullable', 'file', 'max:25600'],
            'attachment' => ['nullable', 'file', 'max:25600'],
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
