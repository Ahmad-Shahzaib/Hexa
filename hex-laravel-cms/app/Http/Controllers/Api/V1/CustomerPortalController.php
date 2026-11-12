<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\CustomerCfmCalculation;
use App\Models\CustomerPdfExport;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CustomerPortalController extends Controller
{
    /**
     * List all consultation quotes and CRM inquiries submitted by this customer.
     */
    public function inquiries(Request $request): JsonResponse
    {
        $user = $request->user();

        // Match quotes by user_id or email
        $quotes = $user->quotes()
            ->latest()
            ->get()
            ->map(function ($quote) {
                return [
                    'id' => $quote->id,
                    'reference' => 'HEX-RFQ-' . str_pad((string) $quote->id, 5, '0', STR_PAD_LEFT),
                    'source' => $quote->source,
                    'name' => $quote->name,
                    'phone' => $quote->phone,
                    'email' => $quote->email,
                    'company' => $quote->company,
                    'city' => $quote->city,
                    'project_type' => $quote->project_type,
                    'suggested_model' => $quote->suggested_model,
                    'calculated_cfm' => $quote->calculated_cfm,
                    'message' => $quote->message,
                    'status' => $quote->status,
                    'admin_notes' => $quote->admin_notes,
                    'created_at' => $quote->created_at->toIso8601String(),
                ];
            });

        return response()->json([
            'success' => true,
            'count' => $quotes->count(),
            'data' => $quotes,
        ]);
    }

    /**
     * Save CFM Airflow Calculation result to customer account.
     */
    public function saveCfm(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'room_type' => ['required', 'string', 'max:100'],
            'room_name' => ['nullable', 'string', 'max:255'],
            'length' => ['required', 'numeric', 'min:0.1'],
            'width' => ['required', 'numeric', 'min:0.1'],
            'height' => ['required', 'numeric', 'min:0.1'],
            'unit' => ['nullable', 'string', 'max:10'],
            'volume_m3' => ['nullable', 'numeric'],
            'required_ach' => ['nullable', 'numeric'],
            'calculated_cfm' => ['required', 'integer', 'min:0'],
            'suggested_model' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $calculation = $user->savedCalculations()->create([
            'room_type' => $validated['room_type'],
            'room_name' => $validated['room_name'] ?? $validated['room_type'],
            'length' => $validated['length'],
            'width' => $validated['width'],
            'height' => $validated['height'],
            'unit' => $validated['unit'] ?? 'meters',
            'volume_m3' => $validated['volume_m3'] ?? ($validated['length'] * $validated['width'] * $validated['height']),
            'required_ach' => $validated['required_ach'] ?? null,
            'calculated_cfm' => $validated['calculated_cfm'],
            'suggested_model' => $validated['suggested_model'] ?? null,
            'notes' => $validated['notes'] ?? null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم حفظ حساب تدفق الهواء في حسابك بنجاح / Calculation saved to your account successfully',
            'data' => $calculation,
        ], 201);
    }

    /**
     * List all CFM Airflow calculations saved by this customer.
     */
    public function savedCfm(Request $request): JsonResponse
    {
        $user = $request->user();

        $calculations = $user->savedCalculations()
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'count' => $calculations->count(),
            'data' => $calculations,
        ]);
    }

    /**
     * Delete a saved CFM calculation.
     */
    public function deleteCfm(Request $request, int $id): JsonResponse
    {
        $user = $request->user();

        $calculation = $user->savedCalculations()->where('id', $id)->first();

        if (! $calculation) {
            return response()->json([
                'success' => false,
                'message' => 'الحساب غير موجود أو غير مصرح بحذفه / Calculation not found',
            ], 404);
        }

        $calculation->delete();

        return response()->json([
            'success' => true,
            'message' => 'تم حذف الحساب بنجاح / Calculation deleted successfully',
        ]);
    }

    protected function formatPdfExport(CustomerPdfExport $export): array
    {
        return [
            'id' => $export->id,
            'reference' => 'HEX-PDF-' . str_pad((string) $export->id, 5, '0', STR_PAD_LEFT),
            'report_title' => $export->report_title,
            'room_type' => $export->room_type,
            'room_name' => $export->room_name,
            'length' => $export->length,
            'width' => $export->width,
            'height' => $export->height,
            'volume_m3' => $export->volume_m3,
            'required_ach' => $export->required_ach,
            'calculated_cfm' => $export->calculated_cfm,
            'suggested_model' => $export->suggested_model,
            'matched_models' => $export->matched_models ?? [],
            'has_pdf_file' => (bool) ($export->pdf_path && Storage::disk('local')->exists($export->pdf_path)),
            'created_at' => $export->created_at->toIso8601String(),
        ];
    }

    /**
     * Store a CFM PDF export record (and optional generated PDF file) in the authenticated customer's account.
     */
    public function storePdfExport(Request $request): JsonResponse
    {
        $user = $request->user();

        if (is_string($request->input('matched_models'))) {
            $decoded = json_decode($request->input('matched_models'), true);
            $request->merge(['matched_models' => is_array($decoded) ? $decoded : []]);
        }

        $validated = $request->validate([
            'report_title' => ['required', 'string', 'max:255'],
            'room_type' => ['required', 'string', 'max:120'],
            'room_name' => ['nullable', 'string', 'max:255'],
            'length' => ['required', 'numeric', 'min:0.1'],
            'width' => ['required', 'numeric', 'min:0.1'],
            'height' => ['required', 'numeric', 'min:0.1'],
            'volume_m3' => ['nullable', 'numeric'],
            'required_ach' => ['nullable', 'numeric'],
            'calculated_cfm' => ['required', 'integer', 'min:0'],
            'suggested_model' => ['nullable', 'string', 'max:255'],
            'matched_models' => ['nullable', 'array'],
            'matched_models.*' => ['string', 'max:255'],
            'pdf_file' => ['nullable', 'file', 'mimes:pdf', 'max:15360'],
        ]);

        $pdfPath = null;
        if ($request->hasFile('pdf_file')) {
            $safeName = Str::slug($validated['report_title'], '_') . '_' . now()->format('YmdHis') . '_' . Str::random(6) . '.pdf';
            $pdfPath = Storage::disk('local')->putFileAs(
                "customer-pdf-exports/{$user->id}",
                $request->file('pdf_file'),
                $safeName
            );
        }

        $export = $user->pdfExports()->create([
            'report_title' => $validated['report_title'],
            'room_type' => $validated['room_type'],
            'room_name' => $validated['room_name'] ?? $validated['room_type'],
            'length' => $validated['length'],
            'width' => $validated['width'],
            'height' => $validated['height'],
            'volume_m3' => $validated['volume_m3'] ?? ($validated['length'] * $validated['width'] * $validated['height']),
            'required_ach' => $validated['required_ach'] ?? null,
            'calculated_cfm' => $validated['calculated_cfm'],
            'suggested_model' => $validated['suggested_model'] ?? null,
            'matched_models' => $validated['matched_models'] ?? [],
            'pdf_path' => $pdfPath,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم حفظ تقرير PDF في حسابك بنجاح / PDF report saved to your account successfully',
            'data' => $this->formatPdfExport($export),
        ], 201);
    }

    /**
     * List all CFM PDF exports saved by this customer.
     */
    public function pdfExports(Request $request): JsonResponse
    {
        $user = $request->user();

        $exports = $user->pdfExports()
            ->latest()
            ->get()
            ->map(fn (CustomerPdfExport $export) => $this->formatPdfExport($export));

        return response()->json([
            'success' => true,
            'count' => $exports->count(),
            'data' => $exports,
        ]);
    }

    /**
     * Serve or download the stored PDF binary file for an exported calculation.
     */
    public function downloadPdfExport(Request $request, int $id): StreamedResponse|JsonResponse
    {
        $user = $request->user();

        $export = $user->pdfExports()->where('id', $id)->first();

        if (! $export || ! $export->pdf_path || ! Storage::disk('local')->exists($export->pdf_path)) {
            return response()->json([
                'success' => false,
                'message' => 'ملف PDF غير متوفر / PDF file not found',
            ], 404);
        }

        $downloadName = Str::slug($export->report_title ?: "HEX_CFM_Report_{$export->id}", '_') . '.pdf';
        $disposition = $request->boolean('download') ? 'attachment' : 'inline';

        return Storage::disk('local')->response($export->pdf_path, $downloadName, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => "{$disposition}; filename=\"{$downloadName}\"",
        ]);
    }

    /**
     * Delete an exported PDF record (and stored file) from customer history.
     */
    public function deletePdfExport(Request $request, int $id): JsonResponse
    {
        $user = $request->user();

        $export = $user->pdfExports()->where('id', $id)->first();

        if (! $export) {
            return response()->json([
                'success' => false,
                'message' => 'سجل التقرير غير موجود / PDF export record not found',
            ], 404);
        }

        if ($export->pdf_path && Storage::disk('local')->exists($export->pdf_path)) {
            Storage::disk('local')->delete($export->pdf_path);
        }

        $export->delete();

        return response()->json([
            'success' => true,
            'message' => 'تم حذف سجل التقرير بنجاح / PDF export deleted successfully',
        ]);
    }
}
