<?php

namespace App\Http\Controllers;

use App\Models\Requisition;
use Illuminate\Http\Request;

class RequisitionController extends Controller
{
    // Konobar šalje trebovanje
    public function store(Request $request)
    {
        Requisition::create([
            'user_id' => $request->user_id, // ID konobara koji šalje
            'content' => $request->content  // Tekst (npr. "Fali nam mleka")
        ]);

        return response()->json(['message' => 'Trebovanje je poslato gazdi!']);
    }

    // Gazda vidi sva trebovanja
    public function index()
    {
        return response()->json(Requisition::with('user')->where('is_completed', false)->get());
    }
}
