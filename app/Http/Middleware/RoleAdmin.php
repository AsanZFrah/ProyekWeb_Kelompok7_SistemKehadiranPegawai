<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleAdmin
{
    // Proteksi Hak Akses untuk Admin saja (Modul 8)
    public function handle(Request $request, Closure $next): Response
    {
        if (auth()->check() && auth()->user()->role === 'admin') {
            return $next($request);
        }

        // Tampilkan error 403 jika user biasa mencoba mengakses fitur admin
        abort(403, 'Akses Ditolak: Anda tidak memiliki wewenang Administrator.');
    }
}
