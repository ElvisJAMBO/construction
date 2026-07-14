<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Realisation extends Model
{
    protected $fillable = [
        'titre', 'categorie', 'localisation', 'annee',
        'description', 'tags', 'photos_avant', 'photos_apres',
        'rendus_3d', 'publie', 'ordre',
    ];

    protected $casts = [
        'tags' => 'array',
        'photos_avant' => 'array',
        'photos_apres' => 'array',
        'rendus_3d' => 'array',
        'publie' => 'boolean',
    ];

    public function scopePublie($query)
    {
        return $query->where('publie', true)->orderBy('ordre')->orderByDesc('annee');
    }
}
