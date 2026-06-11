<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class PresensiSeeder extends Seeder
{
    public function run(): void
    {
        $data = [];
        $now = Carbon::now();

        // Beberapa pegawai melakukan absensi pada tanggal-tanggal kemarin
        $dates = [
            $now->copy()->subDays(3)->format('Y-m-d'),
            $now->copy()->subDays(2)->format('Y-m-d'),
            $now->copy()->subDays(1)->format('Y-m-d'),
            $now->format('Y-m-d'),
        ];

        // Seeding riwayat kehadiran untuk pegawai dengan ID 1 s.d. 20
        // Untuk memberikan keanekaragaman data riwayat kehadiran
        $statuses = ['Hadir', 'Hadir', 'Hadir', 'Sakit', 'Izin', 'Hadir', 'Alpa'];
        $times = ['07:15:00', '07:30:00', '07:45:00', '08:05:00', '07:55:00'];

        // ID Pegawai 1 - 20
        for ($pegawaiId = 1; $pegawaiId <= 20; $pegawaiId++) {
            // Berikan 2 s.d. 3 hari absensi untuk masing-masing pegawai random
            $selectedDates = array_slice($dates, rand(0, 1));
            
            foreach ($selectedDates as $date) {
                $status = $statuses[array_rand($statuses)];
                $jamMasuk = $times[array_rand($times)];
                
                $buktiFile = null;
                $keterangan = 'Absensi mandiri harian rutin.';

                if ($status === 'Hadir') {
                    $buktiFile = null;
                } elseif ($status === 'Sakit') {
                    $buktiFile = null;
                    $keterangan = 'Izin sakit dengan melampirkan surat dokter.';
                } elseif ($status === 'Izin') {
                    $buktiFile = null;
                    $keterangan = 'Izin keperluan keluarga mendesak.';
                } else {
                    $keterangan = 'Tanpa keterangan (Alpa).';
                }

                $data[] = [
                    'pegawai_id' => $pegawaiId,
                    'tanggal' => $date,
                    'jam_masuk' => $jamMasuk,
                    'status' => $status,
                    'bukti_file' => $buktiFile,
                    'keterangan' => $keterangan,
                    'created_at' => $now,
                    'updated_at' => $now,
                ];
            }
        }

        DB::table('presensis')->insert($data);
    }
}
