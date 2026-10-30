<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreDealerApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function prepareForValidation(): void
    {
        // Decode categories if received as JSON string or comma-separated
        $rawCategories = $this->input('categories');
        $categories = [];
        if (is_array($rawCategories)) {
            $categories = $rawCategories;
        } elseif (is_string($rawCategories) && !empty($rawCategories)) {
            $decoded = json_decode($rawCategories, true);
            $categories = is_array($decoded) ? $decoded : explode(',', $rawCategories);
        }

        $this->merge([
            'company_name' => $this->input('company_name') ?? $this->input('companyName'),
            'cr_number' => $this->input('cr_number') ?? $this->input('crNumber'),
            'contact_person' => $this->input('contact_person') ?? $this->input('contactPerson') ?? $this->input('full_name') ?? $this->input('name'),
            'role' => $this->input('role') ?? 'owner',
            'phone' => $this->input('phone'),
            'email' => $this->input('email'),
            'region' => $this->input('region'),
            'city' => $this->input('city') ?? $this->input('project_city'),
            'business_type' => $this->input('business_type') ?? $this->input('businessType'),
            'branches_count' => $this->input('branches_count') ?? $this->input('branchesCount'),
            'expected_monthly_volume' => $this->input('expected_monthly_volume') ?? $this->input('expectedMonthlyVolume'),
            'has_existing_showroom' => $this->input('has_existing_showroom') ?? $this->input('hasExistingShowroom') ?? 'yes',
            'notes' => $this->input('notes') ?? $this->input('message'),
            'categories' => $categories,
        ]);
    }

    public function rules(): array
    {
        return [
            'company_name' => ['required', 'string', 'max:255'],
            'cr_number' => ['nullable', 'string', 'max:50'],
            'contact_person' => ['required', 'string', 'max:255'],
            'role' => ['nullable', 'string', 'max:100'],
            'phone' => ['required', 'string', 'max:50'],
            'email' => ['nullable', 'email', 'max:255'],
            'region' => ['nullable', 'string', 'max:100'],
            'city' => ['nullable', 'string', 'max:150'],
            'business_type' => ['nullable', 'string', 'max:100'],
            'branches_count' => ['nullable', 'string', 'max:50'],
            'categories' => ['nullable', 'array'],
            'expected_monthly_volume' => ['nullable', 'string', 'max:100'],
            'has_existing_showroom' => ['nullable', 'string', 'max:50'],
            'notes' => ['nullable', 'string', 'max:5000'],

            // (1) Commercial Registration Certificate (Single or Multiple Files)
            'cr_certificate' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp', 'max:25600'],
            'cr_certificates' => ['nullable'],
            'cr_certificates.*' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp', 'max:25600'],

            // (2) Tax Registration Certificate (Single or Multiple Files)
            'tax_certificate' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp', 'max:25600'],
            'tax_certificates' => ['nullable'],
            'tax_certificates.*' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp', 'max:25600'],

            // (3) National Address Certificate (Single or Multiple Files)
            'national_address_certificate' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp', 'max:25600'],
            'national_address_certificates' => ['nullable'],
            'national_address_certificates.*' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp', 'max:25600'],

            // (4) Additional Supporting Documents or Showroom Photos (Single or Multiple Files)
            'additional_document' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp,xls,xlsx,zip', 'max:25600'],
            'additional_documents' => ['nullable'],
            'additional_documents.*' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp,xls,xlsx,zip', 'max:25600'],

            // (5) Generic Attachments Array
            'attachments' => ['nullable'],
            'attachments.*' => ['nullable', 'file', 'mimes:pdf,doc,docx,jpg,jpeg,png,webp,xls,xlsx,zip', 'max:25600'],
        ];
    }

    public function messages(): array
    {
        return [
            'company_name.required' => 'اسم المعرض أو المنشأة التجارية مطلوب / Company name is required',
            'contact_person.required' => 'اسم المسؤول المعني مطلوب / Contact person name is required',
            'phone.required' => 'رقم الجوال أو واتساب مطلوب / Phone number is required',
            'cr_certificate.max' => 'حجم ملف السجل التجاري يجب ألا يتجاوز 25 ميجابايت',
            'cr_certificates.*.max' => 'حجم ملف السجل التجاري يجب ألا يتجاوز 25 ميجابايت',
            'tax_certificate.max' => 'حجم ملف التسجيل الضريبي يجب ألا يتجاوز 25 ميجابايت',
            'tax_certificates.*.max' => 'حجم ملف التسجيل الضريبي يجب ألا يتجاوز 25 ميجابايت',
            'national_address_certificate.max' => 'حجم ملف العنوان الوطني يجب ألا يتجاوز 25 ميجابايت',
            'national_address_certificates.*.max' => 'حجم ملف العنوان الوطني يجب ألا يتجاوز 25 ميجابايت',
            'additional_documents.*.max' => 'حجم ملف المرفقات الإضافية يجب ألا يتجاوز 25 ميجابايت',
        ];
    }
}
