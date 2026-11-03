<?php

namespace App\Mail;

use App\Models\ConsultationQuote;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class QuoteClientConfirmationMail extends Mailable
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
        $senderAddress = config('mail.from.address', 'sales@hex.sa');
        $senderName = config('mail.from.name', 'HEX Industrial KSA');

        return new Envelope(
            subject: "شكراً لتواصلك مع HEX Industrial KSA - تم استلام رسالتك (#{$this->referenceNumber}) | Thank You for Contacting Us",
            replyTo: [
                new Address($senderAddress, "{$senderName} - Customer Care & Engineering"),
            ],
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.quote-client',
            with: [
                'quote' => $this->quote,
                'referenceNumber' => $this->referenceNumber,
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
