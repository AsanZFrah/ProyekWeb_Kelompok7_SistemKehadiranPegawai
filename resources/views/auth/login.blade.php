@extends('layouts.master')

@section('title', 'Login Sistem Presensi')

@section('content')
<div class="row justify-content-center align-items-center" style="min-height: 70vh;">
    <div class="col-md-5">
        <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-5">
                <div class="text-center mb-4">
                    <div class="d-inline-flex align-items-center justify-content-center bg-primary-subtle text-primary rounded-circle mb-3" style="width: 60px; height: 60px;">
                        <i class="fa-solid fa-key fa-2xl"></i>
                    </div>
                    <h3 className="fw-bold text-dark">Portal Presensi</h3>
                    <p class="text-muted small">Masuk untuk mencatat kehadiran harian pegawai</p>
                </div>

                <form action="/login" method="POST">
                    @csrf
                    
                    <div class="mb-3">
                        <label for="email" class="form-label font-semibold text-xs text-muted">Email / Username Seeder</label>
                        <input 
                            type="text" 
                            name="email" 
                            id="email" 
                            class="form-control rounded-3 @error('email') is-invalid @enderror" 
                            placeholder="admin atau nama pegawai (e.g. budi)" 
                            value="{{ old('email') }}" 
                            required
                        >
                        @error('email')
                            <div class="invalid-feedback text-xs">
                                {{ $message }}
                            </div>
                        @enderror
                    </div>

                    <div class="mb-4">
                        <label for="password" class="form-label font-semibold text-xs text-muted">Kata Sandi (Password)</label>
                        <input 
                            type="password" 
                            name="password" 
                            id="password" 
                            class="form-control rounded-3" 
                            placeholder="admin123 atau 1234" 
                            required
                        >
                    </div>

                    <button type="submit" class="btn btn-primary w-full py-2.5 rounded-3 fw-bold shadow-sm">
                        <i class="fa-solid fa-right-to-bracket me-2"></i> Masuk Sekarang
                    </button>
                </form>
            </div>
        </div>
    </div>
</div>
@endsection
