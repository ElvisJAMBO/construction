<?php

namespace App\Mail;

use App\Models\MessageContact;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NouveauMessageContact extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public MessageContact $message) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "[ARCSA] Nouveau message de contact — {$this->message->nom}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.contact-admin',
        );
    }
}
