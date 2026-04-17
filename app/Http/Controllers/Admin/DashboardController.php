<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Models\Category;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $stats = [
            'total_aspirasi' => Aspiration::count(),
            'pending' => Aspiration::where('status', 'pending')->count(),
            'ongoing' => Aspiration::where('status', 'ongoing')->count(),
            'completed' => Aspiration::where('status', 'completed')->count(),
            'total_siswa' => User::where('role', 'siswa')->count(),
            'total_guru' => User::where('role', 'guru')->count(),
            'total_categories' => Category::count(),
        ];

        $recent_aspirations = Aspiration::with(['user', 'category'])
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recent_aspirations' => $recent_aspirations,
        ]);
    }
}
