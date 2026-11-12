<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreQuoteRequest;
use App\Models\ConsultationQuote;
use App\Services\LeadNotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class QuoteController extends Controller
{
    /**
     * Store a new engineering consultation quote inquiry / BOQ request.
     */
    public function store(StoreQuoteRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $docPath = null;
        $docName = null;
        if ($request->hasFile('document')) {
            $file = $request->file('document');
            $docName = $file->getClientOriginalName();
            $docPath = $file->store('quotes/documents', 'public');
        } elseif ($request->hasFile('attachment')) {
            $file = $request->file('attachment');
            $docName = $file->getClientOriginalName();
            $docPath = $file->store('quotes/documents', 'public');
        }

        $user = auth('sanctum')->user();
        if (! $user && ! empty($validated['email'])) {
            $user = \App\Models\User::where('email', strtolower(trim($validated['email'])))->first();
        }

        $quote = ConsultationQuote::create([
            'user_id' => $user?->id,
            'source' => $validated['source'] ?? 'contact_page',
            'name' => $validated['name'],
            'phone' => $validated['phone'],
            'email' => $validated['email'] ?? null,
            'company' => $request->input('company', $request->input('company_name', $user?->company)),
            'city' => $validated['city'] ?? null,
            'project_type' => $validated['project_type'],
            'suggested_model' => $validated['suggested_model'] ?? null,
            'calculated_cfm' => $validated['calculated_cfm'] ?? null,
            'message' => $validated['message'] ?? null,
            'document_path' => $docPath,
            'document_name' => $docName,
            'status' => 'new',
        ]);

        // Log notification for engineering/sales dispatch
        Log::info("New HEX Consultation Lead #{$quote->id} received from {$quote->name} ({$quote->phone}) - Sector: {$quote->project_type}");

        // Dispatch email notifications to Admin and Client
        LeadNotificationService::sendQuoteEmails($quote);

        return response()->json([
            'success' => true,
            'message' => 'شكراً لتواصلكم معنا. تم استلام رسالتكم واستفساركم بنجاح، وسيتواصل معكم مهندس مختص من HEX خلال 24 ساعة عمل.',
            'message_en' => 'Thank you for contacting us. Your message has been received successfully. A HEX project engineer will contact you within 24 business hours.',
            'data' => [
                'id' => $quote->id,
                'status' => $quote->status,
                'created_at' => $quote->created_at->toIso8601String(),
            ],
        ], 201);
    }
}
