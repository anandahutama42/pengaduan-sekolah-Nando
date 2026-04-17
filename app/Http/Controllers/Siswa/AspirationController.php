<?php

namespace App\Http\Controllers\Siswa;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AspirationController extends Controller
{
    public function index()
    {
        return Inertia::render('Siswa/Dashboard', [
            'aspirations' => auth()->user()->aspirations()->with('category')->latest()->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Siswa/Aspirations/Create', [
            'categories' => Category::all()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'description' => 'required|string'
        ]);

        auth()->user()->aspirations()->create($request->only(['category_id', 'description']));

        return redirect()->route('siswa.dashboard')->with('success', 'Aspirasi berhasil dikirim.');
    }

    public function show(Aspiration $aspiration)
    {
        // Ensure user can only see their own aspirations
        if ($aspiration->user_id !== auth()->id()) {
            abort(403);
        }

        return Inertia::render('Siswa/Aspirations/Show', [
            'aspiration' => $aspiration->load(['category', 'progresses' => function($q) {
                $q->latest();
            }])
        ]);
    }
}
