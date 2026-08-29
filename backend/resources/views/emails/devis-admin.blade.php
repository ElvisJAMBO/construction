@component('mail::message')
# Nouvelle demande de devis

Bonjour,

Une nouvelle demande de devis vient d'être soumise sur le site ARCSA Company.

---

## Informations du demandeur

| Champ | Valeur |
|---|---|
| **Nom** | {{ $demande->nom }} |
| **Email** | {{ $demande->email }} |
| **Téléphone** | {{ $demande->telephone ?? '—' }} |
| **Type** | {{ $demande->type === 'etude' ? 'Étude & Ingénierie' : 'Matériaux & Préfabriqués' }} |
| **Date** | {{ $demande->created_at->format('d/m/Y à H:i') }} |

---

@if($demande->type === 'etude')
## Détails — Étude & Ingénierie

| Champ | Valeur |
|---|---|
| **Superficie** | {{ $demande->superficie ?? '—' }} |
| **Type de construction** | {{ $demande->type_construction ?? '—' }} |
| **Budget estimatif** | {{ $demande->budget ?? '—' }} |
| **Type d'infrastructure** | {{ $demande->type_infrastructure ?? '—' }} |

@else
## Détails — Matériaux & Préfabriqués

| Champ | Valeur |
|---|---|
| **Produit** | {{ $demande->produit ?? '—' }} |
| **Quantité** | {{ $demande->quantite ?? '—' }} |

@endif

@if($demande->message)
## Message du client

> {{ $demande->message }}
@endif

@component('mail::button', ['url' => config('app.url') . '/admin/demande-devis/' . $demande->id . '/edit', 'color' => 'primary'])
Traiter cette demande dans l'admin
@endcomponent

---

*ARCSA Company — Panneau d'administration*
@endcomponent
