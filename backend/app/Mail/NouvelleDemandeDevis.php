<?php

namespace App\Mail;

use App\Models\DemandeDevis;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NouvelleDemandeDevis extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public DemandeDevis $demande) {}

    public function envelope(): Envelope
    {
        $type = $this->demande->type === 'etude' ? 'Étude & Ingénierie' : 'Matériaux & Préfabriqués';

        return new Envelope(
            subject: "[ARCSA] Nouvelle demande de devis — {$type} de {$this->demande->nom}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.devis-admin',
        );
    }
}
