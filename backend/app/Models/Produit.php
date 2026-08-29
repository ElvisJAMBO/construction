<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produit extends Model
{
    protected $table = 'produits';

    protected $fillable = [
        'ref', 'nom', 'categorie', 'description', 'image',
        'specifications', 'unite', 'prix_unitaire', 'actif', 'ordre',
    ];

    protected $casts = [
        'specifications' => 'array',
        'actif' => 'boolean',
        'prix_unitaire' => 'decimal:2',
    ];

    public function scopeActif($query)
    {
        return $query->where('actif', true)->orderBy('ordre');
    }
}
