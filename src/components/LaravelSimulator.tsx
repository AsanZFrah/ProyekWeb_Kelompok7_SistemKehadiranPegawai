/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Pegawai, Presensi, User } from '../types';
import { 
  Users, 
  Calendar, 
  Clock, 
  Camera, 
  Trash2, 
  Edit, 
  Plus, 
  FileCheck, 
  X, 
  CheckCircle, 
  AlertTriangle,
  UserCheck,
  Building,
  Upload,
  UserMinus,
  Briefcase,
  ClipboardCheck
} from 'lucide-react';

// Seeder Initial Data
const INITIAL_PEGAWAI: Pegawai[] = [
  {
    id: 1,
    nip: '198804122015031002',
    nama: 'Budi Setiaji',
    jabatan: 'Manajer IT',
    email: 'budi.setiaji@perusahaan.com',
    no_telepon: '081234567801',
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    nip: '199205162018042001',
    nama: 'Siti Aminah',
    jabatan: 'HRD Officer',
    email: 'siti.aminah@perusahaan.com',
    no_telepon: '081234567802',
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    nip: '199507202020121004',
    nama: 'Rian Hidayat',
    jabatan: 'Software Engineer',
    email: 'rian.hidayat@perusahaan.com',
    no_telepon: '081234567803',
    created_at: new Date().toISOString()
  },
  {
    id: 4,
    nip: '199809052023012003',
    nama: 'Adelia Putri',
    jabatan: 'Staff Administrasi',
    email: 'adelia.putri@perusahaan.com',
    no_telepon: '081234567804',
    created_at: new Date().toISOString()
  }
];

const INITIAL_PRESENSI: Presensi[] = [
  {
    id: 1,
    pegawai_id: 1,
    tanggal: new Date().toISOString().split('T')[0],
    jam_masuk: '07:45:12',
    status: 'Hadir',
    keterangan: 'Tepat waktu, standby rapat',
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    pegawai_id: 2,
    tanggal: new Date().toISOString().split('T')[0],
    jam_masuk: '07:58:30',
    status: 'Hadir',
    keterangan: 'Melakukan absen pagi',
    created_at: new Date().toISOString()
  }
];

interface LaravelSimulatorProps {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

export default function LaravelSimulator({
  currentUser,
  setCurrentUser,
  activeTab,
  setActiveTab
}: LaravelSimulatorProps) {
  // Database States from LocalStorage / Seeders
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>(() => {
    const saved = localStorage.getItem('laravel_pegawai');
    return saved ? JSON.parse(saved) : INITIAL_PEGAWAI;
  });

  const [presensiList, setPresensiList] = useState<Presensi[]>(() => {
    const saved = localStorage.getItem('laravel_presensi');
    return saved ? JSON.parse(saved) : INITIAL_PRESENSI;
  });

  // Keep Sync with Storage
  useEffect(() => {
    localStorage.setItem('laravel_pegawai', JSON.stringify(pegawaiList));
  }, [pegawaiList]);

  useEffect(() => {
    localStorage.setItem('laravel_presensi', JSON.stringify(presensiList));
  }, [presensiList]);

  // Clock state
  const [timeStr, setTimeStr] = useState('');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Flash Messages (Laravel Session Alert simulation)
  const [flashSuccess, setFlashSuccess] = useState<string | null>(null);
  const [flashErrors, setFlashErrors] = useState<string[]>([]);

  const triggerSuccess = (msg: string) => {
    setFlashSuccess(msg);
    setTimeout(() => setFlashSuccess(null), 5000);
  };

  // Login form inputs
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // CRUD Forms
  const [showPegawaiForm, setShowPegawaiForm] = useState(false);
  const [editingPegawai, setEditingPegawai] = useState<Pegawai | null>(null);
  
  // Pegawai Inputs with Validations (Old Inputs simulation)
  const [nipVal, setNipVal] = useState('');
  const [namaVal, setNamaVal] = useState('');
  const [jabatanVal, setJabatanVal] = useState('Software Engineer');
  const [emailVal, setEmailVal] = useState('');
  const [telpVal, setTelpVal] = useState('');
  
  // Validation errors map (Mimics Laravel's $errors)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Presensi Submission Pop-up State
  const [showPresensiModal, setShowPresensiModal] = useState(false);
  const [presensiPegawaiId, setPresensiPegawaiId] = useState<number>(0);
  const [presensiStatus, setPresensiStatus] = useState<'Hadir' | 'Sakit' | 'Izin'>('Hadir');
  const [presensiKet, setPresensiKet] = useState('');
  const [presensiFile, setPresensiFile] = useState<string>(''); // Base64 selfie
  const [isCapturing, setIsCapturing] = useState(false);

  // Video Ref for Camera Capture
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize camera for selfie capture
  const startCamera = async () => {
    setIsCapturing(true);
    setPresensiFile('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error("Camera permission denied, fallback used", err);
      // Give simulated alert or allow fallback placeholder
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCapturing(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, 320, 240);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setPresensiFile(dataUrl);
        stopCamera();
      }
    }
  };

  // Fallback default avatar generator if camera blocked/unused
  const useDemoSelfie = () => {
    // Elegant SVG base64 showing checked in badge
    setPresensiFile(`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop`);
    setIsCapturing(false);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setFlashErrors([]);

    // 1. Admin login: username 'admin', password 'admin123'
    if (loginEmail === 'admin' && loginPassword === 'admin123') {
      const adminUser: User = {
        id: 999,
        name: 'Administrator Utama',
        email: 'admin',
        role: 'admin',
        pegawai_id: null
      };
      setCurrentUser(adminUser);
      triggerSuccess('Login Berhasil! Selamat datang Administrator.');
      setActiveTab('dashboard');
      return;
    }

    // 2. Regular User: default usernames (e.g., budi, siti, rian) with password '1234'
    const foundPegawai = pegawaiList.find(
      (p) => p.email.split('@')[0] === loginEmail.toLowerCase() || p.nama.toLowerCase().includes(loginEmail.toLowerCase())
    );

    if (foundPegawai && loginPassword === '1234') {
      const pegUser: User = {
        id: foundPegawai.id,
        name: foundPegawai.nama,
        email: foundPegawai.email,
        role: 'user',
        pegawai_id: foundPegawai.id
      };
      setCurrentUser(pegUser);
      triggerSuccess(`Login Berhasil! Selamat datang ${foundPegawai.nama}.`);
      setActiveTab('dashboard');
      return;
    }

    // Login Failures
    setFlashErrors(['Kombinasi Email/Username dan Password tidak cocok dengan database Seeder kami.']);
  };

  // Pegawai CRUD: Store or Update
  const handlePegawaiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors({});
    const errors: Record<string, string> = {};

    // Modul 6 Form validation replica
    if (!nipVal.trim()) {
      errors.nip = 'NIP wajib diisi.';
    } else if (!/^\d+$/.test(nipVal)) {
      errors.nip = 'NIP harus berupa angka murni.';
    } else if (nipVal.length !== 18) {
      errors.nip = 'NIP harus tepat 18 angka.';
    } else if (!editingPegawai && pegawaiList.some((p) => p.nip === nipVal)) {
      errors.nip = 'NIP ini sudah terdaftar di sistem.';
    }

    if (!namaVal.trim()) {
      errors.nama = 'Nama pegawai wajib diisi.';
    } else if (namaVal.length < 3) {
      errors.nama = 'Nama minimal terdiri dari 3 karakter.';
    }

    if (!emailVal.trim()) {
      errors.email = 'Alamat email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      errors.email = 'Format email tidak valid.';
    } else if (!editingPegawai && pegawaiList.some((p) => p.email.toLowerCase() === emailVal.toLowerCase())) {
      errors.email = 'Alamat email sudah digunakan pegawai lain.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    if (editingPegawai) {
      // Update
      setPegawaiList(
        pegawaiList.map((p) =>
          p.id === editingPegawai.id
            ? { ...p, nip: nipVal, nama: namaVal, jabatan: jabatanVal, email: emailVal, no_telepon: telpVal }
            : p
        )
      );
      triggerSuccess('Data Pegawai berhasil disimpan/diperbarui dengan aman!');
    } else {
      // Create (Assign unique ID)
      const newPeg: Pegawai = {
        id: Date.now(),
        nip: nipVal,
        nama: namaVal,
        jabatan: jabatanVal,
        email: emailVal,
        no_telepon: telpVal,
        created_at: new Date().toISOString()
      };
      setPegawaiList([...pegawaiList, newPeg]);
      triggerSuccess('Data Pegawai baru berhasil terdaftar di basis data master!');
    }

    // Reset Form
    setShowPegawaiForm(false);
    setEditingPegawai(null);
    setNipVal('');
    setNamaVal('');
    setEmailVal('');
    setTelpVal('');
  };

  const handleEditPegawaiClick = (p: Pegawai) => {
    setEditingPegawai(p);
    setNipVal(p.nip);
    setNamaVal(p.nama);
    setJabatanVal(p.jabatan);
    setEmailVal(p.email);
    setTelpVal(p.no_telepon || '');
    setShowPegawaiForm(true);
  };

  const handleDeletePegawai = (id: number) => {
    if (window.confirm('Yakin ingin menghapus pegawai ini secara permanen dari basis data? (Relasi data presensi akan ikut terhapus otomatis)')) {
      setPegawaiList(pegawaiList.filter((p) => p.id !== id));
      setPresensiList(presensiList.filter((pr) => pr.pegawai_id !== id));
      triggerSuccess('Data Pegawai & riwayat kehadirannya berhasil dihapus dalam mode CASCADE!');
    }
  };

  // Absensi Submission
  const handlePresensiSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!presensiPegawaiId) {
      alert('Pilih Pegawai terlebih dahulu!');
      return;
    }

    // Check custom checks (duplicate checkins)
    const todayStr = new Date().toISOString().split('T')[0];
    const alreadyCheckedIn = presensiList.some(
      (pr) => pr.pegawai_id === Number(presensiPegawaiId) && pr.tanggal === todayStr
    );

    if (alreadyCheckedIn) {
      alert('Pegawai yang bersangkutan sudah mengisi absensi hari ini!');
      return;
    }

    if (presensiStatus === 'Hadir' && !presensiFile) {
      alert('Bukti foto selfie wajib diambil atau divalidasi apabila berstatus Hadir!');
      return;
    }

    const newPresensi: Presensi = {
      id: Date.now(),
      pegawai_id: Number(presensiPegawaiId),
      tanggal: todayStr,
      jam_masuk: new Date().toLocaleTimeString('id-ID', { hour12: false }),
      status: presensiStatus,
      bukti_file: presensiFile || undefined,
      keterangan: presensiKet || (presensiStatus === 'Hadir' ? 'Hadir tepat waktu' : 'Keterangan izin/sakit terlampir'),
      created_at: new Date().toISOString()
    };

    setPresensiList([newPresensi, ...presensiList]);
    triggerSuccess('Pencatatan Presensi berhasil! Terima kasih telah absensi pada waktunya.');
    
    // Close & Reset
    setShowPresensiModal(false);
    setPresensiKet('');
    setPresensiFile('');
    stopCamera();
  };

  const handleDeletePresensi = (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan kehadiran ini?')) {
      setPresensiList(presensiList.filter((pr) => pr.id !== id));
      triggerSuccess('Catatan kehadiran berhasil dihapus!');
    }
  };

  // Open absensi pop up with proper logged user setup (Modul 9 dynamic dropdown selection)
  const openAbsensiModal = () => {
    if (currentUser?.role === 'user' && currentUser.pegawai_id) {
      setPresensiPegawaiId(currentUser.pegawai_id);
    } else {
      setPresensiPegawaiId(pegawaiList[0]?.id || 0);
    }
    setPresensiStatus('Hadir');
    setPresensiKet('');
    setPresensiFile('');
    setShowPresensiModal(true);
  };

  // Compute stats
  const totalPegawaiCount = pegawaiList.length;
  const todayStr = new Date().toISOString().split('T')[0];
  const totalPresensiToday = presensiList.filter((p) => p.tanggal === todayStr).length;
  const totalHadirToday = presensiList.filter((p) => p.tanggal === todayStr && p.status === 'Hadir').length;
  const totalIzinToday = presensiList.filter((p) => p.tanggal === todayStr && (p.status === 'Izin' || p.status === 'Sakit')).length;

  if (!currentUser) {
    // RENDER LOGIN SCREEN (Laravel Breeze replica styled with Bootstrap-like layout)
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="text-center">
            <div className="inline-flex justify-center items-center h-14 w-14 rounded-full bg-blue-100 text-blue-600 mb-4">
              <ClipboardCheck className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">PresensiKU</h2>
            <p className="mt-2 text-sm text-gray-500">
              Sistem Informasi Catatan Kehadiran Pegawai Mandiri
            </p>
          </div>

          {/* Flash error simulation */}
          {flashErrors.length > 0 && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Login Gagal</h3>
                  <div className="mt-1 text-xs text-red-700">
                    {flashErrors.map((err, i) => (
                      <p key={i}>{err}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Username / Email</label>
                <input
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Masukkan Username / Email"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Kata Sandi (Password)</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Masukkan Password"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-sm transition"
              >
                Masuk Sistem (Login)
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Dynamic Flash message banner */}
      {flashSuccess && (
        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-xl shadow-sm flex items-start space-x-3 transition">
          <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-emerald-900">Aksi Berhasil</p>
            <p className="text-xs text-emerald-700">{flashSuccess}</p>
          </div>
          <button onClick={() => setFlashSuccess(null)} className="text-emerald-400 hover:text-emerald-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Welcome visual header with countdown */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 opacity-10">
              <ClipboardCheck className="h-48 w-48" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl md:text-2xl font-bold font-sans tracking-tight">
                  Selamat Datang kembali, {currentUser.name}!
                </h1>
                <p className="text-blue-100 text-xs md:text-sm mt-1 max-w-xl">
                  Portal Sistem Informasi Presensi Pegawai Mandiri. Hak Akses Anda sebagai:{' '}
                  <span className="font-bold underline text-white uppercase">{currentUser.role}</span>
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center space-x-3 self-start md:self-auto">
                <Clock className="h-5 w-5 text-yellow-300" />
                <div className="text-right font-mono">
                  <div className="font-bold text-sm tracking-wide">{timeStr}</div>
                  <div className="text-[10px] uppercase text-blue-100 font-semibold">Waktu Lokal</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats KPI Dashboard (Eager Loading simulation stats) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Total Anggota Pegawai</p>
                <p className="text-2xl font-bold text-gray-900 font-sans mt-0.5">{totalPegawaiCount}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <UserCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Presensi Hari Ini</p>
                <p className="text-2xl font-bold text-gray-900 font-sans mt-0.5">{totalPresensiToday}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <FileCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Sakit &amp; Izin Hari Ini</p>
                <p className="text-2xl font-bold text-gray-900 font-sans mt-0.5">{totalIzinToday}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Building className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium font-sans">Persentase Keaktifan</p>
                <p className="text-2xl font-bold text-gray-900 font-sans mt-0.5">
                  {totalPegawaiCount > 0 ? Math.round((totalHadirToday / totalPegawaiCount) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Action Column */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-800 flex items-center">
                  <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                  Menu Presensi Harian
                </h3>
                <p className="text-xs text-gray-500 mt-1 max-w-sm">
                  Silakan isi presensi harian untuk mencatat kehadiran Anda ke dalam basis data. Pengisian memerlukan bukti selfie atau unggahan dokumen.
                </p>
              </div>

              <div className="mt-6">
                <button
                  onClick={openAbsensiModal}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium text-sm py-3 px-4 rounded-xl shadow-sm transition"
                >
                  <Camera className="h-4.5 w-4.5" />
                  <span>Ambil Foto &amp; Absen Sekarang</span>
                </button>
              </div>
            </div>

            {/* Quick user identity container */}
            <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
              <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center">
                <Briefcase className="h-5 w-5 text-blue-600 mr-1.5" />
                Informasi Pengguna Aktif {currentUser.role === 'admin' ? '(Admin)' : '(Pegawai)'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-150">
                  <span className="text-gray-400 font-medium block">Nama Lengkap</span>
                  <span className="text-gray-800 font-bold block mt-0.5">{currentUser.name}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-150">
                  <span className="text-gray-400 font-medium block">Kontak / Identitas Elektronik</span>
                  <span className="text-gray-800 font-bold block mt-0.5">{currentUser.email}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-150">
                  <span className="text-gray-400 font-medium block">Sesi Otoritas</span>
                  <span className="text-blue-600 font-bold block mt-0.5 uppercase">{currentUser.role}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-150">
                  <span className="text-gray-400 font-medium block">Otorisasi Router</span>
                  <span className="text-emerald-600 font-bold block mt-0.5 text-[10px] uppercase font-mono">
                    {currentUser.role === 'admin' ? 'Bypass middleware' : 'Isi Absensi Only'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Recent Absences log list - shows to everyone */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-800 flex items-center">
                <Clock className="h-4 w-4 text-blue-600 mr-2" />
                Log Riwayat Presensi Masuk
              </h3>
              <span className="text-[10px] bg-slate-200 font-mono font-bold text-slate-700 px-2 py-0.5 rounded">
                One-to-Many Dynamic Load
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-slate-100 text-slate-600 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">Nama Pegawai &amp; NIP</th>
                    <th className="p-3">Tanggal Absen</th>
                    <th className="p-3">Waktu Masuk</th>
                    <th className="p-3 text-center">Status</th>
                    <th className="p-3">Keterangan / Bukti</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {presensiList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-gray-400">
                        Belum ada riwayat presensi yang terdaftar hari ini.
                      </td>
                    </tr>
                  ) : (
                    presensiList.map((pr) => {
                      const peg = pegawaiList.find((p) => p.id === pr.pegawai_id);
                      return (
                        <tr key={pr.id} className="hover:bg-slate-50 transition">
                          <td className="p-3">
                            <p className="font-bold text-gray-900">{peg?.nama || 'Unregistered Pegawai'}</p>
                            <p className="text-[10px] font-mono text-gray-400">NIP: {peg?.nip || '12345'}</p>
                          </td>
                          <td className="p-3 text-gray-600">{pr.tanggal}</td>
                          <td className="p-3 font-mono text-gray-900 font-semibold">{pr.jam_masuk}</td>
                          <td className="p-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                pr.status === 'Hadir'
                                  ? 'bg-emerald-100 text-emerald-850 border border-emerald-300'
                                  : pr.status === 'Sakit'
                                  ? 'bg-amber-100 text-amber-950 border border-amber-300'
                                  : pr.status === 'Izin'
                                  ? 'bg-sky-100 text-sky-950 border border-sky-300'
                                  : 'bg-rose-100 text-rose-950 border border-rose-300'
                              }`}
                            >
                              {pr.status}
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center space-x-2">
                              {pr.bukti_file && (
                                <img
                                  src={pr.bukti_file}
                                  alt="Bukti selfie"
                                  className="h-8 w-8 rounded-md border border-gray-300 object-cover bg-gray-100 shadow-xs"
                                  onError={(e) => {
                                    // Fallback placeholder safely
                                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120';
                                  }}
                                />
                              )}
                              <div>
                                <p className="text-gray-900 font-semibold text-xs leading-none">{pr.keterangan}</p>
                                <p className="text-[9px] text-gray-400 font-mono">ID: {pr.id}</p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PEGAWAI CRUD TAB (Only accessible by admin) */}
      {activeTab === 'pegawai' && currentUser.role === 'admin' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-2" />
                Daftar Pegawai Perusahaan (Master Table)
              </h2>
              <p className="text-xs text-gray-500">
                Kelola data pegawai. Satu Pegawai memiliki banyak Presensi (One-to-Many).
              </p>
            </div>
            {!showPegawaiForm && (
              <button
                onClick={() => {
                  setEditingPegawai(null);
                  setNipVal('');
                  setNamaVal('');
                  setEmailVal('');
                  setTelpVal('');
                  setValidationErrors({});
                  setShowPegawaiForm(true);
                }}
                className="flex items-center justify-center space-x-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm transition"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Pegawai Baru</span>
              </button>
            )}
          </div>

          {/* Form Create/Edit Drawer */}
          {showPegawaiForm && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
                <h3 className="text-sm font-bold text-slate-800">
                  {editingPegawai ? 'Edit Data Pegawai' : 'Input Data Pegawai Baru'}
                </h3>
                <button onClick={() => setShowPegawaiForm(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handlePegawaiSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-gray-600">Nomor Induk Pegawai (NIP)</label>
                  <input
                    type="text"
                    value={nipVal}
                    onChange={(e) => setNipVal(e.target.value)}
                    placeholder="Contoh: 198804122015031002 (18 Digit)"
                    className="mt-1 block w-full px-3 py-2 border border-blue-100 rounded-lg text-xs bg-white shadow-xs focus:ring-1 focus:ring-blue-500"
                  />
                  {validationErrors.nip && (
                    <span className="text-red-500 text-[10px] mt-1 block">{validationErrors.nip}</span>
                  )}
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-gray-600">Nama Lengkap</label>
                  <input
                    type="text"
                    value={namaVal}
                    onChange={(e) => setNamaVal(e.target.value)}
                    placeholder="Nama Lengkap Pegawai"
                    className="mt-1 block w-full px-3 py-2 border border-blue-100 rounded-lg text-xs bg-white shadow-xs focus:ring-1 focus:ring-blue-500"
                  />
                  {validationErrors.nama && (
                    <span className="text-red-500 text-[10px] mt-1 block">{validationErrors.nama}</span>
                  )}
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-gray-600">Jabatan Dinas</label>
                  <select
                    value={jabatanVal}
                    onChange={(e) => setJabatanVal(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-blue-100 rounded-lg text-xs bg-white shadow-xs"
                  >
                    <option value="Manajer IT">Manajer IT</option>
                    <option value="HRD Officer">HRD Officer</option>
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="Staff Administrasi">Staff Administrasi</option>
                    <option value="Quality Assurance">Quality Assurance</option>
                  </select>
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-gray-600">Alamat Email Resmi</label>
                  <input
                    type="text"
                    value={emailVal}
                    onChange={(e) => setEmailVal(e.target.value)}
                    placeholder="contoh: pegawai@perusahaan.com"
                    className="mt-1 block w-full px-3 py-2 border border-blue-100 rounded-lg text-xs bg-white shadow-xs focus:ring-1 focus:ring-blue-500"
                  />
                  {validationErrors.email && (
                    <span className="text-red-500 text-[10px] mt-1 block">{validationErrors.email}</span>
                  )}
                </div>

                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-gray-600">Nomor Telepon (Optional)</label>
                  <input
                    type="text"
                    value={telpVal}
                    onChange={(e) => setTelpVal(e.target.value)}
                    placeholder="Contoh: 08123456789"
                    className="mt-1 block w-full px-3 py-2 border border-blue-100 rounded-lg text-xs bg-white shadow-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="col-span-1 sm:col-span-2 flex items-center justify-end space-x-2 mt-2">
                  <button
                    type="button"
                    onClick={() => setShowPegawaiForm(false)}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-semibold rounded-lg"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm"
                  >
                    {editingPegawai ? 'Perbarui Data (Update)' : 'Simpan Pegawai'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Master Employee Table list */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-slate-100 text-slate-600 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">NIP</th>
                    <th className="p-3">Nama Pegawai</th>
                    <th className="p-3">Jabatan</th>
                    <th className="p-3">Email resmi</th>
                    <th className="p-3 text-center">Aksi (Admin Only)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {pegawaiList.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-mono font-bold text-gray-900">{p.nip}</td>
                      <td className="p-3 font-semibold text-gray-950">{p.nama}</td>
                      <td className="p-3">{p.jabatan}</td>
                      <td className="p-3 text-gray-500">{p.email}</td>
                      <td className="p-3 text-center">
                        <div className="inline-flex space-x-1">
                          <button
                            onClick={() => handleEditPegawaiClick(p)}
                            className="bg-slate-50 border border-slate-200 p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition"
                            title="Edit"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeletePegawai(p.id)}
                            className="bg-red-50 border border-red-200 p-1.5 rounded-lg text-red-600 hover:bg-red-100 transition"
                            title="Hapus"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PRESENSI LOG TAB (View Logs & Allows Absensi) */}
      {activeTab === 'presensi' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                Catatan Absensi Presensi Pegawai
              </h2>
              <p className="text-xs text-gray-500">
                Pencatatan checkin, bukti foto selfie langsung, dan laporan kehadiran pegawai.
              </p>
            </div>
            <button
              onClick={openAbsensiModal}
              className="flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm transition"
            >
              <Camera className="h-4 w-4" />
              <span>Isi Presensi (Pop-Up)</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="text-xs font-bold text-gray-800">Riwayat Check-In Presensi Pegawai</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-slate-100 text-slate-600 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">Nama Pegawai &amp; NIP</th>
                    <th className="p-3">Hari &amp; Tanggal</th>
                    <th className="p-3">Jam Absen</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Bukti Selfie / Dokumen</th>
                    <th className="p-3">Catatan / Keterangan</th>
                    {currentUser.role === 'admin' && <th className="p-3 text-center">Aksi (Admin)</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {presensiList.map((pr) => {
                    const peg = pegawaiList.find((p) => p.id === pr.pegawai_id);
                    return (
                      <tr key={pr.id} className="hover:bg-slate-50 transition">
                        <td className="p-3">
                          <p className="font-bold text-gray-900">{peg?.nama || 'Unregistered Pegawai'}</p>
                          <p className="text-[10px] font-mono text-gray-400">NIP: {peg?.nip || '1234'}</p>
                        </td>
                        <td className="p-3 text-gray-600 font-medium">{pr.tanggal}</td>
                        <td className="p-3 font-mono font-bold text-gray-900">{pr.jam_masuk}</td>
                        <td className="p-3">
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                              pr.status === 'Hadir'
                                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                : pr.status === 'Sakit'
                                ? 'bg-amber-100 text-amber-950 border border-amber-300'
                                : pr.status === 'Izin'
                                ? 'bg-sky-100 text-sky-950 border border-sky-300'
                                : 'bg-rose-100 text-rose-950 border border-rose-300'
                            }`}
                          >
                            {pr.status}
                          </span>
                        </td>
                        <td className="p-3">
                          {pr.bukti_file ? (
                            <img
                              src={pr.bukti_file}
                              alt="Bukti Selfie"
                              className="h-10 w-10 rounded-md object-cover border border-gray-300 shadow-xs cursor-zoom-in"
                              onClick={() => {
                                alert(`Membuka berkas Bukti Kehadiran:\n${pr.keterangan}`);
                              }}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120';
                              }}
                            />
                          ) : (
                            <span className="text-gray-400 font-medium text-[10px]">No attachment</span>
                          )}
                        </td>
                        <td className="p-3 text-gray-600 font-medium">{pr.keterangan || '-'}</td>
                        {currentUser.role === 'admin' && (
                          <td className="p-3 text-center">
                            <button
                              onClick={() => handleDeletePresensi(pr.id)}
                              className="bg-red-50 text-red-600 hover:bg-red-100 p-1.5 rounded-lg border border-red-200 transition"
                              title="Hapus presensi (Admin)"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL / POP-UP FOR ISI PRESENSI HARI INI */}
      {showPresensiModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 max-w-md w-full overflow-hidden transform transition-all">
            {/* Pop up Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm tracking-tight flex items-center">
                <Camera className="h-4.5 w-4.5 mr-2" />
                Pop-up Berkas &amp; Selfie Presensi Pegawai
              </h3>
              <button
                onClick={() => {
                  setShowPresensiModal(false);
                  stopCamera();
                }}
                className="text-white/80 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handlePresensiSubmit} className="p-5 space-y-4">
              {/* Dropdown Relasi Pegawai (Dynamic List from State - Modul 9) */}
              <div>
                <label className="block text-xs font-semibold text-gray-600">Nama Pegawai (Dynamic Dropdown)</label>
                {currentUser.role === 'user' && currentUser.pegawai_id ? (
                  // Pegawai Biasa: Terkunci di user bersangkutan
                  <div className="mt-1.5 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800">
                    {currentUser.name} (ID: {currentUser.pegawai_id})
                  </div>
                ) : (
                  // Admin: Bisa mendaftarkan presensi untuk semua pegawai
                  <select
                    value={presensiPegawaiId}
                    onChange={(e) => setPresensiPegawaiId(Number(e.target.value))}
                    className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value={0}>-- Pilih Pegawai --</option>
                    {pegawaiList.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nama} - {p.jabatan} (NIP: {p.nip})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Status input */}
              <div>
                <label className="block text-xs font-semibold text-gray-600">Status Kehadiran</label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {(['Hadir', 'Sakit', 'Izin'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setPresensiStatus(status)}
                      className={`py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center ${
                        presensiStatus === status
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic upload or selfie capture camera module (Modul 9 requirement) */}
              {presensiStatus === 'Hadir' && (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-600 flex items-center">
                    <Camera className="h-4 w-4 mr-1 text-blue-600" />
                    Ambil Foto selfie (Bukti Fisik Kehadiran)
                  </label>

                  {/* Simulated screen capture with standard browser canvas */}
                  <div className="bg-slate-900 border border-slate-700 rounded-lg aspect-video flex flex-col items-center justify-center overflow-hidden relative">
                    {isCapturing ? (
                      <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        playsInline
                        muted
                      />
                    ) : presensiFile ? (
                      <img
                        src={presensiFile}
                        alt="Photo captured"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-3">
                        <Camera className="h-8 w-8 text-slate-500 mx-auto mb-1.5" />
                        <p className="text-[10px] text-slate-400">Tekan tombol kamera untuk memulai live selfie</p>
                      </div>
                    )}

                    {/* Camera Capture Controls overlays */}
                    <div className="absolute bottom-2 left-2 right-2 flex justify-center space-x-1.5 z-10">
                      {isCapturing ? (
                        <button
                          type="button"
                          onClick={capturePhoto}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] uppercase font-bold py-1 px-3 rounded-full transition shadow-md"
                        >
                          Tangkap Selfie
                        </button>
                      ) : (
                        <div className="flex space-x-1">
                          <button
                            type="button"
                            onClick={startCamera}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] uppercase font-bold py-1 px-3 rounded-full transition shadow-md"
                          >
                            Mulai Kamera
                          </button>
                          <button
                            type="button"
                            onClick={useDemoSelfie}
                            className="bg-slate-700 hover:bg-slate-600 text-white text-[10px] uppercase font-bold py-1 px-3 rounded-full transition"
                          >
                            Simulasi Selfie
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <canvas ref={canvasRef} width={320} height={240} className="hidden" />
                </div>
              )}

              {/* upload if other than Hadir */}
              {presensiStatus !== 'Hadir' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-600">Unggah Surat Keterangan / Izin (PDF/Gambar)</label>
                  <div className="mt-1.5 p-3 bg-slate-50 border border-slate-200 border-dashed rounded-lg text-center cursor-pointer hover:bg-slate-100 transition flex flex-col items-center justify-center">
                    <Upload className="h-6 w-6 text-slate-400 mb-1" />
                    <span className="text-[10px] font-bold text-slate-700">Pilih Berkas atau Tarik PDF</span>
                    <span className="text-[9px] text-slate-400">Format PDF/JPG, Maksimal 2MB (Modul 9)</span>
                  </div>
                </div>
              )}

              {/* Keterangan */}
              <div>
                <label className="block text-xs font-semibold text-gray-600">Catatan Aktivitas / Keterangan tambahan</label>
                <input
                  type="text"
                  value={presensiKet}
                  onChange={(e) => setPresensiKet(e.target.value)}
                  placeholder="e.g. Hadir WFH / Sakit demam berobat ke klinik"
                  className="mt-1 block w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              {/* submit */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-end space-x-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowPresensiModal(false);
                    stopCamera();
                  }}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm"
                >
                  Simpan Catatan (Store)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
