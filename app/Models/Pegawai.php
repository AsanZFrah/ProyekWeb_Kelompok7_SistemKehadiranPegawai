<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pegawai extends Model
{
    use HasFactory;

    protected $fillable = [
        'nip',
        'nama',
        'jabatan',
        'email',
        'no_telepon'
    ];

    // Relasi One-to-Many: Satu Pegawai memiliki banyak Presensi
    public function presensis()
    {
        return $this->hasMany(Presensi::class);
    }
}
