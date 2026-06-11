<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    // Tampilkan halaman index login (Modul 8)
    public function showLogin()
    {
        return view('auth.login');
    }

    // Tangani Request Login (Modul 6 & Modul 8)
    public function apiLogin(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|string',
            'password' => 'required|string',
        ], [
            'email.required' => 'Kolom Username/Email wajib diisi.',
            'password.required' => 'Kata sandi wajib diisi.'
        ]);

        // Autentikasi Menggunakan Facade Auth bawaan (Breeze/Standard)
        if (Auth::attempt([
            'email' => $credentials['email'], 
            'password' => $credentials['password']
        ])) {
            $request->session()->regenerate();

            // Redirect ke halaman dashboard utama setelah sukses
            return redirect()->intended('dashboard')
                ->with('success', 'Selamat Datang! Login berhasil dijalankan.');
        }

        // Return error ke session jika autentikasi gagal (Menerapkan old() input)
        return back()->withErrors([
            'email' => 'Username atau Password salah! Periksa kembali kredensial seeder Anda.',
        ])->onlyInput('email');
    }

    // Dashboard Portal (Halaman utama setelah Autentikasi)
    public function dashboard()
    {
        return view('dashboard');
    }

    // Tangani proses Keluar/Logout
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login')
            ->with('success', 'Anda telah berhasil log out dari sistem.');
    }
}
