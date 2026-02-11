<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TableSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('restaurant_tables')->insert([
            ['table_number' => 1, 'x_pos' => 50, 'y_pos' => 50, 'status' => 'free'],
            ['table_number' => 2, 'x_pos' => 200, 'y_pos' => 50, 'status' => 'free'],
            ['table_number' => 3, 'x_pos' => 50, 'y_pos' => 200, 'status' => 'calling'],
        ]);
    }
}
