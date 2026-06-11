<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Sistem Presensi Pegawai') - Modul UTS Laravel</title>
    
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
    <!-- Google Sans Typography -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc;
            color: #1e293b;
        }
        .navbar-brand {
            font-weight: 700;
            letter-spacing: -0.5px;
        }
        .main-card {
            border-radius: 1rem;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .nav-link.active {
            color: #0d6efd !important;
            font-weight: 600;
        }
    </style>
</head>
<body>

    <!-- Top Navigation Bar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm sticky-top">
        <div class="container">
            <a class="navbar-brand d-flex align-items-center" href="/dashboard">
                <i class="fa-solid fa-hotel me-2 text-warning"></i>
                <span>PRESENSI PEGAWAI</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
                    @auth
                        <li class="nav-item">
                            <a class="nav-link {{ request()->is('dashboard') ? 'active text-primary' : '' }}" href="/dashboard">
                                <i class="fa-solid fa-gauge-high me-1"></i> Dashboard
                            </a>
                        </li>
                        
                        <!-- Menu Pegawai (Admin only protection) -->
                        @if(auth()->user()->role === 'admin')
                        <li class="nav-item">
                            <a class="nav-link {{ request()->is('pegawai*') ? 'active text-primary' : '' }}" href="{{ route('pegawai.index') }}">
                                <i class="fa-solid fa-users me-1"></i> Data Pegawai (Admin)
                            </a>
                        </li>
                        @endif

                        <li class="nav-item">
                            <a class="nav-link {{ request()->is('presensi*') ? 'active text-primary' : '' }}" href="{{ route('presensi.index') }}">
                                <i class="fa-solid fa-calendar-check me-1"></i> Presensi Kehadiran
                            </a>
                        </li>
                    @endauth
                </ul>
                <div class="d-flex align-items-center">
                    @auth
                        <span class="text-white-50 small me-3 d-none d-md-inline">
                            <i class="fa-solid fa-user-circle text-info me-1"></i> {{ auth()->user()->name }} ({{ auth()->user()->role }})
                        </span>
                        <form action="/logout" method="POST" class="m-0">
                            @csrf
                            <button type="submit" class="btn btn-outline-danger btn-sm rounded-pill px-3">
                                <i class="fa-solid fa-right-from-bracket me-1"></i> Keluar
                            </button>
                        </form>
                    @else
                        <a href="/login" class="btn btn-primary btn-sm rounded-pill px-4">
                            <i class="fa-solid fa-key me-1"></i> Masuk Sistem
                        </a>
                    @endauth
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Container Content -->
    <div class="container py-5">
        <!-- Toast & Session Notifications -->
        @if(session('success'))
            <div class="alert alert-success alert-dismissible fade show rounded-3 shadow-sm border-0 mb-4 d-flex align-items-center" role="alert">
                <i class="fa-solid fa-circle-check fa-lg me-2 text-success"></i>
                <div>
                    <strong>Sukses!</strong> {{ session('success') }}
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        @endif

        @if(session('error'))
            <div class="alert alert-danger alert-dismissible fade show rounded-3 shadow-sm border-0 mb-4 d-flex align-items-center" role="alert">
                <i class="fa-solid fa-triangle-exclamation fa-lg me-2 text-danger"></i>
                <div>
                    <strong>Pemberitahuan:</strong> {{ session('error') }}
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        @endif

        @yield('content')
    </div>

    <!-- Bootstrap 5 Bundle JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    
    <!-- Custom view spec scripts -->
    @yield('scripts')
</body>
</html>
