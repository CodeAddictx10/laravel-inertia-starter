<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;

class ThemeController extends Controller
{
    public function updateColor(Request $request)
    {
        $request->validate([
            'color' => 'required|in:Default,Twitter,Supabase,Vercel'
        ]);

        $cookie = Cookie::make('theme_color', $request->color, 525600); // 1 year

        return back()->withCookie($cookie);
    }

    public function updateMode(Request $request)
    {
        $request->validate([
            'mode' => 'required|in:light,dark'
        ]);

        $cookie = Cookie::make('theme_mode', $request->mode, 525600);

        return back()->withCookie($cookie);
    }
}
