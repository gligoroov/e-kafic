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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');             // Naziv pića (npr. Espresso)
            $table->text('description')->nullable(); // Opis
            $table->decimal('price', 8, 2);     // Cena
            $table->string('category');         // Kafa, Sok, Pivo...
            $table->string('supplier_type')->nullable();    // Pepsi, Heineken, Metro...
            $table->string('image_url')->nullable(); // Link do slike
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
