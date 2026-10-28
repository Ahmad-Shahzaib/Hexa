<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreDealerApplicationRequest;
use App\Models\DealerApplication;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class DealerApplicationController extends Controller
{
    /**
     * Display a listing of dealer applications.
     */
    public function index(Request $request): JsonResponse
    {
        $query = DealerApplication::query()->latest();

        if ($request->filled('status')) {
            $query->status($request->input('status'));
        }

        if ($request->filled('region')) {
            $query->where('region', $request->input('region'));
        }

        $applications = $query->paginate($request->integer('per_page', 20));

        return response()->json([
            'success' => true,
            'data' => $applications->items(),
            'meta' => [
                'current_page' => $applications->currentPage(),
                'last_page' => $applications->lastPage(),
                'per_page' => $applications->perPage(),
                'total' => $applications->total(),
            ],
        ]);
    }

    /**
     * Store a newly created dealer registration application along with official documents.
     */
    public function store(StoreDealerApplicationRequest $request): JsonResponse
    {
        $validated = $request->validated();

        // 1. Commercial Registration Certificate
        $crPath = null;
        $crName = null;
        if ($request->hasFile('cr_certificate')) {
            $crFile = $request->file('cr_certificate');
            $crName = $crFile->getClientOriginalName();
            $crPath = $crFile->store('dealers/cr', 'public');
        }

        // 2. Tax Registration Certificate (VAT / ZATCA)
        $taxPath = null;
        $taxName = null;
        if ($request->hasFile('tax_certificate')) {
            $taxFile = $request->file('tax_certificate');
            $taxName = $taxFile->getClientOriginalName();
            $taxPath = $taxFile->store('dealers/tax', 'public');
        }

        // 3. National Address Certificate (Saudi Post / SPL)
        $naPath = null;
        $naName = null;
        if ($request->hasFile('national_address_certificate')) {
            $naFile = $request->file('national_address_certificate');
            $naName = $naFile->getClientOriginalName();
            $naPath = $naFile->store('dealers/national_address', 'public');
        }

        // 4. Additional Supporting Documents or Showroom Images
        $additionalPath = null;
        $additionalName = null;
        if ($request->hasFile('additional_document')) {
            $addFile = $request->file('additional_document');
            $additionalName = $addFile->getClientOriginalName();
            $additionalPath = $addFile->store('dealers/additional', 'public');
        } elseif ($request->hasFile('additional_documents')) {
            $addFile = $request->file('additional_documents');
            $additionalName = $addFile->getClientOriginalName();
            $additionalPath = $addFile->store('dealers/additional', 'public');
        }

        $application = DealerApplication::create([
            'company_name' => $validated['company_name'],
            'cr_number' => $validated['cr_number'] ?? null,
            'contact_person' => $validated['contact_person'],
            'role' => $validated['role'] ?? 'owner',
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'region' => $validated['region'] ?? null,
            'city' => $validated['city'] ?? null,
            'business_type' => $validated['business_type'] ?? null,
            'branches_count' => $validated['branches_count'] ?? null,
            'categories' => $validated['categories'] ?? [],
            'expected_monthly_volume' => $validated['expected_monthly_volume'] ?? null,
            'has_existing_showroom' => $validated['has_existing_showroom'] ?? 'yes',
            'notes' => $validated['notes'] ?? null,

            // Official supporting documents in database
            'cr_certificate_path' => $crPath,
            'cr_certificate_name' => $crName,
            'tax_certificate_path' => $taxPath,
            'tax_certificate_name' => $taxName,
            'national_address_certificate_path' => $naPath,
            'national_address_certificate_name' => $naName,
            'additional_document_path' => $additionalPath,
            'additional_document_name' => $additionalName,

            'status' => 'new',
        ]);

        $referenceNumber = 'HEX-DEALER-' . str_pad((string) $application->id, 5, '0', STR_PAD_LEFT);

        Log::info("New HEX Dealer Application #{$application->id} ({$referenceNumber}) submitted by {$application->company_name} - Contact: {$application->contact_person} ({$application->phone})");

        return response()->json([
            'success' => true,
            'message' => 'تم استلام طلب اعتماد الموزع ومرفقاته الرسمية بنجاح. سيتواصل معكم مدير التوزيع التجاري خلال 24 ساعة.',
            'message_en' => 'Your authorized dealer application and official documents have been successfully registered. Our commercial partnership director will contact you within 24 hours.',
            'data' => [
                'id' => $application->id,
                'reference_number' => $referenceNumber,
                'company_name' => $application->company_name,
                'status' => $application->status,
                'documents' => [
                    'cr_certificate' => $application->cr_certificate_url,
                    'tax_certificate' => $application->tax_certificate_url,
                    'national_address_certificate' => $application->national_address_certificate_url,
                    'additional_document' => $application->additional_document_url,
                ],
                'created_at' => $application->created_at->toIso8601String(),
            ],
        ], 201);
    }
}
