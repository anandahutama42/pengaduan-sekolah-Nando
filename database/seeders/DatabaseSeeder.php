<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin
        \App\Models\User::factory()->create([
            'name' => 'Administrator',
            'email' => 'admin@gmail.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);

        // Guru
        \App\Models\User::factory()->create([
            'name' => 'Bapak Guru',
            'email' => 'guru@gmail.com',
            'password' => bcrypt('password'),
            'role' => 'guru',
        ]);

        // Student
        \App\Models\User::factory()->create([
            'name' => 'Siswa Example',
            'email' => 'siswa@gmail.com',
            'password' => bcrypt('password'),
            'role' => 'siswa',
        ]);

        // Categories
        $categories = [
            'Sarana & Prasarana',
            'Kebersihan & Lingkungan',
            'Kurikulum & Pembelajaran',
            'Kesiswaan & Ekstrakurikuler',
            'Keamanan & Tata Tertib',
        ];

        foreach ($categories as $category) {
            \App\Models\Category::create(['name' => $category]);
        }
    }
}
