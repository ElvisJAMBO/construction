<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DemandeDevis extends Model
{
    protected $table = 'demandes_devis';

    protected $fillable = [
        'type', 'nom', 'email', 'telephone', 'message',
        'superficie', 'type_construction', 'budget', 'type_infrastructure', 'fichiers',
        'produit', 'quantite', 'statut', 'notes_admin',
    ];

    protected $casts = [
        'fichiers' => 'array',
    ];
}
