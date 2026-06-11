<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Modul 8: Menambahkan kolom role
            if (!Schema::hasColumn('users', 'role')) {
                $table->enum('role', ['admin', 'user'])->default('user')->after('email');
            }
            
            // Modul 9: Menambahkan kolom pegawai_id untuk relasi
            if (!Schema::hasColumn('users', 'pegawai_id')) {
                $table->foreignId('pegawai_id')->nullable()->after('role')->constrained('pegawais')->onDelete('set null');
            }
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['pegawai_id']);
            $table->dropColumn(['role', 'pegawai_id']);
        });
    }
};
