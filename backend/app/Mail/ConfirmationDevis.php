<?php

namespace App\Mail;

use App\Models\DemandeDevis;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ConfirmationDevis extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public DemandeDevis $demande) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'ARCSA Company — Votre demande de devis a bien été reçue',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.devis-confirmation',
        );
    }
}
