<?php

namespace App\Http\Controllers;

use App\Models\Pegawai;
use Illuminate\Http\Request;

class PegawaiController extends Controller
{
    // Modul 7 & Modul 9 (Eager Loading & Read)
    public function index()
    {
        $pegawai = Pegawai::orderBy('nama', 'asc')->get();
        return view('pegawai.index', compact('pegawai'));
    }

    public function create()
    {
        return view('pegawai.create');
    }

    // Modul 6 & Modul 7 (Form Validation & Save)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nip' => 'required|numeric|unique:pegawais,nip|digits:18',
            'nama' => 'required|string|min:3|max:100',
            'jabatan' => 'required|string|max:50',
            'email' => 'required|email|unique:pegawais,email',
            'no_telepon' => 'nullable|numeric|digits_between:10,15',
        ], [
            'nip.required' => 'NIP wajib diisi.',
            'nip.numeric' => 'NIP harus berupa angka.',
            'nip.unique' => 'NIP sudah terdaftar.',
            'nip.digits' => 'NIP harus tepat 18 digit.',
            'nama.required' => 'Nama pegawai wajib diisi.',
            'nama.min' => 'Nama minimal 3 karakter.',
            'jabatan.required' => 'Jabatan wajib dipilih.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email salah.',
            'email.unique' => 'Email sudah digunakan pegawai lain.'
        ]);

        Pegawai::create($validated);

        return redirect()->route('pegawai.index')
            ->with('success', 'Data Pegawai berhasil ditambahkan!');
    }

    public function edit($id)
    {
        $pegawai = Pegawai::findOrFail($id);
        return view('pegawai.edit', compact('pegawai'));
    }

    public function update(Request $request, $id)
    {
        $pegawai = Pegawai::findOrFail($id);

        $validated = $request->validate([
            'nip' => 'required|numeric|digits:18|unique:pegawais,nip,' . $pegawai->id,
            'nama' => 'required|string|min:3|max:100',
            'jabatan' => 'required|string|max:50',
            'email' => 'required|email|unique:pegawais,email,' . $pegawai->id,
            'no_telepon' => 'nullable|numeric|digits_between:10,15',
        ]);

        $pegawai->update($validated);

        return redirect()->route('pegawai.index')
            ->with('success', 'Data Pegawai berhasil diperbarui!');
    }

    public function destroy($id)
    {
        $pegawai = Pegawai::findOrFail($id);
        $pegawai->delete();

        return redirect()->route('pegawai.index')
            ->with('success', 'Data Pegawai berhasil dihapus!');
    }
}
