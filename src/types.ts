/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Pegawai {
  id: number;
  nip: string;
  nama: string;
  jabatan: string;
  email: string;
  no_telepon?: string;
  created_at: string;
}

export interface Presensi {
  id: number;
  pegawai_id: number;
  tanggal: string;
  jam_masuk: string;
  status: 'Hadir' | 'Sakit' | 'Izin' | 'Alpa';
  bukti_file?: string; // Base64 selfie or PDF placeholder
  keterangan?: string;
  created_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  pegawai_id?: number | null; // Null if admin
}

export type ActiveTab = 'dashboard' | 'pegawai' | 'presensi' | 'code-browser';
