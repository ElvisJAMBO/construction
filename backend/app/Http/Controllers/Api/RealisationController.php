<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Realisation;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class RealisationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Realisation::publie();
        if ($request->has('categorie')) {
            $query->where('categorie', $request->categorie);
        }
        return response()->json($query->get());
    }

    public function show(Realisation $realisation): JsonResponse
    {
        return response()->json($realisation);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'categorie' => 'required|in:Bâtiment,Infrastructures,Aménagement',
            'localisation' => 'nullable|string',
            'annee' => 'required|integer|min:2000|max:2100',
            'description' => 'required|string',
            'tags' => 'nullable|array',
            'photos_avant' => 'nullable|array',
            'photos_apres' => 'nullable|array',
            'rendus_3d' => 'nullable|array',
            'publie' => 'boolean',
            'ordre' => 'integer',
        ]);
        return response()->json(Realisation::create($validated), 201);
    }

    public function update(Request $request, Realisation $realisation): JsonResponse
    {
        $validated = $request->validate([
            'titre' => 'string|max:255',
            'categorie' => 'in:Bâtiment,Infrastructures,Aménagement',
            'localisation' => 'nullable|string',
            'annee' => 'integer|min:2000|max:2100',
            'description' => 'string',
            'tags' => 'nullable|array',
            'photos_avant' => 'nullable|array',
            'photos_apres' => 'nullable|array',
            'rendus_3d' => 'nullable|array',
            'publie' => 'boolean',
            'ordre' => 'integer',
        ]);
        $realisation->update($validated);
        return response()->json($realisation);
    }

    public function destroy(Realisation $realisation): JsonResponse
    {
        $realisation->delete();
        return response()->json(null, 204);
    }
}
