<?php

namespace App\Mail;

use App\Models\DealerApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class DealerClientConfirmationMail extends Mailable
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
        $senderAddress = config('mail.from.address', 'sales@hex.sa');
        $senderName = config('mail.from.name', 'HEX Industrial KSA');

        return new Envelope(
            subject: "HEX Industrial KSA - Dealer Application Received (#{$this->referenceNumber}) | تأكيد استلام طلب الاعتماد",
            replyTo: [
                new Address($senderAddress, "{$senderName} - Commercial Partnerships"),
            ],
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.dealer-client',
            with: [
                'application' => $this->application,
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
