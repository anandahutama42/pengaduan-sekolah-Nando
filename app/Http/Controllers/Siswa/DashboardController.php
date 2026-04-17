<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $user = auth()->user();
        
        $stats = [
            'total_sent' => $user->aspirations()->count(),
            'pending' => $user->aspirations()->where('status', 'pending')->count(),
            'ongoing' => $user->aspirations()->where('status', 'ongoing')->count(),
            'completed' => $user->aspirations()->where('status', 'completed')->count(),
        ];

        $recent_aspirations = $user->aspirations()
            ->with('category')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Siswa/Dashboard', [
            'stats' => $stats,
            'recent_aspirations' => $recent_aspirations,
        ]);
    }
}
