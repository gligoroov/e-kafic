<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            // KAFA
            ['name' => 'Espresso', 'description' => '25ml', 'price' => 230, 'category' => 'Kafa'],
            ['name' => 'Lungo', 'description' => '55ml', 'price' => 230, 'category' => 'Kafa'],
            ['name' => 'Ristretto', 'description' => '15ml', 'price' => 230, 'category' => 'Kafa'],
            ['name' => 'Macchiato', 'description' => '35ml', 'price' => 250, 'category' => 'Kafa'],
            ['name' => 'Cappuccino', 'description' => '200ml', 'price' => 295, 'category' => 'Kafa'],
            ['name' => 'Americano', 'description' => '180ml', 'price' => 230, 'category' => 'Kafa'],
            ['name' => 'Caffe Latte', 'description' => '220ml', 'price' => 310, 'category' => 'Kafa'],
            ['name' => 'Latte Macchiato', 'description' => '220ml', 'price' => 310, 'category' => 'Kafa'],
            ['name' => 'Moka', 'description' => '220ml', 'price' => 390, 'category' => 'Kafa'],
            ['name' => 'Freddo Cappuccino', 'description' => '280ml', 'price' => 340, 'category' => 'Kafa'],
            ['name' => 'Ness Coffee', 'description' => '280ml', 'price' => 290, 'category' => 'Kafa'],
            ['name' => 'Domaća Kafa', 'description' => '180ml', 'price' => 240, 'category' => 'Kafa'],

            // ČAJEVI
            ['name' => 'Fruity Camomile', 'description' => '200ml - Cvetna kamilica i narandža', 'price' => 320, 'category' => 'Čajevi'],
            ['name' => 'Red Berries', 'description' => '200ml - Bobičasto voće i hibiskus', 'price' => 320, 'category' => 'Čajevi'],
            ['name' => 'Morocan Mint', 'description' => '200ml - Zeleni čaj i menta', 'price' => 320, 'category' => 'Čajevi'],
            ['name' => 'English Breakfast', 'description' => '200ml - Cejlonski crni čaj', 'price' => 320, 'category' => 'Čajevi'],
            ['name' => 'Morgentau', 'description' => '200ml - Zeleni čaj, mango i limun', 'price' => 320, 'category' => 'Čajevi'],
            ['name' => 'Masala Chai', 'description' => '200ml - Crni čaj sa indijskim začinima', 'price' => 320, 'category' => 'Čajevi'],
            ['name' => 'Green Dragon Lung Ching', 'description' => '200ml - Kineski zeleni čaj', 'price' => 320, 'category' => 'Čajevi'],

            // VODA
            ['name' => 'Aqua Viva', 'description' => '250ml', 'price' => 250, 'category' => 'Voda'],
            ['name' => 'Knjaz Miloš', 'description' => '250ml - gazirana', 'price' => 250, 'category' => 'Voda'],
            ['name' => 'Knjaz Miloš Limun', 'description' => '250ml - aromatična', 'price' => 280, 'category' => 'Voda'],
            ['name' => 'Knjaz Miloš Narandža', 'description' => '250ml - aromatična', 'price' => 280, 'category' => 'Voda'],
            ['name' => 'Aqua Viva Velika', 'description' => '750ml', 'price' => 370, 'category' => 'Voda'],
            ['name' => 'Knjaz Miloš Velika', 'description' => '750ml - gazirana', 'price' => 380, 'category' => 'Voda'],

            // SOKOVI
            ['name' => 'Pepsi', 'description' => '250ml', 'price' => 290, 'category' => 'Sokovi'],
            ['name' => 'Pepsi Max', 'description' => '250ml', 'price' => 290, 'category' => 'Sokovi'],
            ['name' => 'Mirinda', 'description' => '250ml', 'price' => 290, 'category' => 'Sokovi'],
            ['name' => 'Seven-Up', 'description' => '250ml', 'price' => 290, 'category' => 'Sokovi'],
            ['name' => 'Evervess Bitter Lemon', 'description' => '250ml', 'price' => 320, 'category' => 'Sokovi'],
            ['name' => 'Evervess Tonic Water', 'description' => '250ml', 'price' => 320, 'category' => 'Sokovi'],
            ['name' => 'Cockta', 'description' => '250ml', 'price' => 290, 'category' => 'Sokovi'],
            ['name' => 'Orangina', 'description' => '250ml', 'price' => 390, 'category' => 'Sokovi'],
            ['name' => 'Gusto (razni ukusi)', 'description' => '200ml', 'price' => 320, 'category' => 'Sokovi'],

            // ENERGETSKA PIĆA
            ['name' => 'Red Bull', 'description' => '250ml', 'price' => 430, 'category' => 'Energetska pića'],
            ['name' => 'Guarana', 'description' => '250ml', 'price' => 300, 'category' => 'Energetska pića'],

            // PIVO
            ['name' => 'Zaječarsko', 'description' => '330ml', 'price' => 290, 'category' => 'Pivo'],
            ['name' => 'Birra Moretti', 'description' => '330ml', 'price' => 330, 'category' => 'Pivo'],
            ['name' => 'Heineken', 'description' => '250ml', 'price' => 350, 'category' => 'Pivo'],
            ['name' => 'Kronenbourg 1664', 'description' => '330ml', 'price' => 350, 'category' => 'Pivo'],

            // RAKIJA
            ['name' => 'Dostojna Šljiva', 'description' => '30ml', 'price' => 310, 'category' => 'Rakija'],
            ['name' => 'Dostojna Kajsija', 'description' => '30ml', 'price' => 350, 'category' => 'Rakija'],
            ['name' => 'Dostojna Dunja', 'description' => '30ml', 'price' => 360, 'category' => 'Rakija'],
            ['name' => 'Dostojna Jabuka', 'description' => '30ml', 'price' => 310, 'category' => 'Rakija'],
            ['name' => 'Dostojna Medovača', 'description' => '30ml', 'price' => 310, 'category' => 'Rakija'],
            ['name' => 'Dostojna Viljamovka', 'description' => '30ml', 'price' => 320, 'category' => 'Rakija'],
            ['name' => 'Zarić Kraljica', 'description' => '30ml - šljiva', 'price' => 410, 'category' => 'Rakija'],
            ['name' => 'Zavet Šljiva 15', 'description' => '30ml', 'price' => 1800, 'category' => 'Rakija'],

            // VISKI
            ['name' => 'Ballantines Finest', 'description' => '30ml', 'price' => 310, 'category' => 'Viski'],
            ['name' => 'Ballantines 12 Y.O.', 'description' => '30ml', 'price' => 510, 'category' => 'Viski'],
            ['name' => 'Johnnie Walker Red', 'description' => '30ml', 'price' => 310, 'category' => 'Viski'],
            ['name' => 'Johnnie Walker Black', 'description' => '30ml', 'price' => 480, 'category' => 'Viski'],
            ['name' => 'Chivas Regal 12 Y.O.', 'description' => '30ml', 'price' => 510, 'category' => 'Viski'],
            ['name' => 'Chivas Regal XV', 'description' => '30ml', 'price' => 870, 'category' => 'Viski'],
            ['name' => 'Jameson', 'description' => '30ml', 'price' => 320, 'category' => 'Viski'],
            ['name' => 'Jameson Black Barrel', 'description' => '30ml', 'price' => 570, 'category' => 'Viski'],
            ['name' => 'Jack Daniels', 'description' => '30ml', 'price' => 430, 'category' => 'Viski'],

            // VODKA & LIKERI
            ['name' => 'Absolut Vodka', 'description' => '30ml', 'price' => 310, 'category' => 'Vodka'],
            ['name' => 'Grey Goose', 'description' => '30ml', 'price' => 590, 'category' => 'Vodka'],
            ['name' => 'Aperol', 'description' => '30ml', 'price' => 310, 'category' => 'Likeri'],
            ['name' => 'Pelinkovac', 'description' => '50ml', 'price' => 310, 'category' => 'Likeri'],
            ['name' => 'Jagermeister', 'description' => '30ml', 'price' => 320, 'category' => 'Likeri'],

            // VINA
            ['name' => 'Vranac Pro Corde', 'description' => '750ml', 'price' => 1900, 'category' => 'Vina'],
            ['name' => 'Krstač', 'description' => '750ml', 'price' => 1250, 'category' => 'Vina'],
            ['name' => 'Chardonnay', 'description' => '750ml', 'price' => 1350, 'category' => 'Vina'],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
