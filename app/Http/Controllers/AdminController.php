<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Order;
use Illuminate\Http\Request;
use Carbon\Carbon;

class AdminController extends Controller
{
    // 1. Spisak svih konobara
    public function getWaiters()
    {
        return response()->json(User::where('role', 'konobar')->get());
    }

    // 2. Ukupna zarada za danas
    public function getDailyEarnings()
    {
        $today = Carbon::today();
        $earnings = Order::whereDate('created_at', $today)->sum('total_price');

        return response()->json([
            'date' => $today->format('d.m.Y'),
            'total_earnings' => $earnings
        ]);
    }


    public function getSuppliers()
    {
        return response()->json([
            [
                'group' => 'Pepsi (Sokovi, Voda, Energy)',
                'contact' => '0641234567',
                'type' => 'call'
            ],
            [
                'group' => 'Heineken (Zaječarsko, Moretti, Heineken)',
                'contact' => '0647654321',
                'type' => 'call'
            ],
            [
                'group' => 'Metro (Kafa, Žestina, Mleko, Vina)',
                'link' => 'https://www.metro.rs/online-shop',
                'type' => 'link'
            ]
        ]);
    }



    // Brisanje artikla
    public function deleteProduct($id) {
        \App\Models\Product::destroy($id);
        return response()->json(['message' => 'Artikal obrisan']);
    }

    // Izmena cene ili naziva
    public function updateProduct(Request $request, $id) {
        $product = \App\Models\Product::find($id);
        $product->update($request->all());
        return response()->json(['message' => 'Artikal ažuriran']);
    }

    // Dodavanje novog artikla
    public function addProduct(Request $request) {
        \App\Models\Product::create($request->all());
        return response()->json(['message' => 'Novi artikal dodat u meni']);
    }



    // Dodavanje novog konobara
    public function addWaiter(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6'
        ]);

        $waiter = \App\Models\User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => \Illuminate\Support\Facades\Hash::make($request->password),
            'role' => 'konobar' // Automatski mu dodjeljujemo ulogu konobara
        ]);

        return response()->json(['message' => 'Konobar uspješno dodat!', 'user' => $waiter], 201);
    }

    // Brisanje konobara (otkaz)
    public function deleteWaiter($id)
    {
        $user = \App\Models\User::find($id);

        if (!$user || $user->role !== 'konobar') {
            return response()->json(['message' => 'Konobar nije pronađen ili nemate ovlaštenje.'], 404);
        }

        $user->delete();
        return response()->json(['message' => 'Nalog konobara je uspješno obrisan.']);
    }
}
