@extends('layouts.master')

@section('title', 'Presensi Kehadiran Pegawai')

@section('content')
<div class="row mb-4 align-items-center">
    <div class="col-sm-6">
        <h2 class="fw-bold mb-1 text-dark"><i class="fa-solid fa-calendar-check text-primary me-2"></i>Log Kehadiran &amp; Absensi</h2>
        <p class="text-muted small">Catat atau kelola absensi harian dan lampiran file pendukung</p>
    </div>
    <div class="col-sm-6 text-sm-end mt-2 mt-sm-0">
        <button type="button" class="btn btn-primary rounded-3 px-4 py-2 small fw-bold" data-bs-toggle="modal" data-bs-target="#absenModal">
            <i class="fa-solid fa-camera me-1"></i> Isi Presensi Hari Ini
        </button>
    </div>
</div>

<!-- Modal Input Presensi -->
<div class="modal fade" id="absenModal" data-bs-backdrop="static" tabindex="-1" aria-labelledby="absenModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content rounded-4 shadow-lg border-0">
            <div class="modal-header bg-primary text-white py-3">
                <h5 class="modal-title fw-bold" id="absenModalLabel"><i class="fa-solid fa-camera me-2"></i>Ambil Foto Selfie &amp; Absen</h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" id="closeButton"></button>
            </div>
            <form action="{{ route('presensi.store') }}" method="POST" enctype="multipart/form-data" id="absenForm">
                @csrf
                <div class="modal-body p-4">
                    
                    <!-- Pilih Pegawai (Dynamic Load - Modul 9) -->
                    <div class="mb-3">
                        <label for="pegawai_id" class="form-label font-semibold small text-muted">Nama Pegawai / Rekan</label>
                        @if(auth()->user()->role === 'user')
                            <input type="hidden" name="pegawai_id" value="{{ auth()->user()->pegawai_id }}">
                            <div class="form-control bg-light rounded-3 font-bold text-dark text-xs py-2">
                                {{ auth()->user()->name }} (ID: {{ auth()->user()->pegawai_id }})
                            </div>
                        @else
                            <select name="pegawai_id" id="pegawai_id" class="form-select rounded-3 text-xs @error('pegawai_id') is-invalid @enderror">
                                <option value="">-- Pilih Pegawai --</option>
                                @foreach($pegawaiList as $p)
                                    <option value="{{ $p->id }}">{{ $p->nama }} - {{ $p->jabatan }} (NIP: {{ $p->nip }})</option>
                                @endforeach
                            </select>
                            @error('pegawai_id')
                                <div class="invalid-feedback">{{ $message }}</div>
                            @enderror
                        @endif
                    </div>

                    <!-- Status Radio buttons -->
                    <div class="mb-3">
                        <label class="form-label font-semibold small text-muted d-block">Status Kehadiran</label>
                        <div class="btn-group w-full gap-2" role="group">
                            <input type="radio" class="btn-check" name="status" id="status1" value="Hadir" checked autocomplete="off">
                            <label class="btn btn-outline-primary rounded-3 text-xs fw-bold py-2 @error('status') border-danger @enderror" for="status1">Hadir</label>

                            <input type="radio" class="btn-check" name="status" id="status2" value="Sakit" autocomplete="off">
                            <label class="btn btn-outline-warning rounded-3 text-xs fw-bold py-2" for="status2">Sakit</label>

                            <input type="radio" class="btn-check" name="status" id="status3" value="Izin" autocomplete="off">
                            <label class="btn btn-outline-info rounded-3 text-xs fw-bold py-2" for="status3">Izin</label>
                        </div>
                    </div>

                    <!-- Selfie Camera Module Area (Standard Canvas capture) -->
                    <div id="selfieSection" class="mb-3">
                        <label class="form-label font-semibold small text-muted d-block">Pasfoto Selfie Anda</label>
                        <div class="bg-dark rounded-3 overflow-hidden text-center position-relative mb-2" style="height: 240px; display: flex; align-items: center; justify-content: center;">
                            <video id="webcam" class="w-full h-full object-cover" autoplay playsinline style="transform: scaleX(-1);"></video>
                            <canvas id="photoCanvas" width="320" height="240" class="d-none w-full h-full object-cover" style="transform: scaleX(-1);"></canvas>
                            <img id="selfiePreview" src="" class="d-none w-full h-full object-cover" alt="Review Selfie">
                            
                            <!-- Control Buttons inside viewport overlay -->
                            <div class="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2">
                                <button type="button" class="btn btn-primary btn-sm rounded-pill px-3 shadow" id="btnCapture">
                                    <i class="fa-solid fa-camera me-1"></i> Capture Foto
                                </button>
                                <button type="button" class="btn btn-warning btn-sm rounded-pill px-3 shadow d-none" id="btnRetake">
                                    <i class="fa-solid fa-rotate-left me-1"></i> Ulangi
                                </button>
                            </div>
                        </div>
                        <input type="hidden" name="bukti_base64" id="bukti_base64">
                    </div>

                    <!-- Dokumen File Upload Option for Izin/Sakit -->
                    <div id="uploadSection" class="mb-3 d-none">
                        <label for="bukti_file" class="form-label font-semibold small text-muted">Unggah Bukti Surat (Gambar/PDF)</label>
                        <input type="file" name="bukti_file" id="bukti_file" class="form-control rounded-3 text-xs">
                        <p class="text-xs text-muted mt-1 mb-0">* Maksimal berkas berukuran 2MB (.jpeg, .png, .jpg)</p>
                    </div>

                    <!-- Keterangan -->
                    <div class="mb-2">
                        <label for="keterangan" class="form-label font-semibold small text-muted">Keterangan / Alasan</label>
                        <textarea name="keterangan" id="keterangan" rows="2" class="form-control rounded-3 text-xs" placeholder="Keterangan e.g. Hadir tepat waktu, atau alasan sakit/izin"></textarea>
                    </div>

                </div>
                <div class="modal-footer p-3 bg-light border-0 d-flex gap-2 justify-content-end">
                    <button type="button" class="btn btn-light rounded-3 text-xs" data-bs-dismiss="modal">Batal</button>
                    <button type="submit" class="btn btn-primary rounded-3 text-xs fw-bold px-4">Simpan Presensi</button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- History log Table list -->
<div class="card border-0 shadow-sm rounded-4 overflow-hidden">
    <div class="card-body p-0">
        <div class="table-responsive">
            <table class="table table-hover align-middle mb-0 text-xs">
                <thead class="table-light text-uppercase tracking-wider">
                    <tr>
                        <th class="py-3 px-4">Pegawai &amp; NIP</th>
                        <th class="py-3">Hari &amp; Tanggal</th>
                        <th class="py-3">Jam Masuk</th>
                        <th class="py-3 text-center">Status</th>
                        <th class="py-3 text-center">Bukti visual</th>
                        <th class="py-3">Keterangan</th>
                        @if(auth()->user()->role === 'admin')
                        <th class="py-3 text-center" style="width: 100px;">Aksi</th>
                        @endif
                    </tr>
                </thead>
                <tbody class="divide-y">
                    @forelse($presensi as $p)
                    <tr>
                        <td class="py-3 px-4">
                            <p class="mb-0 fw-bold text-dark">{{ $p->pegawai->nama ?? 'Unregistered' }}</p>
                            <p class="mb-0 text-muted font-mono text-[10px]">NIP. {{ $p->pegawai->nip ?? '-' }}</p>
                        </td>
                        <td class="font-semibold text-gray-700">{{ $p->tanggal }}</td>
                        <td class="font-mono text-dark fw-bold">{{ $p->jam_masuk }}</td>
                        <td class="text-center">
                            <span class="badge py-1.5 px-2.5 rounded-3 uppercase text-[10px] fw-bold 
                                @if($p->status === 'Hadir') bg-success text-white @elseif($p->status === 'Sakit') bg-warning text-dark @elseif($p->status === 'Izin') bg-info text-dark @else bg-danger text-white @endif">
                                {{ $p->status }}
                            </span>
                        </td>
                        <td class="text-center">
                            @if($p->bukti_file)
                                @if(str_contains($p->bukti_file, 'bukti_presensi'))
                                    <!-- Saved uploaded image -->
                                    <img src="{{ asset('storage/' . $p->bukti_file) }}" class="rounded shadow-sm" style="width: 44px; height: 44px; object-fit: cover;" alt="Bukti Kehadiran">
                                @else
                                    <!-- Base64 captured physical image -->
                                    <img src="{{ $p->bukti_file }}" class="rounded shadow-sm" style="width: 44px; height: 44px; object-fit: cover;" alt="Selfie capture">
                                @endif
                            @else
                                <span class="text-muted small">No visual</span>
                            @endif
                        </td>
                        <td class="text-slate-600">{{ $p->keterangan ?? '-' }}</td>
                        @if(auth()->user()->role === 'admin')
                        <td class="text-center">
                            <form action="{{ route('presensi.destroy', $p->id) }}" method="POST" onsubmit="return confirm('Hapus catatan presensi ini?')">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-outline-danger btn-sm rounded-3 p-1.5">
                                    <i class="fa-solid fa-trash-can"></i>
                                </button>
                            </form>
                        </td>
                        @endif
                    </tr>
                    @empty
                    <tr>
                        <td colspan="7" class="text-center text-muted p-5">
                            <i class="fa-solid fa-calendar-xmark fa-3x mb-3 text-secondary-emphasis"></i>
                            <p class="mb-0 small font-semibold text-gray-500">Belum ada riwayat presensi yang terdaftar.</p>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>
@endsection

@section('scripts')
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const video = document.getElementById('webcam');
        const canvas = document.getElementById('photoCanvas');
        const selfiePreview = document.getElementById('selfiePreview');
        const inputBase64 = document.getElementById('bukti_base64');
        const btnCapture = document.getElementById('btnCapture');
        const btnRetake = document.getElementById('btnRetake');
        const selfieSection = document.getElementById('selfieSection');
        const uploadSection = document.getElementById('uploadSection');
        const dismissBtn = document.getElementById('closeButton');
        let stream = null;

        // Toggle capture vs upload base on Kehadiran pilihan
        const radios = document.querySelectorAll('input[name="status"]');
        radios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'Hadir') {
                    selfieSection.classList.remove('d-none');
                    uploadSection.classList.add('d-none');
                    startCamera();
                } else {
                    selfieSection.classList.add('d-none');
                    uploadSection.classList.remove('d-none');
                    stopCamera();
                }
            });
        });

        // Activation camera
        function startCamera() {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } })
                .then(function(s) {
                    stream = s;
                    video.srcObject = s;
                })
                .catch(function(err) {
                    console.log("Kamera tidak diizinkan / tidak tersedia: " + err);
                    alert("Kamera tidak dapat diakses. Gunakan fallback.");
                });
            }
        }

        function stopCamera() {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                stream = null;
            }
        }

        // On Modal Open
        const modalEl = document.getElementById('absenModal');
        modalEl.addEventListener('shown.bs.modal', function () {
            const activeStatus = document.querySelector('input[name="status"]:checked').value;
            if (activeStatus === 'Hadir') {
                startCamera();
            }
        });

        modalEl.addEventListener('hidden.bs.modal', function () {
            stopCamera();
            resetSelfie();
        });

        // Capture photo
        btnCapture.addEventListener('click', function() {
            if (stream) {
                const ctx = canvas.getContext('2d');
                ctx.drawImage(video, 0, 0, 320, 240);
                
                // Get Base64
                const dataUrl = canvas.toDataURL('image/jpeg');
                inputBase64.value = dataUrl;

                // Toggle elements
                selfiePreview.src = dataUrl;
                selfiePreview.classList.remove('d-none');
                video.classList.add('d-none');
                btnCapture.classList.add('d-none');
                btnRetake.classList.remove('d-none');
                stopCamera();
            }
        });

        // Ulangi/Retake
        btnRetake.addEventListener('click', function() {
            resetSelfie();
            startCamera();
        });

        function resetSelfie() {
            inputBase64.value = '';
            selfiePreview.src = '';
            selfiePreview.classList.add('d-none');
            video.classList.remove('d-none');
            btnCapture.classList.remove('d-none');
            btnRetake.classList.add('d-none');
        }
    });
</script>
@endsection
