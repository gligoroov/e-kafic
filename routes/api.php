<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Product;
use App\Models\RestaurantTable;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\RequisitionController;
use App\Http\Controllers\TableController;

/*
|--------------------------------------------------------------------------
| JAVNE RUTE (Mogu im pristupiti svi, i gost i neulogovani)
|--------------------------------------------------------------------------
*/

// Login ruta - ovde konobar i gazda kucaju email i šifru
Route::post('/login', [AuthController::class, 'login']);

// Meni za gosta (grupisano po kategorijama)
Route::get('/products', function () {
    return Product::all()->groupBy('category');
});

// Mapa stolova (da drugar može da prikaže sto pre logina ako zatreba)
Route::get('/tables', function () {
    return RestaurantTable::all();
});

// Kada gost sam naručuje preko QR koda
Route::post('/orders/guest', [OrderController::class, 'store']);

// za qr kod
Route::get('/generate-qr-links', [TableController::class, 'generateQRLinks']);

// Gost zove konobara
Route::post('/tables/{id}/call', [TableController::class, 'callWaiter']);
/*
|--------------------------------------------------------------------------
| ZAŠTIĆENE RUTE (Samo za ulogovane - Konobar i Gazda)
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {

    // Odjava
    Route::post('/logout', [AuthController::class, 'logout']);

    // Rad sa narudžbinama (Pregled za konobara i naplata)
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/tables/{id}/checkout', [OrderController::class, 'checkout']);

    // Rad sa trebovanjima (Šalje konobar, vidi gazda)
    Route::post('/requisitions', [RequisitionController::class, 'store']);
    Route::get('/requisitions', [RequisitionController::class, 'index']);

    // GAZDA - Upravljanje konobarima
    Route::get('/admin/waiters', [AdminController::class, 'getWaiters']);
    Route::post('/admin/waiters', [AdminController::class, 'addWaiter']);
    Route::delete('/admin/waiters/{id}', [AdminController::class, 'deleteWaiter']);

    // GAZDA - Zarada i dobavljači
    Route::get('/admin/earnings', [AdminController::class, 'getDailyEarnings']);
    Route::get('/admin/suppliers', [AdminController::class, 'getSuppliers']);

    // GAZDA - Izmena menija
    Route::post('/admin/products', [AdminController::class, 'addProduct']);
    Route::put('/admin/products/{id}', [AdminController::class, 'updateProduct']);
    Route::delete('/admin/products/{id}', [AdminController::class, 'deleteProduct']);

    // Podaci o trenutno ulogovanom korisniku
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
