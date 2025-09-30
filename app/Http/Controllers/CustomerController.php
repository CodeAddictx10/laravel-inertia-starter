<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('customer/index', [
            'data' => User::whereDoesntHave('roles')->get()
        ]);
    }

    public function show(int $id)
    {
        return Inertia::render('customer/show', [
            'data' => User::with('bank_details', 'addresses', 'vehicles.type', 'vehicles.brand')->findOrFail($id)
        ]);
    }
}
