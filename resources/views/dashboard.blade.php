@extends('layouts.master')

@section('title', 'Dashboard Utama')

@section('content')
<!-- Welcome Banner -->
<div class="p-5 mb-4 bg-gradient-to-r text-white rounded-4 shadow-sm" style="background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%);">
    <div class="row align-items-center">
        <div class="col-md-8">
            <h1 class="display-6 fw-bold">Selamat Datang Ke Sistem Presensi, {{ auth()->user()->name }}!</h1>
            <p class="lead mb-0 small opacity-75">Kelola kehadiran, izin, sakit, dan data master kepegawaian Anda di sini secara aman.</p>
        </div>
        <div class="col-md-4 text-md-end mt-3 mt-md-0">
            <div class="bg-white bg-opacity-25 backdrop-blur rounded-3 p-3 d-inline-block text-start">
                <div class="small text-uppercase tracking-wider opacity-75 font-semibold">Tipe Otoritas Anda</div>
                <div class="fs-5 fw-bold text-uppercase"><i class="fa-solid fa-user-shield me-2 text-warning"></i>{{ auth()->user()->role }}</div>
            </div>
        </div>
    </div>
</div>

<!-- Dashboard Stats Widgets -->
<div class="row g-4 mb-5">
    <div class="col-md-4">
        <div class="card main-card h-100 border-0 shadow-sm">
            <div class="card-body p-4 d-flex align-items-center">
                <div class="bg-primary-subtle text-primary p-3 rounded-3 me-3">
                    <i class="fa-solid fa-users fa-2xl"></i>
                </div>
                <div>
                    <h6 class="text-muted mb-1 small text-uppercase font-semibold">Modul Pegawai</h6>
                    <p class="fs-4 fw-bold mb-0">Fitur Master</p>
                </div>
            </div>
            <div class="card-footer bg-light border-0 py-3 px-4">
                @if(auth()->user()->role === 'admin')
                    <a href="{{ route('pegawai.index') }}" class="small text-decoration-none fw-semibold">Kelola Data Pegawai <i class="fa-solid fa-arrow-right ms-1"></i></a>
                @else
                    <span class="small text-muted">Akses Terkunci (Regular User)</span>
                @endif
            </div>
        </div>
    </div>

    <div class="col-md-4">
        <div class="card main-card h-100 border-0 shadow-sm">
            <div class="card-body p-4 d-flex align-items-center">
                <div class="bg-success-subtle text-success p-3 rounded-3 me-3">
                    <i class="fa-solid fa-calendar-check fa-2xl"></i>
                </div>
                <div>
                    <h6 class="text-muted mb-1 small text-uppercase font-semibold">Aksi Presensi</h6>
                    <p class="fs-4 fw-bold mb-0">Input Kehadiran</p>
                </div>
            </div>
            <div class="card-footer bg-light border-0 py-3 px-4">
                <a href="{{ route('presensi.index') }}" class="small text-decoration-none fw-semibold text-success">Isi Absensi Sekarang <i class="fa-solid fa-arrow-right ms-1"></i></a>
            </div>
        </div>
    </div>

</div>
@endsection
