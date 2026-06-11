/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import HeaderNavbar from './components/HeaderNavbar';
import LaravelSimulator from './components/LaravelSimulator';
import CodeViewer from './components/CodeViewer';
import { ActiveTab, User } from './types';
import { 
  ClipboardCheck, 
  HelpCircle, 
  BookOpen, 
  Info, 
  KeyRound, 
  FileTerminal,
  Database,
  RefreshCw
} from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('laravel_auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // Sync user state with session persistence
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('laravel_auth_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('laravel_auth_user');
    }
  }, [currentUser]);

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
    localStorage.removeItem('laravel_auth_user');
  };

  // Reset entire simulator database helper (seeder reset)
  const resetDatabase = () => {
    if (window.confirm('Apakah Anda ingin mereset basis data master & transaksi presensi ke kondisi seeder bawaan (Modul 5)?')) {
      localStorage.removeItem('laravel_pegawai');
      localStorage.removeItem('laravel_presensi');
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-800 antialiased selection:bg-blue-500 selection:text-white">
      {/* Dynamic Navigation Header */}
      <HeaderNavbar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentUser ? (
          <div className="space-y-6">
            
            {/* Context/Manual Quick bar - Senior developer hint cards */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-white px-5 py-3 rounded-2xl border border-gray-200 gap-3 shadow-xs">
              <div className="flex items-center space-x-2.5">
                <Info className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                <p className="text-xs text-gray-600 font-sans">
                  Aplikasi ini menyajikan <strong className="text-gray-900 font-semibold">Live Simulator</strong> yang mensimulasikan sistem routing, request, &amp; otorisasi middleware Laravel 13, sekaligus <strong className="text-gray-900 font-semibold">Source Browser</strong> berisi script PHP murni untuk kebutuhan tugas praktikum Anda.
                </p>
              </div>
              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={resetDatabase}
                  className="flex items-center space-x-1 px-2.5 py-1 text-[10px] uppercase font-bold text-gray-500 hover:text-red-600 hover:bg-red-50 border border-gray-200 rounded-lg transition"
                >
                  <RefreshCw className="h-3 w-3 mr-1" />
                  Reset Database Seeder
                </button>
              </div>
            </div>

            {/* TAB RENDERING CONTROLS */}
            {activeTab === 'code-browser' ? (
              <CodeViewer />
            ) : (
              <LaravelSimulator
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
            )}

            {/* Curriculum reference guide (Modulo guidelines overview) */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 border-b border-gray-100 pb-2">
                <BookOpen className="h-5 w-5 text-indigo-600" />
                <h3 className="text-sm font-bold text-gray-900">
                  Pemetaan Komponen Modul Praktek Akhir (Modul 2 - 9 &amp; UTS)
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-600 leading-relaxed font-sans">
                <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                  <p className="font-bold text-slate-800 flex items-center">
                    <FileTerminal className="h-4 w-4 text-slate-500 mr-2" />
                    MVC, Routing &amp; Controller (Modul 2-3)
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    Seluruh rute pada <code className="bg-slate-200 text-slate-700 px-1 py-0.5 rounded font-mono text-[10px]">routes/web.php</code> memanggil method di <code className="bg-slate-200 text-slate-700 px-1 py-0.5 rounded font-mono text-[10px]">PegawaiController</code> dan <code className="bg-slate-200 text-slate-700 px-1 py-0.5 rounded font-mono text-[10px]">PresensiController</code>, mengembalikan layout terstruktur yang mewarisi template utama <code className="bg-slate-200 text-slate-700 px-1 py-0.5 rounded font-mono text-[10px]">master.blade.php</code>.
                  </p>
                </div>

                <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                  <p className="font-bold text-slate-800 flex items-center">
                    <Database className="h-4 w-4 text-slate-500 mr-2" />
                    Migrations, Seeder &amp; CRUD (Modul 4-7)
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    Data master pegawai dan absensi diatur melalui migrasi otomatis dengan relasi referensial. Validasi form input dilakukan di sisi controller, dengan proteksi lengkap CSRF, serta alert feedback terintegrasi setelah operasi Create, Read, Update, Delete berhasil dijalankan.
                  </p>
                </div>

                <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                  <p className="font-bold text-slate-800 flex items-center">
                    <KeyRound className="h-4 w-4 text-slate-500 mr-2" />
                    Breeze Auth, Middleware &amp; Upload (Modul 8-9)
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    Sistem memisahkan jalur rute halaman publik, log masuk pegawai (Password 1234), dan dashboard administrator utama. Bukti self-attendance menuntut verifikasi visual via tangkapan pasfoto selfie langsung, yang disimpan aman di folder lokal storage.
                  </p>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* When logged out, the LaravelSimulator acts directly as the login gateway, respecting constraints */
          <LaravelSimulator
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}
      </div>

      {/* Footer layout */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-12 text-center text-xs text-gray-500 font-sans">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-semibold text-gray-700">Aplikasi Sistem Presensi Pegawai Mandiri (Laravel 13 &amp; Bootstrap 5)</p>
          <p className="mt-1 text-gray-400">Pristine Architecture • No UIN Salatiga Branding • No Kelompok 7 Branding</p>
          <p className="mt-2 text-[10px] text-gray-400">Created with DeepMind AI Studio • 2026</p>
        </div>
      </footer>
    </div>
  );
}
