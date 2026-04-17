import SiswaLayout from '@/Layouts/SiswaLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ stats, recent_aspirations }) {
    return (
        <SiswaLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Halo, Apa Kabarmu?</h2>
                        <p className="text-slate-400 text-sm mt-1">Pantau suara dan kontribusimu untuk sekolah.</p>
                    </div>
                    <div>
                        <Link
                            href={route('siswa.aspirations.create')}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-teal-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Kirim Aspirasi Baru
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard Siswa" />

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <MetricCard title="Total Kiriman" value={stats.total_sent} label="Aspirasi" color="teal" />
                <MetricCard title="Ditinjau" value={stats.pending} label="Dalam Antrean" color="amber" />
                <MetricCard title="Progres" value={stats.ongoing} label="Pengerjaan" color="blue" />
                <MetricCard title="Selesai" value={stats.completed} label="Teratasi" color="emerald" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Recent Aspirations List */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-white tracking-tight">Aspirasi Terakhirmu</h3>
                    </div>

                    <div className="space-y-4">
                        {recent_aspirations.length > 0 ? (
                            recent_aspirations.map((item) => (
                                <Link key={item.id} href={route('siswa.aspirations.show', item.id)} className="block group">
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:bg-white/10 hover:border-teal-500/30 transition-all flex justify-between items-center group-hover:px-8 group-hover:py-7 group-hover:-mx-2">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3">
                                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.category.name}</span>
                                                <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{new Date(item.created_at).toLocaleDateString('id-ID')}</span>
                                            </div>
                                            <p className="text-white font-medium line-clamp-1 italic italic">"{item.description}"</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <StatusBadge status={item.status} />
                                            <svg className="w-5 h-5 text-slate-600 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="bg-white/5 border border-white/5 rounded-2xl p-12 text-center">
                                <p className="text-slate-500 italic">Belum ada aspirasi yang kamu kirimkan.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Info Sidebar */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8 backdrop-blur-xl">
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Tips Mengirim Aspirasi
                        </h4>
                        <ul className="space-y-4">
                             <li className="flex gap-3 text-sm text-slate-400">
                                <span className="text-indigo-400 font-bold">1.</span>
                                <span>Gunakan bahasa yang sopan dan jelas agar mudah dimengerti.</span>
                             </li>
                             <li className="flex gap-3 text-sm text-slate-400">
                                <span className="text-indigo-400 font-bold">2.</span>
                                <span>Pilih kategori yang paling sesuai dengan topik yang kamu sampaikan.</span>
                             </li>
                             <li className="flex gap-3 text-sm text-slate-400">
                                <span className="text-indigo-400 font-bold">3.</span>
                                <span>Aspirasi yang membangun akan membantu sekolah jadi lebih baik.</span>
                             </li>
                        </ul>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl text-center">
                        <p className="text-white text-lg font-bold mb-2">Punya Saran Lain?</p>
                        <p className="text-slate-500 text-sm mb-6">Kamu bisa mengirimkan lebih dari satu aspirasi kapan saja.</p>
                        <Link href={route('siswa.aspirations.create')} className="text-teal-400 font-bold hover:underline">Mulai Menulis Suaramu &rarr;</Link>
                    </div>
                </div>
            </div>
        </SiswaLayout>
    );
}

function MetricCard({ title, value, label, color }) {
    const colors = {
        teal: 'from-teal-500 to-emerald-600 shadow-teal-500/20 text-teal-400',
        amber: 'from-amber-400 to-orange-500 shadow-amber-500/20 text-amber-400',
        blue: 'from-blue-500 to-indigo-600 shadow-blue-500/20 text-blue-400',
        emerald: 'from-emerald-500 to-teal-600 shadow-emerald-500/20 text-emerald-400',
    };
    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${colors[color].split(' shadow-')[0]}`}></div>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em] mb-4">{title}</p>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">{value}</span>
                <span className="text-slate-500 text-xs font-medium">{label}</span>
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
