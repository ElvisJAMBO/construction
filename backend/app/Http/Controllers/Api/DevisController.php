<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DemandeDevis;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class DevisController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type' => 'required|in:etude,materiaux',
            'nom' => 'required|string|max:255',
            'email' => 'required|email',
            'telephone' => 'nullable|string|max:30',
            'message' => 'nullable|string',
            // étude
            'superficie' => 'nullable|string',
            'type_construction' => 'nullable|string',
            'budget' => 'nullable|string',
            'type_infrastructure' => 'nullable|string',
            // matériaux
            'produit' => 'nullable|string',
            'quantite' => 'nullable|string',
        ]);

        $demande = DemandeDevis::create($validated);

        // TODO: envoyer une notification email à l'admin ARCSA

        return response()->json(['message' => 'Demande enregistrée avec succès', 'id' => $demande->id], 201);
    }

    public function index(): JsonResponse
    {
        $demandes = DemandeDevis::orderByDesc('created_at')->get();
        return response()->json($demandes);
    }

    public function update(Request $request, DemandeDevis $demandeDevis): JsonResponse
    {
        $validated = $request->validate([
            'statut' => 'in:nouveau,en_cours,traite,archive',
            'notes_admin' => 'nullable|string',
        ]);
        $demandeDevis->update($validated);
        return response()->json($demandeDevis);
    }
}
