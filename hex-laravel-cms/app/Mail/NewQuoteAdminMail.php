<?php

namespace App\Mail;

use App\Models\ConsultationQuote;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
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
        $sector = ucfirst($this->quote->project_type ?? 'Inquiry');
        $clientName = $this->quote->name ?? 'Valued Client';

        return new Envelope(
            subject: "[New Lead #{$this->referenceNumber}] {$clientName} - {$sector}",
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
