<?php

use App\Livewire\Store;
use Illuminate\Support\Facades\Route;

Route::get('/', Store::class)->name('store');

Route::get('/up', fn () => response()->json(['status' => 'ok']));
