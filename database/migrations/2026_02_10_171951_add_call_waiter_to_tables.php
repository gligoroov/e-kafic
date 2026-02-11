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
        // PAZI: ovde mora biti restaurant_tables
        Schema::table('restaurant_tables', function (Blueprint $table) {
            $table->boolean('waiter_called')->default(false);
        });
    }

    public function down(): void
    {
        Schema::table('restaurant_tables', function (Blueprint $table) {
            $table->dropColumn('waiter_called');
        });
    }

};
