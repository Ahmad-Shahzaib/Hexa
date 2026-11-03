<?php

namespace App\Services;

use App\Mail\DealerClientConfirmationMail;
use App\Mail\NewDealerAdminMail;
use App\Mail\NewQuoteAdminMail;
use App\Mail\QuoteClientConfirmationMail;
use App\Models\ConsultationQuote;
use App\Models\DealerApplication;
use App\Models\Setting;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class LeadNotificationService
{
    /**
     * Dispatch notification emails for a newly submitted Consultation Quote / Contact Lead.
     */
    public static function sendQuoteEmails(ConsultationQuote $quote): void
    {
        $adminEmails = self::getAdminEmails();

        // 1. Send detailed inquiry notification to Admin(s)
        if (!empty($adminEmails)) {
            try {
                Mail::to($adminEmails)->send(new NewQuoteAdminMail($quote));
                Log::info("Quote #{$quote->id} admin notification email successfully dispatched to: " . implode(', ', $adminEmails));
            } catch (\Throwable $e) {
                Log::error("Failed to send quote #{$quote->id} admin notification email: " . $e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
            }
        }

        // 2. Send professional confirmation to the Client/Inquirer (if valid email provided)
        $clientEmail = trim((string) $quote->email);
        if (self::isValidClientEmail($clientEmail)) {
            try {
                Mail::to($clientEmail)->send(new QuoteClientConfirmationMail($quote));
                Log::info("Quote #{$quote->id} client confirmation email successfully dispatched to: {$clientEmail}");
            } catch (\Throwable $e) {
                Log::error("Failed to send quote #{$quote->id} client confirmation email to {$clientEmail}: " . $e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
            }
        } else {
            Log::info("Quote #{$quote->id} skipped client confirmation email (no valid/real email provided: '{$clientEmail}')");
        }
    }

    /**
     * Dispatch notification emails for a newly registered Dealer / Distributor Application.
     */
    public static function sendDealerEmails(DealerApplication $application): void
    {
        $adminEmails = self::getAdminEmails();
        $referenceNumber = 'HEX-DEALER-' . str_pad((string) $application->id, 5, '0', STR_PAD_LEFT);

        // 1. Send detailed dealer registration notification to Admin(s)
        if (!empty($adminEmails)) {
            try {
                Mail::to($adminEmails)->send(new NewDealerAdminMail($application, $referenceNumber));
                Log::info("Dealer #{$application->id} ({$referenceNumber}) admin notification email successfully dispatched to: " . implode(', ', $adminEmails));
            } catch (\Throwable $e) {
                Log::error("Failed to send dealer #{$application->id} admin notification email: " . $e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
            }
        }

        // 2. Send official acknowledgment to the Dealer Applicant
        $clientEmail = trim((string) $application->email);
        if (self::isValidClientEmail($clientEmail)) {
            try {
                Mail::to($clientEmail)->send(new DealerClientConfirmationMail($application, $referenceNumber));
                Log::info("Dealer #{$application->id} ({$referenceNumber}) client confirmation email successfully dispatched to: {$clientEmail}");
            } catch (\Throwable $e) {
                Log::error("Failed to send dealer #{$application->id} client confirmation email to {$clientEmail}: " . $e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
            }
        } else {
            Log::info("Dealer #{$application->id} skipped client confirmation email (no valid/real email provided: '{$clientEmail}')");
        }
    }

    /**
     * Parse and retrieve recipient admin email(s).
     */
    public static function getAdminEmails(): array
    {
        $raw = env('ADMIN_NOTIFICATION_EMAIL');

        if (empty($raw)) {
            try {
                $raw = Setting::get('site_contact_email');
            } catch (\Throwable $e) {
                $raw = null;
            }
        }

        if (empty($raw)) {
            $raw = config('mail.from.address', 'info@hex.sa');
        }

        // Support comma/semicolon separated multiple admin emails
        $emails = array_map('trim', preg_split('/[,;]+/', (string) $raw));
        $validEmails = array_values(array_filter($emails, fn($email) => filter_var($email, FILTER_VALIDATE_EMAIL)));

        return !empty($validEmails) ? $validEmails : ['info@hex.sa'];
    }

    /**
     * Determine if an email address is valid and not an internal auto-generated placeholder.
     */
    public static function isValidClientEmail(?string $email): bool
    {
        if (empty($email)) {
            return false;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return false;
        }

        $lower = strtolower($email);

        // Ignore placeholder domains generated for form fallbacks
        if (str_ends_with($lower, '@hex-client.com') || str_ends_with($lower, '@example.com') || str_ends_with($lower, '@test.com')) {
            return false;
        }

        return true;
    }
}
