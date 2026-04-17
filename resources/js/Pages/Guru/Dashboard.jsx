import AdminLayout from '@/Layouts/AdminLayout'; // Reusing layout for consistency
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ stats, recent_aspirations }) {
    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight text-teal-400">Guru Dashboard</h2>
                    <p className="text-slate-400 text-sm mt-1">Pantau aspirasi siswa untuk sekolah yang lebih baik.</p>
                </div>
            }
        >
            <Head title="Guru Dashboard" />

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Aspirasi" value={stats.total_aspirasi} icon="document" color="teal" />
                <StatCard title="Pending" value={stats.pending} icon="clock" color="amber" />
                <StatCard title="Proses" value={stats.ongoing} icon="refresh" color="indigo" />
                <StatCard title="Kategori" value={stats.categories} icon="folder" color="purple" />
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-white">Update Aspirasi Terbaru</h3>
                    <Link href={route('guru.aspirations.index')} className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 transition-all uppercase tracking-widest">Lihat Seluruhnya</Link>
                 </div>
                 
                 <div className="space-y-4">
                     {recent_aspirations.map((item) => (
                         <div key={item.id} className="group relative bg-slate-900/50 border border-white/5 p-6 rounded-2xl hover:border-teal-500/30 transition-all">
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                 <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 font-bold border border-teal-500/20">
                                         {item.user.name.charAt(0)}
                                     </div>
                                     <div>
                                         <h4 className="text-white font-semibold">{item.user.name}</h4>
                                         <p className="text-slate-500 text-xs">{item.category.name} • {new Date(item.created_at).toLocaleDateString('id-ID')}</p>
                                     </div>
                                 </div>
                                 
                                 <div className="flex-1 px-0 md:px-8">
                                     <p className="text-slate-400 text-sm italic line-clamp-1 italic">"{item.description}"</p>
                                 </div>

                                 <div className="flex items-center gap-4">
                                     <StatusBadge status={item.status} />
                                     <Link href={route('guru.aspirations.show', item.id)} className="p-2 bg-teal-500/10 text-teal-400 rounded-lg hover:bg-teal-500 hover:text-white transition-all">
                                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                         </svg>
                                     </Link>
                                 </div>
                             </div>
                         </div>
                     ))}
                 </div>
            </div>
        </AdminLayout>
    );
}

function StatCard({ title, value, color }) {
    const colorMap = {
        indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
        teal: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
        purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    };
    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-1">{title}</p>
            <p className={`text-2xl font-bold ${colorMap[color].split(' ')[0]}`}>{value}</p>
            <div className={`mt-4 h-1 w-full rounded-full ${colorMap[color].split(' ')[1]} overflow-hidden`}>
                <div className={`h-full ${colorMap[color].replace('text-', 'bg-').split(' ')[0]} w-2/3`}></div>
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
        ongoing: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    };
    return (
        <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${styles[status]}`}>
            {status}
        </span>
    );
}
