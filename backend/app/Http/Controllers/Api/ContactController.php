<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NouveauMessageContact;
use App\Models\MessageContact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nom'       => 'required|string|max:255',
            'email'     => 'required|email',
            'telephone' => 'nullable|string|max:30',
            'message'   => 'required|string',
        ]);

        $msg = MessageContact::create($validated);

        $adminEmail = config('mail.arcsa_admin');

        try {
            Mail::to($adminEmail)->send(new NouveauMessageContact($msg));
        } catch (\Throwable $e) {
            Log::error('Erreur envoi email contact #' . $msg->id . ': ' . $e->getMessage());
        }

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
