<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Admin Utama
        User::create([
            'name' => 'Administrator',
            'email' => 'admin', // username login "admin"
            'role' => 'admin',
            'password' => Hash::make('admin123'), // password "admin123"
        ]);

        // 2. Akun Pegawai (Sesuai instruksi: Pegawai default dari seeder, password "1234")
        User::create([
            'name' => 'Budi Setiaji',
            'email' => 'budi', // Login menggunakan "budi"
            'role' => 'user',
            'pegawai_id' => 1,
            'password' => Hash::make('1234'), // Password "1234"
        ]);

        User::create([
            'name' => 'Siti Aminah',
            'email' => 'siti', // Login menggunakan "siti"
            'role' => 'user',
            'pegawai_id' => 2,
            'password' => Hash::make('1234'), // Password "1234"
        ]);

        User::create([
            'name' => 'Rian Hidayat',
            'email' => 'ian', // Login menggunakan "ian"
            'role' => 'user',
            'pegawai_id' => 3,
            'password' => Hash::make('1234'), // Password "1234"
        ]);

        User::create([
            'name' => 'Adelia Putri',
            'email' => 'adelia',
            'role' => 'user',
            'pegawai_id' => 4,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Bambang Pamungkas',
            'email' => 'bambang',
            'role' => 'user',
            'pegawai_id' => 5,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Citra Lestari',
            'email' => 'citra',
            'role' => 'user',
            'pegawai_id' => 6,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Deddy Cahyadi',
            'email' => 'deddy',
            'role' => 'user',
            'pegawai_id' => 7,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Eka Wijaya',
            'email' => 'eka',
            'role' => 'user',
            'pegawai_id' => 8,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Farhan Nugraha',
            'email' => 'farhan',
            'role' => 'user',
            'pegawai_id' => 9,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Gita Permata',
            'email' => 'gita',
            'role' => 'user',
            'pegawai_id' => 10,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Hendra Kusuma',
            'email' => 'hendra',
            'role' => 'user',
            'pegawai_id' => 11,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Indah Sari',
            'email' => 'indah',
            'role' => 'user',
            'pegawai_id' => 12,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Joko Susilo',
            'email' => 'joko',
            'role' => 'user',
            'pegawai_id' => 13,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Kartika Dewi',
            'email' => 'kartika',
            'role' => 'user',
            'pegawai_id' => 14,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Lukman Hakim',
            'email' => 'lukman',
            'role' => 'user',
            'pegawai_id' => 15,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Mega Utami',
            'email' => 'mega',
            'role' => 'user',
            'pegawai_id' => 16,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Naufal Abdi',
            'email' => 'naufal',
            'role' => 'user',
            'pegawai_id' => 17,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Olivia Rendi',
            'email' => 'olivia',
            'role' => 'user',
            'pegawai_id' => 18,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Putra Pratama',
            'email' => 'putra',
            'role' => 'user',
            'pegawai_id' => 19,
            'password' => Hash::make('1234'),
        ]);

        User::create([
            'name' => 'Qori Amelia',
            'email' => 'qori',
            'role' => 'user',
            'pegawai_id' => 20,
            'password' => Hash::make('1234'),
        ]);
    }
}
