<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Glavna tabela za narudžbine
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            // Povezujemo sa stolom. Ako se obriše sto, briše se i narudžbina (cascade)
            $table->foreignId('restaurant_table_id')->constrained('restaurant_tables')->onDelete('cascade');
            $table->decimal('total_price', 8, 2)->default(0);
            $table->timestamps();
        });

        // Tabela za stavke unutar narudžbine (šta je tačno naručeno)
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('orders')->onDelete('cascade');
            $table->foreignId('product_id')->constrained('products');
            $table->integer('quantity');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
    }
};
