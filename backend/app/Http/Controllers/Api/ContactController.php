<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MessageContact;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'email' => 'required|email',
            'telephone' => 'nullable|string|max:30',
            'message' => 'required|string',
        ]);

        $msg = MessageContact::create($validated);

        // TODO: notification email à l'admin

        return response()->json(['message' => 'Message envoyé avec succès', 'id' => $msg->id], 201);
    }

    public function index(): JsonResponse
    {
        return response()->json(MessageContact::orderByDesc('created_at')->get());
    }

    public function markRead(MessageContact $messageContact): JsonResponse
    {
        $messageContact->update(['lu' => true]);
        return response()->json($messageContact);
    }
}
