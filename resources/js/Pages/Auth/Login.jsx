import React, { useEffect, useState } from 'react';
import { User, Lock } from 'lucide-react';

import { Head, useForm, Link } from '@inertiajs/react';

// Reset global route if necessary, or ensure Ziggy is working


export default function Login({ status }) {
    // Menggunakan useForm untuk memproses login ke Backend Laravel
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-200 font-sans text-stone-900 p-4 lg:p-8 relative overflow-hidden">
            <Head title="Log in" />

            {/* Background Video Layer */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="absolute min-w-full min-h-full w-auto h-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover"
                >
                    <source src="/assets/background.mp4" type="video/mp4" />
                </video>
                {/* Overlay layer for better readability */}
                <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px]"></div>
            </div>

            <div className="max-w-4xl w-full bg-white/60 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row relative z-10 border border-white/30 backdrop-saturate-150">

                {/* KOLOM KIRI: Video Vagabond */}
                <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-stone-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/30 to-stone-800/20 z-10 pointer-events-none"></div>
                    <div className="absolute top-8 left-8 z-20">
                        <h1 className="text-2xl font-bold text-stone-50 tracking-wide drop-shadow-lg">SuaraSiswa</h1>
                        <p className="text-sm text-stone-300 mt-1 font-medium drop-shadow-md">Sistem Aspirasi Sekolah Cerdas</p>
                    </div>
                    <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0 opacity-90">
                        <source src="/assets/vagabond.mp4" type="video/mp4" />
                    </video>
                </div>

                <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center z-20">
                    <div className="text-center lg:text-left mb-8">
                        <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">Selamat Datang</h2>
                        <p className="mt-2 text-sm text-stone-500">Silakan login menggunakan Email Anda</p>
                    </div>

                    {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

                    <form className="space-y-5" onSubmit={submit}>
                        <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-1.5">Email Akses</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-stone-400" />
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={`w-full pl-11 pr-4 py-2.5 bg-white border ${errors.email ? 'border-red-500' : 'border-stone-300'} rounded-xl focus:bg-white focus:ring-2 focus:ring-stone-800 outline-none text-sm font-medium transition-all`}
                                    placeholder="Masukkan email (cth: admin@sekolah.com)"
                                    required
                                    autoComplete="username"
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-stone-700 mb-1.5">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-stone-400" />
                                </div>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className={`w-full pl-11 pr-4 py-2.5 bg-white border ${errors.password ? 'border-red-500' : 'border-stone-300'} rounded-xl focus:bg-white focus:ring-2 focus:ring-stone-800 outline-none text-sm font-medium transition-all`}
                                    placeholder="Masukkan password"
                                    required
                                    autoComplete="current-password"
                                />
                            </div>
                            {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
                        </div>

                        {/* Fitur Remember Me (Opsional bawaan Laravel) */}
                        <div className="flex items-center pt-1">
                            <input
                                id="remember"
                                type="checkbox"
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="h-4 w-4 text-stone-800 focus:ring-stone-800 border-stone-300 rounded"
                            />
                            <label htmlFor="remember" className="ml-2 block text-sm text-stone-700">
                                Ingat Saya
                            </label>
                        </div>

                        <div className="pt-3">
                            <button disabled={processing} type="submit" className="w-full py-3 px-4 bg-stone-900 hover:bg-stone-800 text-white text-sm font-bold rounded-xl shadow-md focus:outline-none transition-all disabled:opacity-70 active:scale-[0.98]">
                                {processing ? 'Memproses...' : 'Masuk ke Sistem'}
                            </button>
                        </div>
                    </form>

                    {/* Akun Demo Klik Otomatis */}
                    <div className="mt-8 pt-6 border-t border-stone-200">
                        <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider text-center mb-4">Akun Demo (Klik untuk mengisi)</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div className="bg-stone-100 p-3 rounded-xl border border-stone-200 cursor-pointer hover:bg-stone-200 transition-colors" onClick={() => setData({ email: 'admin@gmail.com', password: 'password', remember: false })}>
                                <span className="block font-bold text-stone-800 mb-1">👨‍💼 Admin</span>
                                <span className="text-stone-600 block truncate">admin@gmail.com</span>
                            </div>
                            <div className="bg-teal-50 p-3 rounded-xl border border-teal-200 cursor-pointer hover:bg-teal-100 transition-colors" onClick={() => setData({ email: 'guru@gmail.com', password: 'password', remember: false })}>
                                <span className="block font-bold text-teal-900 mb-1">👨‍🏫 Guru</span>
                                <span className="text-teal-700 block truncate">guru@gmail.com</span>
                            </div>
                            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 cursor-pointer hover:bg-amber-100 transition-colors" onClick={() => setData({ email: 'siswa@gmail.com', password: 'password', remember: false })}>
                                <span className="block font-bold text-amber-900 mb-1">🎓 Siswa</span>
                                <span className="text-amber-700 block truncate">siswa@gmail.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}