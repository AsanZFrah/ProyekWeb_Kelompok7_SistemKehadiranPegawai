<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Presensi extends Model
{
    use HasFactory;

    protected $fillable = [
        'pegawai_id',
        'tanggal',
        'jam_masuk',
        'status',
        'bukti_file',
        'keterangan'
    ];

    // Relasi inversa (belongsTo): Presensi dimiliki oleh Pegawai
    public function pegawai()
    {
        return $this->belongsTo(Pegawai::class);
    }
}
