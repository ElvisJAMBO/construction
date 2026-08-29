@component('mail::message')
# Nouveau message de contact

Bonjour,

Un nouveau message a été soumis via le formulaire de contact du site ARCSA Company.

---

## Coordonnées

| Champ | Valeur |
|---|---|
| **Nom** | {{ $message->nom }} |
| **Email** | {{ $message->email }} |
| **Téléphone** | {{ $message->telephone ?? '—' }} |
| **Date** | {{ $message->created_at->format('d/m/Y à H:i') }} |

---

## Message

> {{ $message->message }}

---

@component('mail::button', ['url' => config('app.url') . '/admin/message-contacts/' . $message->id . '/edit', 'color' => 'primary'])
Voir le message dans l'admin
@endcomponent

*ARCSA Company — Panneau d'administration*
@endcomponent
