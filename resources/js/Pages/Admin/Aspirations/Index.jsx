import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ aspirations, categories, students, filters }) {
    const [params, setParams] = useState({
        date: filters.date || '',
        month: filters.month || '',
        user_id: filters.user_id || '',
        category_id: filters.category_id || '',
    });

    const handleFilterChange = (key, value) => {
        const newParams = { ...params, [key]: value };
        setParams(newParams);
        router.get(route('admin.dashboard'), newParams, {
            preserveState: true,
            replace: true,
        });
    };

    const resetFilters = () => {
        const cleared = { date: '', month: '', user_id: '', category_id: '' };
        setParams(cleared);
        router.get(route('admin.dashboard'), cleared);
    };

    const statusBadge = (status) => {
        const styles = {
            pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
            ongoing: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
            completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
        };
        return (
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <AdminLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Daftar Aspirasi</h2>
                        <p className="text-slate-400 text-sm mt-1">Pantau dan kelola seluruh aspirasi siswa dengan filter canggih.</p>
                    </div>
                </div>
            }
        >
            <Head title="Admin Dashboard" />

            {/* Filters Section */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tanggal</label>
                        <input
                            type="date"
                            value={params.date}
                            onChange={(e) => handleFilterChange('date', e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Bulan</label>
                        <select
                            value={params.month}
                            onChange={(e) => handleFilterChange('month', e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                        >
                            <option value="">Semua Bulan</option>
                            {Array.from({ length: 12 }, (_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {new Date(0, i).toLocaleString('id-ID', { month: 'long' })}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Siswa</label>
                        <select
                            value={params.user_id}
                            onChange={(e) => handleFilterChange('user_id', e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                        >
                            <option value="">Semua Siswa</option>
                            {students.map((student) => (
                                <option key={student.id} value={student.id}>
                                    {student.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Kategori</label>
                        <select
                            value={params.category_id}
                            onChange={(e) => handleFilterChange('category_id', e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                        >
                            <option value="">Semua Kategori</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={resetFilters}
                            className="w-full bg-white/5 border border-white/10 text-white font-medium py-2 rounded-xl h-[42px] hover:bg-white/10 transition-all text-sm"
                        >
                            Reset Filter
                        </button>
                    </div>
                </div>
            </div>

            {/* List Section */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Siswa</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Kategori</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Aspirasi</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {aspirations.length > 0 ? (
                                aspirations.map((item) => (
                                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-white font-semibold">{item.user.name}</span>
                                                <span className="text-slate-500 text-xs">{new Date(item.created_at).toLocaleDateString('id-ID')}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-xs font-medium">
                                                {item.category.name}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-slate-300 text-sm line-clamp-1 max-w-xs">{item.description}</p>
                                        </td>
                                        <td className="px-6 py-4">{statusBadge(item.status)}</td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                href={route('admin.aspirations.show', item.id)}
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-xl hover:bg-indigo-500 hover:text-white transition-all text-sm font-medium"
                                            >
                                                <span>Detail</span>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                                        Tidak ada aspirasi ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
