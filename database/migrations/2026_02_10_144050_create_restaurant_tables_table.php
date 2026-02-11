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
        Schema::create('restaurant_tables', function (Blueprint $table) {
            $table->id();
            $table->integer('table_number')->unique(); // Broj stola
            $table->integer('x_pos')->default(0);      // Pozicija levo-desno
            $table->integer('y_pos')->default(0);      // Pozicija gore-dole
            $table->string('status')->default('free'); // Status: slobodan, zauzet, zove
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('restaurant_tables');
    }
};
