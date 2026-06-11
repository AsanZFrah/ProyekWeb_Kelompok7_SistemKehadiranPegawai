<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        // Daftarkan middleware custom RoleAdmin (Modul 8)
        $middleware->alias([
            'admin' => \App\Http\Middleware::class . '\RoleAdmin',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
