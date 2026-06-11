@extends('layouts.master')

@section('title', 'Perbarui Data Pegawai')

@section('content')
<div class="row justify-content-center">
    <div class="col-md-8">
        <div class="d-flex align-items-center mb-4">
            <a href="{{ route('pegawai.index') }}" class="btn btn-outline-secondary btn-sm rounded-circle me-3" style="width: 36px; height: 36px; display: inline-flex; align-items:center; justify-content:center;">
                <i class="fa-solid fa-arrow-left"></i>
            </a>
            <div>
                <h3 class="fw-bold mb-0">Ubah Data Pegawai</h3>
                <p class="text-muted small mb-0">Perbarui informasi pegawai di database master</p>
            </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
            <form action="{{ route('pegawai.update', $pegawai->id) }}" method="POST">
                @csrf
                @method('PUT')

                <div class="mb-3">
                    <label for="nip" class="form-label font-semibold small text-muted">Nomor Induk Pegawai (NIP)</label>
                    <input 
                        type="text" 
                        name="nip" 
                        id="nip" 
                        class="form-control rounded-3 @error('nip') is-invalid @enderror" 
                        placeholder="Contoh: 198804122015031002" 
                        value="{{ old('nip', $pegawai->nip) }}"
                    >
                    @error('nip')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>

                <div class="mb-3">
                    <label for="nama" class="form-label font-semibold small text-muted">Nama Lengkap Pegawai</label>
                    <input 
                        type="text" 
                        name="nama" 
                        id="nama" 
                        class="form-control rounded-3 @error('nama') is-invalid @enderror" 
                        placeholder="Nama Lengkap" 
                        value="{{ old('nama', $pegawai->nama) }}"
                    >
                    @error('nama')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>

                <div class="mb-3">
                    <label for="jabatan" class="form-label font-semibold small text-muted">Jabatan Dinas</label>
                    <select name="jabatan" id="jabatan" class="form-select rounded-3 @error('jabatan') is-invalid @enderror">
                        <option value="Manajer IT" {{ old('jabatan', $pegawai->jabatan) === 'Manajer IT' ? 'selected' : '' }}>Manajer IT</option>
                        <option value="HRD Officer" {{ old('jabatan', $pegawai->jabatan) === 'HRD Officer' ? 'selected' : '' }}>HRD Officer</option>
                        <option value="Software Engineer" {{ old('jabatan', $pegawai->jabatan) === 'Software Engineer' ? 'selected' : '' }}>Software Engineer</option>
                        <option value="Staff Administrasi" {{ old('jabatan', $pegawai->jabatan) === 'Staff Administrasi' ? 'selected' : '' }}>Staff Administrasi</option>
                        <option value="Quality Assurance" {{ old('jabatan', $pegawai->jabatan) === 'Quality Assurance' ? 'selected' : '' }}>Quality Assurance</option>
                    </select>
                    @error('jabatan')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>

                <div class="mb-3">
                    <label for="email" class="form-label font-semibold small text-muted">Alamat Email Resmi</label>
                    <input 
                        type="email" 
                        name="email" 
                        id="email" 
                        class="form-control rounded-3 @error('email') is-invalid @enderror" 
                        placeholder="pegawai@perusahaan.com" 
                        value="{{ old('email', $pegawai->email) }}"
                    >
                    @error('email')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>

                <div class="mb-4">
                    <label for="no_telepon" class="form-label font-semibold small text-muted">Nomor Telepon (Optional)</label>
                    <input 
                        type="text" 
                        name="no_telepon" 
                        id="no_telepon" 
                        class="form-control rounded-3 @error('no_telepon') is-invalid @enderror" 
                        placeholder="Contoh: 08123456789" 
                        value="{{ old('no_telepon', $pegawai->no_telepon) }}"
                    >
                    @error('no_telepon')
                        <div class="invalid-feedback">{{ $message }}</div>
                    @enderror
                </div>

                <div class="d-flex justify-content-end gap-2">
                    <a href="{{ route('pegawai.index') }}" class="btn btn-light rounded-3 px-4">Batal</a>
                    <button type="submit" class="btn btn-primary rounded-3 px-4 fw-bold">Update Pegawai</button>
                </div>
            </form>
        </div>
    </div>
</div>
@endsection
