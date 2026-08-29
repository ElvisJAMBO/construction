<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ConfirmationDevis;
use App\Mail\NouvelleDemandeDevis;
use App\Models\DemandeDevis;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class DevisController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type'              => 'required|in:etude,materiaux',
            'nom'               => 'required|string|max:255',
            'email'             => 'required|email',
            'telephone'         => 'nullable|string|max:30',
            'message'           => 'nullable|string',
            // étude
            'superficie'        => 'nullable|string',
            'type_construction' => 'nullable|string',
            'budget'            => 'nullable|string',
            'type_infrastructure' => 'nullable|string',
            // matériaux
            'produit'           => 'nullable|string',
            'quantite'          => 'nullable|string',
        ]);

        $demande = DemandeDevis::create($validated);

        $adminEmail = config('mail.arcsa_admin');

        try {
            // Notification à l'équipe ARCSA
            Mail::to($adminEmail)->send(new NouvelleDemandeDevis($demande));

            // Accusé de réception au client
            Mail::to($demande->email)->send(new ConfirmationDevis($demande));
        } catch (\Throwable $e) {
            Log::error('Erreur envoi email devis #' . $demande->id . ': ' . $e->getMessage());
        }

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
            'statut'      => 'in:nouveau,en_cours,traite,archive',
            'notes_admin' => 'nullable|string',
        ]);
        $demandeDevis->update($validated);
        return response()->json($demandeDevis);
    }
}
