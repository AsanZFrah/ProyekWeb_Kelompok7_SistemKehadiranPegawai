<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PegawaiController;
use App\Http\Controllers\PresensiController;

// Rute Publik (Halaman login / landing)
Route::get('/', function () {
    return redirect('/login');
});

// Autentikasi Menggunakan Laravel Breeze / Custom Login
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'apiLogin']);
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    Route::get('/dashboard', [AuthController::class, 'dashboard'])->name('dashboard');

    // Rute Presensi - Dapat diakses oleh Admin (Melihat Semua) dan User biasa (Isi Presensi)
    Route::get('/presensi', [PresensiController::class, 'index'])->name('presensi.index');
    Route::post('/presensi/store', [PresensiController::class, 'store'])->name('presensi.store');

    // Rute CRUD Pegawai & Histori Presensi Khusus Admin
    Route::middleware('admin')->group(function () {
        // CRUD Pegawai (Relasi Master Table)
        Route::get('/pegawai', [PegawaiController::class, 'index'])->name('pegawai.index');
        Route::get('/pegawai/create', [PegawaiController::class, 'create'])->name('pegawai.create');
        Route::post('/pegawai', [PegawaiController::class, 'store'])->name('pegawai.store');
        Route::get('/pegawai/{id}/edit', [PegawaiController::class, 'edit'])->name('pegawai.edit');
        Route::put('/pegawai/{id}', [PegawaiController::class, 'update'])->name('pegawai.update');
        Route::delete('/pegawai/{id}', [PegawaiController::class, 'destroy'])->name('pegawai.destroy');

        // Admin Edit & Hapus Presensi
        Route::get('/presensi/{id}/edit', [PresensiController::class, 'edit'])->name('presensi.edit');
        Route::put('/presensi/{id}', [PresensiController::class, 'update'])->name('presensi.update');
        Route::delete('/presensi/{id}', [PresensiController::class, 'destroy'])->name('presensi.destroy');
    });
});
