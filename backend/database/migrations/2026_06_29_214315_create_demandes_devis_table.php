<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('demandes_devis', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['etude', 'materiaux']);
            $table->string('nom');
            $table->string('email');
            $table->string('telephone')->nullable();
            $table->text('message')->nullable();
            // Champs étude
            $table->string('superficie')->nullable();
            $table->string('type_construction')->nullable();
            $table->string('budget')->nullable();
            $table->string('type_infrastructure')->nullable();
            $table->json('fichiers')->nullable();
            // Champs matériaux
            $table->string('produit')->nullable();
            $table->string('quantite')->nullable();
            $table->enum('statut', ['nouveau', 'en_cours', 'traite', 'archive'])->default('nouveau');
            $table->text('notes_admin')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('demandes_devis');
    }
};
