<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\AspirationController as AdminAspirationController;
use App\Http\Controllers\Guru\DashboardController as GuruDashboardController;
use App\Http\Controllers\Siswa\DashboardController as SiswaDashboardController;
use App\Http\Controllers\Siswa\AspirationController as SiswaAspirationController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    $role = auth()->user()->role;
    if ($role === 'admin') return redirect()->route('admin.dashboard');
    if ($role === 'guru') return redirect()->route('guru.dashboard');
    return redirect()->route('siswa.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Admin Routes
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
    Route::get('/aspirations', [AdminAspirationController::class, 'index'])->name('aspirations.index');
    Route::get('/aspirations/{aspiration}', [AdminAspirationController::class, 'show'])->name('aspirations.show');
    Route::patch('/aspirations/{aspiration}/status', [AdminAspirationController::class, 'updateStatus'])->name('aspirations.status');
    Route::patch('/aspirations/{aspiration}/feedback', [AdminAspirationController::class, 'addFeedback'])->name('aspirations.feedback');
    Route::post('/aspirations/{aspiration}/progress', [AdminAspirationController::class, 'addProgress'])->name('aspirations.progress');

    Route::resource('categories', AdminCategoryController::class)->except(['create', 'show', 'edit']);
});

// Guru Routes
Route::middleware(['auth', 'role:guru', 'role:admin'])->prefix('guru')->name('guru.')->group(function () {
    Route::get('/dashboard', GuruDashboardController::class)->name('dashboard');
    // Guru might share some admin functionality or have their own
    Route::get('/aspirations', [AdminAspirationController::class, 'index'])->name('aspirations.index');
    Route::get('/aspirations/{aspiration}', [AdminAspirationController::class, 'show'])->name('aspirations.show');
    Route::patch('/aspirations/{aspiration}/status', [AdminAspirationController::class, 'updateStatus'])->name('aspirations.status');
    Route::patch('/aspirations/{aspiration}/feedback', [AdminAspirationController::class, 'addFeedback'])->name('aspirations.feedback');
    Route::post('/aspirations/{aspiration}/progress', [AdminAspirationController::class, 'addProgress'])->name('aspirations.progress');
});

// Siswa Routes
Route::middleware(['auth', 'role:siswa'])->prefix('siswa')->name('siswa.')->group(function () {
    Route::get('/dashboard', SiswaDashboardController::class)->name('dashboard');
    Route::get('/aspirations/create', [SiswaAspirationController::class, 'create'])->name('aspirations.create');
    Route::post('/aspirations', [SiswaAspirationController::class, 'store'])->name('aspirations.store');
    Route::get('/aspirations/{aspiration}', [SiswaAspirationController::class, 'show'])->name('aspirations.show');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
