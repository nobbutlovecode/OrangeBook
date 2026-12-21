<?php

use App\Http\Controllers\StoreController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StoreController::class, 'show'])->block(10, 2)->name('store');
Route::post('/cart/{slug}', [StoreController::class, 'change'])->block(10, 2)->name('store.cart');
Route::post('/checkout', [StoreController::class, 'checkout'])->block(10, 2)->name('store.checkout');
Route::get('/store.css', function () {
    $css = response()->file(resource_path('store.css'), [
        'Content-Type' => 'text/css; charset=UTF-8',
        'Cache-Control' => 'public, max-age=300',
    ]);
    $css->setAutoEtag();
    $css->isNotModified(request());

    return $css;
})->withoutMiddleware('web');

Route::get('/up', fn () => response('OK')->header('Content-Type', 'text/plain; charset=UTF-8'))->block(10, 2);
