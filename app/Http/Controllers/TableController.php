<?php

namespace App\Http\Controllers;

use App\Models\RestaurantTable;
use Illuminate\Http\Request;

class TableController extends Controller
{
    public function generateQRLinks()
    {
        $tables = RestaurantTable::all();
        $baseUrl = "http://localhost:3000/menu/"; // Link tvog budućeg React sajta

        $qrList = $tables->map(function ($table) use ($baseUrl) {
            return [
                'table_number' => $table->table_number,
                'qr_link' => $baseUrl . $table->id
            ];
        });

        return response()->json($qrList);
    }

    public function callWaiter($id)
    {
        $table = \App\Models\RestaurantTable::find($id);
        $table->update(['waiter_called' => true]);
        return response()->json(['message' => 'Konobar je obavešten!']);
    }
}
