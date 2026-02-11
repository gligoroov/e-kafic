<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Prvo pokrećemo seedere za stolove i proizvode koje smo već napravili
        $this->call([
            TableSeeder::class,
            ProductSeeder::class,
        ]);

        // 2. Pravimo GAZDU
        User::create([
            'name' => 'Glavni Gazda',
            'email' => 'gazda@primer.com',
            'password' => Hash::make('gazda123'),
            'role' => 'gazda',
        ]);

        // 3. Pravimo jednog KONOBARA za test
        User::create([
            'name' => 'Konobar Marko',
            'email' => 'marko@primer.com',
            'password' => Hash::make('konobar123'),
            'role' => 'konobar',
        ]);

        // Možeš dodati još konobara po potrebi na isti način
    }
}
