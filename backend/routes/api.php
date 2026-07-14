<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProduitController;
use App\Http\Controllers\Api\RealisationController;
use App\Http\Controllers\Api\DevisController;
use App\Http\Controllers\Api\ContactController;

/*
|--------------------------------------------------------------------------
| API Routes — ARCSA Company
|--------------------------------------------------------------------------
| Routes publiques (front-end Next.js)
| Routes admin protégées par Sanctum (panel d'administration)
*/

// Public — catalogue produits
Route::get('/produits', [ProduitController::class, 'index']);
Route::get('/produits/{produit}', [ProduitController::class, 'show']);

// Public — réalisations portfolio
Route::get('/realisations', [RealisationController::class, 'index']);
Route::get('/realisations/{realisation}', [RealisationController::class, 'show']);

// Public — formulaires
Route::post('/devis', [DevisController::class, 'store']);
Route::post('/contact', [ContactController::class, 'store']);

// Admin routes (à protéger avec auth:sanctum en production)
Route::prefix('admin')->group(function () {
    Route::apiResource('produits', ProduitController::class)->except(['index', 'show']);
    Route::apiResource('realisations', RealisationController::class)->except(['index', 'show']);
    Route::get('devis', [DevisController::class, 'index']);
    Route::patch('devis/{demandeDevis}', [DevisController::class, 'update']);
    Route::get('messages', [ContactController::class, 'index']);
    Route::patch('messages/{messageContact}/read', [ContactController::class, 'markRead']);
});
