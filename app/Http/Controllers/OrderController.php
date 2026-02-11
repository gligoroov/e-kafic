<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        // $request sadrži: table_id i listu artikala (product_id i quantity)

        return DB::transaction(function () use ($request) {
            // 1. Kreiramo glavnu narudžbinu
            $order = Order::create([
                'restaurant_table_id' => $request->table_id,
                'total_price' => 0 // Izračunaćemo ga u hodu
            ]);

            $total = 0;

            // 2. Prolazimo kroz svaki artikal koji je konobar kliknuo
            foreach ($request->items as $item) {
                $product = Product::find($item['product_id']);
                $subtotal = $product->price * $item['quantity'];
                $total += $subtotal;

                // Upisujemo stavku narudžbine
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item['quantity']
                ]);
            }

            // 3. Ažuriramo ukupnu cenu u glavnoj narudžbini
            $order->update(['total_price' => $total]);

            return response()->json(['message' => 'Narudžbina uspešno poslata!', 'order_id' => $order->id], 201);

            public function index()
            {
                // Povlačimo sve narudžbine, ali "sa sobom" vuku i podatke o stolu i stavkama (Eager Loading)
                $orders = Order::with(['items.product', 'table'])->get();

                return response()->json($orders);
            }

            public function checkout($tableId)
            {
                // 1. Pronalazimo sve aktivne narudžbine za taj sto
                $orders = Order::where('restaurant_table_id', $tableId)->with('items.product')->get();

                if ($orders->isEmpty()) {
                    return response()->json(['message' => 'Ovaj sto nema aktivnih narudžbina.'], 404);
                }

                // 2. Pripremamo podatke za "štampu" (tekst računa)
                $billData = [
                    'table_number' => $tableId,
                    'time' => now()->format('H:i:s d.m.Y'),
                    'items' => [],
                    'grand_total' => 0
                ];

                foreach ($orders as $order) {
                    foreach ($order->items as $item) {
                        $billData['items'][] = [
                            'name' => $item->product->name,
                            'quantity' => $item->quantity,
                            'price' => $item->product->price,
                            'subtotal' => $item->quantity * $item->product->price
                        ];
                        $billData['grand_total'] += $item->quantity * $item->product->price;
                    }
                }

                // 3. BRISANJE - Resetujemo stanje stola (brišemo narudžbine)
                // Zahvaljujući onom 'onDelete('cascade')', obrisali smo i stavke automatski!
                Order::where('restaurant_table_id', $tableId)->delete();

                // Opciono: Resetujemo i "poziv konobara" ako je bio uključen
                \App\Models\RestaurantTable::where('id', $tableId)->update(['waiter_called' => false]);

                return response()->json([
                    'message' => 'Račun uspešno izdat!',
                    'bill' => $billData
                ]);
            }
        });
    }
}
