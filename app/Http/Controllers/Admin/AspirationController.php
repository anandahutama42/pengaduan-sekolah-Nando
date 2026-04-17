<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Models\Category;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AspirationController extends Controller
{
    public function index(Request $request)
    {
        $query = Aspiration::with(['user', 'category'])->latest();

        // Filters
        if ($request->date) {
            $query->whereDate('created_at', $request->date);
        }
        if ($request->month) {
            $query->whereMonth('created_at', $request->month);
        }
        if ($request->user_id) {
            $query->where('user_id', $request->user_id);
        }
        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        return Inertia::render('Admin/Aspirations/Index', [
            'aspirations' => $query->get(),
            'categories' => Category::all(),
            'students' => User::where('role', 'siswa')->get(),
            'filters' => $request->only(['date', 'month', 'user_id', 'category_id'])
        ]);
    }

    public function show(Aspiration $aspiration)
    {
        return Inertia::render('Admin/Aspirations/Show', [
            'aspiration' => $aspiration->load(['user', 'category', 'progresses' => function($q) {
                $q->latest();
            }])
        ]);
    }

    public function updateStatus(Request $request, Aspiration $aspiration)
    {
        $request->validate([
            'status' => 'required|in:pending,ongoing,completed'
        ]);

        $aspiration->update($request->only('status'));

        return back()->with('success', 'Status aspirasi berhasil diperbarui.');
    }

    public function addFeedback(Request $request, Aspiration $aspiration)
    {
        $request->validate([
            'feedback' => 'required|string'
        ]);

        $aspiration->update($request->only('feedback'));

        return back()->with('success', 'Umpan balik berhasil ditambahkan.');
    }

    public function addProgress(Request $request, Aspiration $aspiration)
    {
        $request->validate([
            'description' => 'required|string'
        ]);

        $aspiration->progresses()->create($request->only('description'));

        return back()->with('success', 'Progres berhasil ditambahkan.');
    }
}
