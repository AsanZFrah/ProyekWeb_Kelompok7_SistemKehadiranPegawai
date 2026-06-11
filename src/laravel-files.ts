/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LaravelFile {
  path: string;
  category: 'Routing' | 'Controller' | 'Model' | 'Migration' | 'Seeder' | 'View' | 'Middleware';
  content: string;
}

export const laravelFiles: LaravelFile[] = [
  {
    path: 'routes/web.php',
    category: 'Routing',
    content: `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\AuthController;
use App\\Http\\Controllers\\PegawaiController;
use App\\Http\\Controllers\\PresensiController;

// Rute Publik (Halaman login / landing)
Route::get('/', function () {
    return redirect('/login');
});

// Autentikasi Menggunakan Laravel Breeze / Custom Login
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'apiLogin']);
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    Route::get('/dashboard', [AuthController::class, 'dashboard'])->name('dashboard');

    // Rute Presensi - Dapat diakses oleh Admin (Melihat Semua) dan User biasa (Isi Presensi)
    Route::get('/presensi', [PresensiController::class, 'index'])->name('presensi.index');
    Route::post('/presensi/store', [PresensiController::class, 'store'])->name('presensi.store');

    // Rute CRUD Pegawai & Histori Presensi Khusus Admin
    Route::middleware('admin')->group(function () {
        // CRUD Pegawai (Relasi Master Table)
        Route::get('/pegawai', [PegawaiController::class, 'index'])->name('pegawai.index');
        Route::get('/pegawai/create', [PegawaiController::class, 'create'])->name('pegawai.create');
        Route::post('/pegawai', [PegawaiController::class, 'store'])->name('pegawai.store');
        Route::get('/pegawai/{id}/edit', [PegawaiController::class, 'edit'])->name('pegawai.edit');
        Route::put('/pegawai/{id}', [PegawaiController::class, 'update'])->name('pegawai.update');
        Route::delete('/pegawai/{id}', [PegawaiController::class, 'destroy'])->name('pegawai.destroy');

        // Admin Edit & Hapus Presensi
        Route::get('/presensi/{id}/edit', [PresensiController::class, 'edit'])->name('presensi.edit');
        Route::put('/presensi/{id}', [PresensiController::class, 'update'])->name('presensi.update');
        Route::delete('/presensi/{id}', [PresensiController::class, 'destroy'])->name('presensi.destroy');
    });
});
`
  },
  {
    path: 'app/Http/Controllers/AuthController.php',
    category: 'Controller',
    content: `<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Auth;

class AuthController extends Controller
{
    public function showLogin()
    {
        return view('auth.login');
    }

    public function apiLogin(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|string',
            'password' => 'required|string',
        ], [
            'email.required' => 'Kolom Username/Email wajib diisi.',
            'password.required' => 'Kata sandi wajib diisi.'
        ]);

        if (Auth::attempt([
            'email' => $credentials['email'], 
            'password' => $credentials['password']
        ])) {
            $request->session()->regenerate();

            return redirect()->intended('dashboard')
                ->with('success', 'Selamat Datang! Login berhasil.');
        }

        return back()->withErrors([
            'email' => 'Username atau Password salah! Periksa kembali.',
        ])->onlyInput('email');
    }

    public function dashboard()
    {
        return view('dashboard');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login')->with('success', 'Berhasil logout.');
    }
}
`
  },
  {
    path: 'app/Http/Controllers/PegawaiController.php',
    category: 'Controller',
    content: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Pegawai;
use Illuminate\\Http\\Request;

class PegawaiController extends Controller
{
    // Modul 7 & Modul 9 (Eager Loading & Read)
    public function index()
    {
        $pegawai = Pegawai::orderBy('nama', 'asc')->get();
        return view('pegawai.index', compact('pegawai'));
    }

    public function create()
    {
        return view('pegawai.create');
    }

    // Modul 6 & Modul 7 (Form Validation & Save)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nip' => 'required|numeric|unique:pegawais,nip|digits:18',
            'nama' => 'required|string|min:3|max:100',
            'jabatan' => 'required|string|max:50',
            'email' => 'required|email|unique:pegawais,email',
            'no_telepon' => 'nullable|numeric|digits_between:10,15',
        ], [
            'nip.required' => 'NIP wajib diisi.',
            'nip.numeric' => 'NIP harus berupa angka.',
            'nip.unique' => 'NIP sudah terdaftar.',
            'nip.digits' => 'NIP harus tepat 18 digit.',
            'nama.required' => 'Nama pegawai wajib diisi.',
            'nama.min' => 'Nama minimal 3 karakter.',
            'jabatan.required' => 'Jabatan wajib dipilih.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email salah.',
            'email.unique' => 'Email sudah digunakan pegawai lain.'
        ]);

        Pegawai::create($validated);

        return redirect()->route('pegawai.index')
            ->with('success', 'Data Pegawai berhasil ditambahkan!');
    }

    public function edit($id)
    {
        $pegawai = Pegawai::findOrFail($id);
        return view('pegawai.edit', compact('pegawai'));
    }

    public function update(Request $request, $id)
    {
        $pegawai = Pegawai::findOrFail($id);

        $validated = $request->validate([
            'nip' => 'required|numeric|digits:18|unique:pegawais,nip,' . $pegawai->id,
            'nama' => 'required|string|min:3|max:100',
            'jabatan' => 'required|string|max:50',
            'email' => 'required|email|unique:pegawais,email,' . $pegawai->id,
            'no_telepon' => 'nullable|numeric|digits_between:10,15',
        ]);

        $pegawai->update($validated);

        return redirect()->route('pegawai.index')
            ->with('success', 'Data Pegawai berhasil diperbarui!');
    }

    public function destroy($id)
    {
        $pegawai = Pegawai::findOrFail($id);
        $pegawai->delete();

        return redirect()->route('pegawai.index')
            ->with('success', 'Data Pegawai berhasil dihapus!');
    }
}
`
  },
  {
    path: 'app/Http/Controllers/PresensiController.php',
    category: 'Controller',
    content: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Presensi;
use App\\Models\\Pegawai;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Storage;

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

    // Modul 9 (File Upload Handling)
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
`
  },
  {
    path: 'app/Models/Pegawai.php',
    category: 'Model',
    content: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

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
`
  },
  {
    path: 'app/Models/Presensi.php',
    category: 'Model',
    content: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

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
`
  },
  {
    path: 'app/Models/User.php',
    category: 'Model',
    content: `<?php

namespace App\\Models;

use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Illuminate\\Notifications\\Notifiable;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'pegawai_id'
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function pegawai()
    {
        return $this->belongsTo(Pegawai::class);
    }
}
`
  },
  {
    path: 'database/migrations/2026_01_01_create_pegawais_table.php',
    category: 'Migration',
    content: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pegawais', function (Blueprint $table) {
            $table->id();
            $table->string('nip', 18)->unique();
            $table->string('nama', 100);
            $table->string('jabatan', 50);
            $table->string('email')->unique();
            $table->string('no_telepon', 15)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pegawais');
    }
};
`
  },
  {
    path: 'database/migrations/2026_01_02_create_presensis_table.php',
    category: 'Migration',
    content: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('presensis', function (Blueprint $table) {
            $table->id();
            // Menyiapkan Foreign Key relasi One-to-Many
            $table->foreignId('pegawai_id')->constrained('pegawais')->onDelete('cascade');
            $table->date('tanggal');
            $table->time('jam_masuk');
            $table->enum('status', ['Hadir', 'Sakit', 'Izin', 'Alpa'])->default('Hadir');
            $table->string('bukti_file')->nullable(); // Upload Path Foto/Surat Sakit
            $table->string('keterangan')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('presensis');
    }
};
`
  },
  {
    path: 'database/migrations/2026_01_03_modify_users_table.php',
    category: 'Migration',
    content: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'role')) {
                $table->enum('role', ['admin', 'user'])->default('user')->after('email');
            }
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
`
  },
  {
    path: 'app/Http/Middleware/RoleAdmin.php',
    category: 'Middleware',
    content: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class RoleAdmin
{
    // Proteksi Hak Akses untuk Admin saja (Modul 8)
    public function handle(Request $request, Closure $next): Response
    {
        if (auth()->check() && auth()->user()->role === 'admin') {
            return $next($request);
        }

        // Tampilkan error 403 jika user biasa mencoba mengakses fitur admin
        abort(403, 'Akses Ditolak: Anda tidak memiliki wewenang Administrator.');
    }
}
`
  },
  {
    path: 'database/seeders/PegawaiSeeder.php',
    category: 'Seeder',
    content: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Facades\\DB;

class PegawaiSeeder extends Seeder
{
    public function run(): void
    {
        // Seeding database dengan data master pegawai
        DB::table('pegawais')->insert([
            [
                'id' => 1,
                'nip' => '198804122015031002',
                'nama' => 'Budi Setiaji',
                'jabatan' => 'Manajer IT',
                'email' => 'budi.setiaji@perusahaan.com',
                'no_telepon' => '081234567801',
                'created_at' => now(),
            ],
            [
                'id' => 2,
                'nip' => '199205162018042001',
                'nama' => 'Siti Aminah',
                'jabatan' => 'HRD Officer',
                'email' => 'siti.aminah@perusahaan.com',
                'no_telepon' => '081234567802',
                'created_at' => now(),
            ],
            [
                'id' => 3,
                'nip' => '199507202020121004',
                'nama' => 'Rian Hidayat',
                'jabatan' => 'Software Engineer',
                'email' => 'rian.hidayat@perusahaan.com',
                'no_telepon' => '081234567803',
                'created_at' => now(),
            ],
            [
                'id' => 4,
                'nip' => '199809052023012003',
                'nama' => 'Adelia Putri',
                'jabatan' => 'Staff Administrasi',
                'email' => 'adelia.putri@perusahaan.com',
                'no_telepon' => '081234567804',
                'created_at' => now(),
            ],
            [
                'id' => 5,
                'nip' => '199001012015011001',
                'nama' => 'Bambang Pamungkas',
                'jabatan' => 'Software Engineer',
                'email' => 'bambang.p@perusahaan.com',
                'no_telepon' => '081234567805',
                'created_at' => now(),
            ],
            [
                'id' => 6,
                'nip' => '199302142017042002',
                'nama' => 'Citra Lestari',
                'jabatan' => 'HRD Officer',
                'email' => 'citra.l@perusahaan.com',
                'no_telepon' => '081234567806',
                'created_at' => now(),
            ],
            [
                'id' => 7,
                'nip' => '198711302012121003',
                'nama' => 'Deddy Cahyadi',
                'jabatan' => 'Manajer IT',
                'email' => 'deddy.c@perusahaan.com',
                'no_telepon' => '081234567807',
                'created_at' => now(),
            ],
            [
                'id' => 8,
                'nip' => '199408232019031005',
                'nama' => 'Eka Wijaya',
                'jabatan' => 'Software Engineer',
                'email' => 'eka.w@perusahaan.com',
                'no_telepon' => '081234567808',
                'created_at' => now(),
            ],
            [
                'id' => 9,
                'nip' => '199612122021011006',
                'nama' => 'Farhan Nugraha',
                'jabatan' => 'Quality Assurance',
                'email' => 'farhan.n@perusahaan.com',
                'no_telepon' => '081234567809',
                'created_at' => now(),
            ],
            [
                'id' => 10,
                'nip' => '199710102022032004',
                'nama' => 'Gita Permata',
                'jabatan' => 'Staff Administrasi',
                'email' => 'gita.p@perusahaan.com',
                'no_telepon' => '081234567810',
                'created_at' => now(),
            ],
            [
                'id' => 11,
                'nip' => '198905052014021002',
                'nama' => 'Hendra Kusuma',
                'jabatan' => 'Manajer IT',
                'email' => 'hendra.k@perusahaan.com',
                'no_telepon' => '081234567811',
                'created_at' => now(),
            ],
            [
                'id' => 12,
                'nip' => '199103032016042003',
                'nama' => 'Indah Sari',
                'jabatan' => 'Quality Assurance',
                'email' => 'indah.s@perusahaan.com',
                'no_telepon' => '081234567812',
                'created_at' => now(),
            ],
            [
                'id' => 13,
                'nip' => '199404042018121005',
                'nama' => 'Joko Susilo',
                'jabatan' => 'Software Engineer',
                'email' => 'joko.s@perusahaan.com',
                'no_telepon' => '081234567813',
                'created_at' => now(),
            ],
            [
                'id' => 14,
                'nip' => '199505152019082005',
                'nama' => 'Kartika Dewi',
                'jabatan' => 'HRD Officer',
                'email' => 'kartika.d@perusahaan.com',
                'no_telepon' => '081234567814',
                'created_at' => now(),
            ],
            [
                'id' => 15,
                'nip' => '199006062015031003',
                'nama' => 'Lukman Hakim',
                'jabatan' => 'Software Engineer',
                'email' => 'lukman.h@perusahaan.com',
                'no_telepon' => '081234567815',
                'created_at' => now(),
            ],
            [
                'id' => 16,
                'nip' => '199307172017102005',
                'nama' => 'Mega Utami',
                'jabatan' => 'Staff Administrasi',
                'email' => 'mega.u@perusahaan.com',
                'no_telepon' => '081234567816',
                'created_at' => now(),
            ],
            [
                'id' => 17,
                'nip' => '199608182020011007',
                'nama' => 'Naufal Abdi',
                'jabatan' => 'Software Engineer',
                'email' => 'naufal.a@perusahaan.com',
                'no_telepon' => '081234567817',
                'created_at' => now(),
            ],
            [
                'id' => 18,
                'nip' => '199709192021052006',
                'nama' => 'Olivia Rendi',
                'jabatan' => 'Quality Assurance',
                'email' => 'olivia.r@perusahaan.com',
                'no_telepon' => '081234567818',
                'created_at' => now(),
            ],
            [
                'id' => 19,
                'nip' => '199810202022111008',
                'nama' => 'Putra Pratama',
                'jabatan' => 'Software Engineer',
                'email' => 'putra.p@perusahaan.com',
                'no_telepon' => '081234567819',
                'created_at' => now(),
            ],
            [
                'id' => 20,
                'nip' => '199911212023122007',
                'nama' => 'Qori Amelia',
                'jabatan' => 'Staff Administrasi',
                'email' => 'qori.a@perusahaan.com',
                'no_telepon' => '081234567820',
                'created_at' => now(),
            ],
        ]);
    }
}
`
  },
  {
    path: 'database/seeders/UserSeeder.php',
    category: 'Seeder',
    content: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use App\\Models\\User;
use Illuminate\\Support\\Facades\\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Admin Utama
        User::create([
            'name' => 'Administrator',
            'email' => 'admin', // Sesuai instruksi: username/email login "admin"
            'role' => 'admin',
            'password' => Hash::make('admin123'), // Sesuai instruksi: password "admin123"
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
`
  },
  {
    path: 'database/seeders/PresensiSeeder.php',
    category: 'Seeder',
    content: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Facades\\DB;
use Carbon\\Carbon;

class PresensiSeeder extends Seeder
{
    public function run(): void
    {
        $data = [];
        $now = Carbon::now();

        $dates = [
            $now->copy()->subDays(3)->format('Y-m-d'),
            $now->copy()->subDays(2)->format('Y-m-d'),
            $now->copy()->subDays(1)->format('Y-m-d'),
            $now->format('Y-m-d'),
        ];

        $statuses = ['Hadir', 'Hadir', 'Hadir', 'Sakit', 'Izin', 'Hadir', 'Alpa'];
        $times = ['07:15:00', '07:30:00', '07:45:00', '08:05:00', '07:55:00'];

        for ($pegawaiId = 1; $pegawaiId <= 20; $pegawaiId++) {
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
`
  },
  {
    path: 'database/seeders/DatabaseSeeder.php',
    category: 'Seeder',
    content: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            PegawaiSeeder::class,
            UserSeeder::class,
            PresensiSeeder::class,
        ]);
    }
}
`
  },
  {
    path: 'resources/views/layouts/master.blade.php',
    category: 'View',
    content: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title') - Portal Presensi Pegawai</title>
    <!-- Bootstrap 5 CSS (Sesuai tugas akhir) -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        body {
            background-color: #f4f6f9;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .navbar-brand {
            font-weight: 700;
            letter-spacing: 0.5px;
        }
        .main-card {
            border: none;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
    </style>
</head>
<body>

    <!-- Header Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
        <div class="container">
            <a class="navbar-brand" href="{{ route('dashboard') }}">
                <i class="fa-solid fa-clipboard-user me-2"></i> PresensiKU
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto">
                    <li class="nav-item">
                        <a class="nav-link {{ Request::is('dashboard') ? 'active' : '' }}" href="{{ route('dashboard') }}">
                            <i class="fa-solid fa-chart-line me-1"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link {{ Request::is('presensi*') ? 'active' : '' }}" href="{{ route('presensi.index') }}">
                            <i class="fa-solid fa-calendar-check me-1"></i> Absensi
                        </a>
                    </li>
                    @if(auth()->user()->role === 'admin')
                    <li class="nav-item">
                        <a class="nav-link {{ Request::is('pegawai*') ? 'active' : '' }}" href="{{ route('pegawai.index') }}">
                            <i class="fa-solid fa-users me-1"></i> Data Pegawai (Admin)
                        </a>
                    </li>
                    @endif
                </ul>
                <div class="navbar-nav ms-auto align-items-center">
                    <span class="text-white me-3 d-none d-md-inline">
                        Hallo, <strong>{{ auth()->user()->name }}</strong> 
                        <span class="badge bg-light text-primary ms-1 text-uppercase">{{ auth()->user()->role }}</span>
                    </span>
                    <form action="{{ route('logout') }}" method="POST">
                        @csrf
                        <button type="submit" class="btn btn-outline-light btn-sm rounded-pill px-3">
                            <i class="fa-solid fa-right-from-bracket me-1"></i> Logout
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content Stage -->
    <main class="container">
        <!-- Flash Messages untuk feedback CRUD -->
        @if(session('success'))
            <div class="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
                <i class="fa-solid fa-circle-check me-2"></i> {{ session('success') }}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        @endif

        @if($errors->any())
            <div class="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
                <ul class="mb-0">
                    @foreach($errors->all() as $error)
                        <li><i class="fa-solid fa-triangle-exclamation me-2"></i> {{ $error }}</li>
                    @endforeach
                </ul>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        @endif

        @yield('content')
    </main>

    <!-- Footer -->
    <footer class="footer mt-auto py-3 bg-white text-muted border-top text-center shadow-xs mt-5">
        <div class="container">
            <span>&copy; {{ date('Y') }} - Sistem Informasi Presensi Pegawai Mandiri | Bootstrap 5 &amp; Laravel 13</span>
        </div>
    </footer>

    <!-- Bootstrap JS Bundle -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    @yield('scripts')
</body>
</html>
`
  },
  {
    path: 'resources/views/auth/login.blade.php',
    category: 'View',
    content: `@extends('layouts.master')

@section('title', 'Login Sistem Presensi')

@section('content')
<div class="row justify-content-center align-items-center" style="min-height: 70vh;">
    <div class="col-md-5">
        <div class="card shadow-lg border-0 rounded-4">
            <div class="card-body p-5">
                <div class="text-center mb-4">
                    <div class="d-inline-flex align-items-center justify-content-center bg-primary-subtle text-primary rounded-circle mb-3" style="width: 60px; height: 60px;">
                        <i class="fa-solid fa-key fa-2xl"></i>
                    </div>
                    <h3 class="fw-bold text-dark">Portal Presensi</h3>
                    <p class="text-muted small">Masuk untuk mencatat kehadiran harian pegawai</p>
                </div>

                <form action="/login" method="POST">
                    @csrf
                    
                    <div class="mb-3">
                        <label for="email" class="form-label font-semibold text-xs text-muted">Email / Username Seeder</label>
                        <input 
                            type="text" 
                            name="email" 
                            id="email" 
                            class="form-control rounded-3 @error('email') is-invalid @enderror" 
                            placeholder="admin atau nama pegawai (e.g. budi)" 
                            value="{{ old('email') }}" 
                            required
                        >
                        @error('email')
                            <div class="invalid-feedback text-xs">
                                {{ $message }}
                            </div>
                        @enderror
                    </div>

                    <div class="mb-4">
                        <label for="password" class="form-label font-semibold text-xs text-muted">Kata Sandi (Password)</label>
                        <input 
                            type="password" 
                            name="password" 
                            id="password" 
                            class="form-control rounded-3" 
                            placeholder="password seeder" 
                            required
                        >
                    </div>

                    <button type="submit" class="btn btn-primary w-full py-2.5 rounded-3 fw-bold shadow-sm">
                        <i class="fa-solid fa-right-to-bracket me-2"></i> Masuk Sekarang
                    </button>
                </form>
            </div>
        </div>
    </div>
</div>
@endsection
`
  },
  {
    path: 'resources/views/dashboard.blade.php',
    category: 'View',
    content: `@extends('layouts.master')

@section('title', 'Dashboard Utama')

@section('content')
<div class="p-5 mb-4 bg-primary text-white rounded-4 shadow-sm" style="background: linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%);">
    <div class="row align-items-center">
        <div class="col-md-8">
            <h1 class="display-6 fw-bold">Selamat Datang, {{ auth()->user()->name }}!</h1>
            <p class="lead mb-0 small opacity-75">Sistem Pencatatan Presensi &amp; Master Data Pegawai Mandiri.</p>
        </div>
        <div class="col-md-4 text-md-end mt-3 mt-md-0">
            <div class="bg-white bg-opacity-25 rounded-3 p-3 d-inline-block text-start">
                <div class="small text-uppercase opacity-75">Role Anda</div>
                <div class="fs-5 fw-bold"><i class="fa-solid fa-user-shield me-2 text-warning"></i>{{ auth()->user()->role }}</div>
            </div>
        </div>
    </div>
</div>

<div class="row g-4 mb-5">
    <div class="col-md-4">
        <div class="card h-100 border-0 shadow-sm rounded-4">
            <div class="card-body p-4 d-flex align-items-center">
                <div class="bg-primary-subtle text-primary p-3 rounded-3 me-3">
                    <i class="fa-solid fa-users fa-2xl"></i>
                </div>
                <div>
                    <h6 class="text-muted mb-1 small text-uppercase">Data Pegawai</h6>
                    <p class="fs-4 fw-bold mb-0">Master Table</p>
                </div>
            </div>
            <div class="card-footer bg-light border-0 py-3 px-4">
                @if(auth()->user()->role === 'admin')
                    <a href="{{ route('pegawai.index') }}" class="small text-decoration-none fw-semibold">Kelola Pegawai <i class="fa-solid fa-arrow-right ms-1"></i></a>
                @else
                    <span class="small text-muted">Akses Terbaca (Khusus Admin)</span>
                @endif
            </div>
        </div>
    </div>

    <div class="col-md-4">
        <div class="card h-100 border-0 shadow-sm rounded-4">
            <div class="card-body p-4 d-flex align-items-center">
                <div class="bg-success-subtle text-success p-3 rounded-3 me-3">
                    <i class="fa-solid fa-calendar-check fa-2xl"></i>
                </div>
                <div>
                    <h6 class="text-muted mb-1 small text-uppercase">Isi Absen</h6>
                    <p class="fs-4 fw-bold mb-0">Presensi Mandiri</p>
                </div>
            </div>
            <div class="card-footer bg-light border-0 py-3 px-4">
                <a href="{{ route('presensi.index') }}" class="small text-decoration-none fw-semibold text-success">Presensi Sekarang <i class="fa-solid fa-arrow-right ms-1"></i></a>
            </div>
        </div>
    </div>
</div>
@endsection
`
  },
  {
    path: 'resources/views/pegawai/index.blade.php',
    category: 'View',
    content: `@extends('layouts.master')

@section('title', 'Master Pegawai')

@section('content')
<div class="row mb-4 align-items-center">
    <div class="col-sm-6">
        <h2 class="fw-bold mb-1 text-dark"><i class="fa-solid fa-users text-primary me-2"></i>Data Pegawai</h2>
        <p class="text-muted small">Kelola seluruh data pegawai terdaftar</p>
    </div>
    <div class="col-sm-6 text-sm-end">
        <a href="{{ route('pegawai.create') }}" class="btn btn-primary rounded-3">
            <i class="fa-solid fa-user-plus me-1"></i> Tambah Pegawai
        </a>
    </div>
</div>

<div class="card border-0 shadow-sm rounded-4 overflow-hidden">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
                <tr>
                    <th>NIP</th>
                    <th>Nama</th>
                    <th>Jabatan</th>
                    <th>Email</th>
                    <th>No. Telepon</th>
                    <th class="text-center">Aksi (Admin)</th>
                </tr>
            </thead>
            <tbody>
                @forelse($pegawai as $peg)
                <tr>
                    <td><code>{{ $peg->nip }}</code></td>
                    <td><strong>{{ $peg->nama }}</strong></td>
                    <td>{{ $peg->jabatan }}</td>
                    <td>{{ $peg->email }}</td>
                    <td>{{ $peg->no_telepon ?? '-' }}</td>
                    <td class="text-center">
                        <div class="d-inline-flex gap-1">
                            <a href="{{ route('pegawai.edit', $peg->id) }}" class="btn btn-sm btn-outline-secondary">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </a>
                            <form action="{{ route('pegawai.destroy', $peg->id) }}" method="POST" onsubmit="return confirm('Hapus permanently?')">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-sm btn-outline-danger">
                                    <i class="fa-solid fa-trash-can"></i>
                                </button>
                            </form>
                        </div>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="6" class="text-center text-muted p-5">Belum ada pegawai.</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
`
  },
  {
    path: 'resources/views/presensi/index.blade.php',
    category: 'View',
    content: `@extends('layouts.master')

@section('title', 'Presensi')

@section('content')
<div class="row mb-4 align-items-center">
    <div class="col-sm-6">
        <h2 class="fw-bold mb-1 text-dark"><i class="fa-solid fa-calendar-check text-primary me-2"></i>Absensi &amp; Riwayat</h2>
        <p class="text-muted small">Catat kehadiran dengan kamera selfie harian</p>
    </div>
    <div class="col-sm-6 text-sm-end">
        <button type="button" class="btn btn-success rounded-3" data-bs-toggle="modal" data-bs-target="#absenModal">
            <i class="fa-solid fa-camera me-1"></i> Ambil Presensi
        </button>
    </div>
</div>

<div class="card border-0 shadow-sm rounded-4 overflow-hidden">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
                <tr>
                    <th>Pegawai</th>
                    <th>Tanggal</th>
                    <th>Jam Masuk</th>
                    <th>Status</th>
                    <th>Bukti</th>
                    <th>Keterangan</th>
                    @if(auth()->user()->role === 'admin')
                    <th class="text-center">Aksi</th>
                    @endif
                </tr>
            </thead>
            <tbody>
                @forelse($presensi as $p)
                <tr>
                    <td>{{ $p->pegawai->nama ?? 'Unknown' }}</td>
                    <td>{{ $p->tanggal }}</td>
                    <td>{{ $p->jam_masuk }}</td>
                    <td><span class="badge @if($p->status === 'Hadir') bg-success text-white @elseif($p->status === 'Sakit') bg-warning text-dark @elseif($p->status === 'Izin') bg-info text-dark @else bg-danger text-white @endif">{{ $p->status }}</span></td>
                    <td>
                        @if($p->bukti_file)
                            <img src="{{ Str::startsWith($p->bukti_file, 'data:image') || Str::startsWith($p->bukti_file, 'http') ? $p->bukti_file : asset('storage/' . $p->bukti_file) }}" class="rounded" style="width: 50px; height: 50px; object-fit: cover;">
                        @else
                            No visual
                        @endif
                    </td>
                    <td>{{ $p->keterangan }}</td>
                    @if(auth()->user()->role === 'admin')
                    <td class="text-center">
                        <form action="{{ route('presensi.destroy', $p->id) }}" method="POST" onsubmit="return confirm('Hapus?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                    @endif
                </tr>
                @empty
                <tr>
                    <td colspan="7" class="text-center text-muted p-5">Belum ada riwayat.</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
`
  }
];
