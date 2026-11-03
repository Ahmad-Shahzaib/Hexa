<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreDealerApplicationRequest;
use App\Models\DealerApplication;
use App\Services\LeadNotificationService;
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

        $allAttachments = [];

        // Helper to normalize files from single or array input
        $extractFiles = function ($key) use ($request) {
            $files = [];
            if ($request->hasFile($key)) {
                $fileOrFiles = $request->file($key);
                if (is_array($fileOrFiles)) {
                    $files = array_merge($files, $fileOrFiles);
                } else {
                    $files[] = $fileOrFiles;
                }
            }
            return $files;
        };

        // 1. Commercial Registration Certificates (CR)
        $crFiles = array_merge($extractFiles('cr_certificate'), $extractFiles('cr_certificates'));
        $crList = [];
        $crPaths = [];
        foreach ($crFiles as $file) {
            if ($file && $file->isValid()) {
                $name = $file->getClientOriginalName();
                $path = $file->store('dealers/cr', 'public');
                $crPaths[] = $path;
                $item = [
                    'type' => 'cr',
                    'path' => $path,
                    'name' => $name,
                    'size' => $file->getSize(),
                    'mime' => $file->getMimeType(),
                ];
                $crList[] = $item;
                $allAttachments[] = $item;
            }
        }

        // 2. Tax Registration Certificates (VAT / ZATCA)
        $taxFiles = array_merge($extractFiles('tax_certificate'), $extractFiles('tax_certificates'));
        $taxList = [];
        $taxPaths = [];
        foreach ($taxFiles as $file) {
            if ($file && $file->isValid()) {
                $name = $file->getClientOriginalName();
                $path = $file->store('dealers/tax', 'public');
                $taxPaths[] = $path;
                $item = [
                    'type' => 'tax',
                    'path' => $path,
                    'name' => $name,
                    'size' => $file->getSize(),
                    'mime' => $file->getMimeType(),
                ];
                $taxList[] = $item;
                $allAttachments[] = $item;
            }
        }

        // 3. National Address Certificates (SPL)
        $naFiles = array_merge($extractFiles('national_address_certificate'), $extractFiles('national_address_certificates'));
        $naList = [];
        $naPaths = [];
        foreach ($naFiles as $file) {
            if ($file && $file->isValid()) {
                $name = $file->getClientOriginalName();
                $path = $file->store('dealers/national_address', 'public');
                $naPaths[] = $path;
                $item = [
                    'type' => 'national_address',
                    'path' => $path,
                    'name' => $name,
                    'size' => $file->getSize(),
                    'mime' => $file->getMimeType(),
                ];
                $naList[] = $item;
                $allAttachments[] = $item;
            }
        }

        // 4. Additional Supporting Documents or Showroom Photos
        $extraFiles = array_merge(
            $extractFiles('additional_document'),
            $extractFiles('additional_documents'),
            $extractFiles('attachments')
        );
        $additionalList = [];
        $additionalPaths = [];
        foreach ($extraFiles as $file) {
            if ($file && $file->isValid()) {
                $name = $file->getClientOriginalName();
                $path = $file->store('dealers/additional', 'public');
                $additionalPaths[] = $path;
                $item = [
                    'type' => 'additional',
                    'path' => $path,
                    'name' => $name,
                    'size' => $file->getSize(),
                    'mime' => $file->getMimeType(),
                ];
                $additionalList[] = $item;
                $allAttachments[] = $item;
            }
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

            // Legacy single file fields for backward compatibility
            'cr_certificate_path' => $crPaths[0] ?? null,
            'cr_certificate_name' => $crList[0]['name'] ?? null,
            'tax_certificate_path' => $taxPaths[0] ?? null,
            'tax_certificate_name' => $taxList[0]['name'] ?? null,
            'national_address_certificate_path' => $naPaths[0] ?? null,
            'national_address_certificate_name' => $naList[0]['name'] ?? null,
            'additional_document_path' => $additionalPaths[0] ?? null,
            'additional_document_name' => $additionalList[0]['name'] ?? null,

            // Multi-attachments arrays (Filament native multiple fileupload compatible)
            'cr_certificates' => $crPaths,
            'tax_certificates' => $taxPaths,
            'national_address_certificates' => $naPaths,
            'additional_documents' => $additionalPaths,
            'attachments' => $allAttachments,

            'status' => 'new',
        ]);

        $referenceNumber = 'HEX-DEALER-' . str_pad((string) $application->id, 5, '0', STR_PAD_LEFT);

        Log::info("New HEX Dealer Application #{$application->id} ({$referenceNumber}) submitted by {$application->company_name} - Contact: {$application->contact_person} ({$application->phone})");

        // Dispatch email notifications to Admin and Dealer Applicant
        LeadNotificationService::sendDealerEmails($application);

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
                    'cr_certificates' => $application->cr_certificates_urls,
                    'tax_certificates' => $application->tax_certificates_urls,
                    'national_address_certificates' => $application->national_address_certificates_urls,
                    'additional_documents' => $application->additional_documents_urls,
                    'attachments' => $application->attachments_urls,
                ],
                'created_at' => $application->created_at->toIso8601String(),
            ],
        ], 201);
    }
}
