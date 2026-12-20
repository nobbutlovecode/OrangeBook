<?php

use App\Http\Controllers\StoreController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StoreController::class, 'show'])->name('store');
Route::post('/cart/{slug}', [StoreController::class, 'change'])->name('store.cart');
Route::post('/checkout', [StoreController::class, 'checkout'])->name('store.checkout');
Route::get('/up', fn () => response('OK')->header('Content-Type', 'text/plain; charset=UTF-8'));
