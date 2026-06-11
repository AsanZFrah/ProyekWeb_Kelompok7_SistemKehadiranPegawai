@extends('layouts.master')

@section('title', 'Daftar Pegawai (Master Data)')

@section('content')
<div class="row mb-4 align-items-center">
    <div class="col-sm-6">
        <h2 class="fw-bold mb-1 text-dark"><i class="fa-solid fa-users text-primary me-2"></i>Data Pegawai</h2>
        <p class="text-muted small">Kelola seluruh data pegawai terdaftar</p>
    </div>
    <div class="col-sm-6 text-sm-end mt-2 mt-sm-0">
        <a href="{{ route('pegawai.create') }}" class="btn btn-primary rounded-3 px-4 py-2 small fw-bold">
            <i class="fa-solid fa-user-plus me-1"></i> Tambah Pegawai
        </a>
    </div>
</div>

<div class="card border-0 shadow-sm rounded-4 overflow-hidden">
    <div class="card-body p-0">
        <div class="table-responsive">
            <table class="table table-hover align-middle mb-0 text-xs">
                <thead class="table-light text-uppercase tracking-wider">
                    <tr>
                        <th class="py-3 px-4">NIP (18 Digit)</th>
                        <th class="py-3">Nama Pegawai</th>
                        <th class="py-3">Jabatan</th>
                        <th class="py-3">Email Resmi</th>
                        <th class="py-3">No. Telepon</th>
                        <th class="py-3 text-center" style="width: 150px;">Aksi (Admin)</th>
                    </tr>
                </thead>
                <tbody class="divide-y">
                    @forelse($pegawai as $peg)
                    <tr>
                        <td class="font-mono fw-bold py-3 px-4">{{ $peg->nip }}</td>
                        <td class="fw-semibold text-dark">{{ $peg->nama }}</td>
                        <td><span class="badge bg-secondary py-1.5 px-2.5 rounded-3">{{ $peg->jabatan }}</span></td>
                        <td>{{ $peg->email }}</td>
                        <td>{{ $peg->no_telepon ?? '-' }}</td>
                        <td class="text-center">
                            <div class="d-inline-flex gap-1">
                                <a href="{{ route('pegawai.edit', $peg->id) }}" class="btn btn-sm btn-outline-secondary p-1.5 rounded-3" title="Edit Pegawai">
                                    <i class="fa-solid fa-pen-to-square"></i>
                                </a>
                                <form action="{{ route('pegawai.destroy', $peg->id) }}" method="POST" onsubmit="return confirm('Apakah Anda yakin ingin menghapus pegawai ini secara permanen?')">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="btn btn-sm btn-outline-danger p-1.5 rounded-3" title="Hapus Pegawai">
                                        <i class="fa-solid fa-trash-can"></i>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="6" class="text-center text-muted p-5">
                            <i class="fa-regular fa-folder-open fa-3x mb-3 text-secondary-emphasis"></i>
                            <p class="mb-0 small font-semibold text-gray-500">Belum ada pegawai terdaftar dalam database.</p>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>
@endsection
