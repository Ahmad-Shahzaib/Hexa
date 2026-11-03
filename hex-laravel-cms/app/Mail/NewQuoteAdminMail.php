<?php

namespace App\Mail;

use App\Models\ConsultationQuote;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewQuoteAdminMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $referenceNumber;

    /**
     * Create a new message instance.
     */
    public function __construct(
        public ConsultationQuote $quote
    ) {
        $this->referenceNumber = 'HEX-QUOTE-' . str_pad((string) $quote->id, 5, '0', STR_PAD_LEFT);
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $sector = ucfirst($this->quote->project_type ?? 'General');
        $clientName = trim((string) ($this->quote->name ?? 'Valued Client'));
        $clientEmail = trim((string) ($this->quote->email ?? ''));

        $replyTo = [];
        if (!empty($clientEmail) && filter_var($clientEmail, FILTER_VALIDATE_EMAIL)) {
            $replyTo[] = new Address($clientEmail, $clientName);
        }

        return new Envelope(
            subject: "[Contact Us Inquiry #{$this->referenceNumber}] {$clientName} - {$sector}",
            replyTo: $replyTo,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.quote-admin',
            with: [
                'quote' => $this->quote,
                'referenceNumber' => $this->referenceNumber,
                'adminUrl' => url('/admin/consultation-quotes'),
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
