<?php

namespace App\Http\Controllers;

use App\Models\Presensi;
use App\Models\Pegawai;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PresensiController extends Controller
{
    // Modul 9 (Eager Loading & Relasi Database)
    public function index()
    {
        $user = auth()->user();
        
        if ($user->role === 'admin') {
            // Eager loading relasi 'pegawai'
            $presensi = Presensi::with('pegawai')->orderBy('tanggal', 'desc')->orderBy('jam_masuk', 'desc')->get();
            $pegawaiList = Pegawai::orderBy('nama', 'asc')->get();
        } else {
            // Hanya data milik pegawai yang login
            $presensi = Presensi::with('pegawai')
                ->where('pegawai_id', $user->pegawai_id)
                ->orderBy('tanggal', 'desc')
                ->get();
            $pegawaiList = Pegawai::where('id', $user->pegawai_id)->get();
        }

        return view('presensi.index', compact('presensi', 'pegawaiList'));
    }

    // Modul 9 (File Upload Handling & Camera Capture)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'pegawai_id' => 'required|exists:pegawais,id',
            'status' => 'required|in:Hadir,Sakit,Izin',
            'bukti_file' => 'nullable|image|mimes:jpeg,png,jpg|max:2048', // Maksimal 2MB
            'keterangan' => 'nullable|string|max:255',
        ], [
            'pegawai_id.required' => 'Pegawai wajib dipilih.',
            'status.required' => 'Status kehadiran wajib dipilih.',
            'bukti_file.image' => 'Berkas harus berupa gambar.',
            'bukti_file.mimes' => 'Format harus jpeg, png, atau jpg.',
            'bukti_file.max' => 'Ukuran gambar maksimal 2MB.'
        ]);

        $data = [
            'pegawai_id' => $validated['pegawai_id'],
            'tanggal' => date('Y-m-d'),
            'jam_masuk' => date('H:i:s'),
            'status' => $validated['status'],
            'keterangan' => $request->input('keterangan', 'Hadir tepat waktu'),
        ];

        // Validasi Duplikasi Absen Hari Ini
        $exists = Presensi::where('pegawai_id', $data['pegawai_id'])
            ->where('tanggal', $data['tanggal'])
            ->exists();

        if ($exists) {
            return redirect()->back()->withErrors(['pegawai_id' => 'Anda sudah mengisi absensi hari ini!']);
        }

        // Handle File Upload / Storage (Selfie Capture / Upload file)
        if ($request->hasFile('bukti_file')) {
            $path = $request->file('bukti_file')->store('bukti_presensi', 'public');
            $data['bukti_file'] = $path;
        } elseif ($request->input('bukti_base64')) {
            // Jika menggunakan capture kamera langsung (pop-up)
            $image_parts = explode(";base64,", $request->input('bukti_base64'));
            $image_type_aux = explode("image/", $image_parts[0]);
            $image_type = $image_type_aux[1];
            $image_base64 = base64_decode($image_parts[1]);
            
            $fileName = 'bukti_presensi/' . uniqid() . '.' . $image_type;
            Storage::disk('public')->put($fileName, $image_base64);
            $data['bukti_file'] = $fileName;
        } else if ($validated['status'] === 'Hadir') {
            return redirect()->back()->withErrors(['bukti_file' => 'Bukti foto selfie wajib diunggah/diambil jika hadir!']);
        }

        Presensi::create($data);

        return redirect()->route('presensi.index')
            ->with('success', 'Presensi berhasil dicatat hari ini!');
    }

    public function destroy($id)
    {
        $presensi = Presensi::findOrFail($id);
        
        if ($presensi->bukti_file) {
            Storage::disk('public')->delete($presensi->bukti_file);
        }

        $presensi->delete();

        return redirect()->back()->with('success', 'Catatan presensi berhasil dihapus!');
    }
}
