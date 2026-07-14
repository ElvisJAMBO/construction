<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProduitController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Produit::actif();
        if ($request->has('categorie')) {
            $query->where('categorie', $request->categorie);
        }
        return response()->json($query->get());
    }

    public function show(Produit $produit): JsonResponse
    {
        return response()->json($produit);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'ref' => 'required|string|unique:produits',
            'nom' => 'required|string|max:255',
            'categorie' => 'required|string',
            'description' => 'required|string',
            'specifications' => 'nullable|array',
            'unite' => 'required|string',
            'prix_unitaire' => 'nullable|numeric|min:0',
            'actif' => 'boolean',
            'ordre' => 'integer',
        ]);
        return response()->json(Produit::create($validated), 201);
    }

    public function update(Request $request, Produit $produit): JsonResponse
    {
        $validated = $request->validate([
            'ref' => 'string|unique:produits,ref,' . $produit->id,
            'nom' => 'string|max:255',
            'categorie' => 'string',
            'description' => 'string',
            'specifications' => 'nullable|array',
            'unite' => 'string',
            'prix_unitaire' => 'nullable|numeric|min:0',
            'actif' => 'boolean',
            'ordre' => 'integer',
        ]);
        $produit->update($validated);
        return response()->json($produit);
    }

    public function destroy(Produit $produit): JsonResponse
    {
        $produit->delete();
        return response()->json(null, 204);
    }
}
