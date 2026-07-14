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
        Schema::create('realisations', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->enum('categorie', ['Bâtiment', 'Infrastructures', 'Aménagement']);
            $table->string('localisation')->nullable();
            $table->year('annee');
            $table->text('description');
            $table->json('tags')->nullable();
            $table->json('photos_avant')->nullable();
            $table->json('photos_apres')->nullable();
            $table->json('rendus_3d')->nullable();
            $table->boolean('publie')->default(true);
            $table->integer('ordre')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('realisations');
    }
};
