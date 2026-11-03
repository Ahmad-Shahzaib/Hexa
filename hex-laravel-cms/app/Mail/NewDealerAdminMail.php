<?php

namespace App\Mail;

use App\Models\DealerApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewDealerAdminMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     */
    public function __construct(
        public DealerApplication $application,
        public string $referenceNumber
    ) {}

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $companyName = $this->application->company_name ?? 'Dealer Candidate';
        $city = $this->application->city ?? $this->application->region ?? 'KSA';
        $contactPerson = $this->application->contact_person ?? $companyName;
        $clientEmail = trim((string) ($this->application->email ?? ''));

        $replyTo = [];
        if (!empty($clientEmail) && filter_var($clientEmail, FILTER_VALIDATE_EMAIL)) {
            $replyTo[] = new Address($clientEmail, $contactPerson);
        }

        return new Envelope(
            subject: "[Dealer Application #{$this->referenceNumber}] {$companyName} - {$city}",
            replyTo: $replyTo,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.dealer-admin',
            with: [
                'application' => $this->application,
                'referenceNumber' => $this->referenceNumber,
                'adminUrl' => url('/admin/dealer-applications'),
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
