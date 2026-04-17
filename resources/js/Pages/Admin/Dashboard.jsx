import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ stats, recent_aspirations }) {
    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Admin Dashboard</h2>
                    <p className="text-slate-400 text-sm mt-1">Gambaran umum sistem pengaduan sekolah.</p>
                </div>
            }
        >
            <Head title="Admin Dashboard" />

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Aspirasi" value={stats.total_aspirasi} icon="document" color="indigo" />
                <StatCard title="Total Siswa" value={stats.total_siswa} icon="users" color="teal" />
                <StatCard title="Total Guru" value={stats.total_guru} icon="academic" color="purple" />
                <StatCard title="Kategori" value={stats.total_categories} icon="folder" color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-bold text-white mb-6">Status Distribusi</h3>
                    <div className="space-y-4">
                        <StatusItem label="Pending" value={stats.pending} count={stats.total_aspirasi} color="bg-amber-500" />
                        <StatusItem label="Ongoing" value={stats.ongoing} count={stats.total_aspirasi} color="bg-blue-500" />
                        <StatusItem label="Completed" value={stats.completed} count={stats.total_aspirasi} color="bg-emerald-500" />
                    </div>
                </div>

                <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-white">Aspirasi Terbaru</h3>
                        <Link href={route('admin.aspirations.index')} className="text-indigo-400 text-xs font-bold hover:underline uppercase tracking-widest">Semua Aspirasi</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <tbody className="divide-y divide-white/5">
                                {recent_aspirations.map((item) => (
                                    <tr key={item.id} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="py-4">
                                            <div className="flex flex-col">
                                                <span className="text-white font-semibold text-sm">{item.user.name}</span>
                                                <span className="text-slate-500 text-[10px]">{item.category.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-4">
                                            <p className="text-slate-400 text-xs line-clamp-1">{item.description}</p>
                                        </td>
                                        <td className="py-4 text-right">
                                            <Link href={route('admin.aspirations.show', item.id)} className="text-indigo-400 text-xs font-bold">Detail</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function StatCard({ title, value, icon, color }) {
    const colorMap = {
        indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
        teal: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
        purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    };
    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
                <span className={`p-2 rounded-lg border ${colorMap[color]}`}>
                    {/* Simplified SVG placeholders */}
                    <div className="w-5 h-5 flex items-center justify-center font-bold text-[10px]">
                        {title.charAt(0)}
                    </div>
                </span>
                <span className="text-slate-600 font-bold text-[10px] uppercase tracking-widest">Live</span>
            </div>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">{title}</p>
            <p className="text-white text-3xl font-bold">{value}</p>
        </div>
    );
}

function StatusItem({ label, value, count, color }) {
    const percentage = count > 0 ? (value / count) * 100 : 0;
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-end">
                <span className="text-slate-300 text-sm font-medium">{label}</span>
                <span className="text-white font-bold">{value}</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden border border-white/5">
                <div className={`${color} h-full transition-all duration-1000`} style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
}
