<?php

use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ThemeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Root path serves the dashboard for authenticated users
// Guests will be redirected to login by the auth middleware


Route::post('/theme/color', [ThemeController::class, 'updateColor'])->name('theme.color');
Route::post('/theme/mode', [ThemeController::class, 'updateMode'])->name('theme.mode');


Route::middleware(['auth'])->group(function () {
    Route::get('/', fn () => Inertia::render('dashboard'))->name('dashboard');

    Route::resource('customers', CustomerController::class)->only(['index', 'show']);

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
