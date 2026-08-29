@component('mail::message')
# Votre demande a bien été reçue

Bonjour **{{ $demande->nom }}**,

Nous avons bien reçu votre demande de devis et nous vous en remercions.

Notre équipe va l'étudier et vous contactera dans les **48 heures ouvrées** pour vous apporter une réponse personnalisée.

---

## Récapitulatif de votre demande

| | |
|---|---|
| **Référence** | #{{ $demande->id }} |
| **Type** | {{ $demande->type === 'etude' ? 'Étude & Ingénierie' : 'Matériaux & Préfabriqués' }} |
| **Date** | {{ $demande->created_at->format('d/m/Y à H:i') }} |

@if($demande->message)
**Votre message :**
> {{ $demande->message }}
@endif

---

En attendant, n'hésitez pas à nous contacter directement :

@component('mail::button', ['url' => 'https://wa.me/' . env('WHATSAPP_NUMBER', ''), 'color' => 'primary'])
Nous écrire sur WhatsApp
@endcomponent

Cordialement,
**L'équipe ARCSA Company**
*Architecture · Construction · Structural Analysis*
@endcomponent
