import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { Users, FileText, Folder, CheckCircle, Clock, Activity, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function Dashboard({ stats, recent_aspirations }) {
    return (
        <AdminLayout
            header={
                <div className="space-y-1">
                    <h2 className="text-4xl font-black text-white tracking-tighter leading-none">
                        Statistik <span className="text-orange-500">Sistem</span>
                    </h2>
                    <p className="text-stone-500 text-sm font-bold tracking-tight uppercase">Overview Dashboard Administrasi</p>
                </div>
            }
        >
            <Head title="Admin Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {/* LARGE FEATURE CARD */}
                <div className="md:col-span-2 row-span-2 bg-gradient-to-br from-orange-500 to-rose-600 rounded-[2.5rem] p-8 relative overflow-hidden group shadow-2xl shadow-orange-500/20">
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                                <Activity className="text-white w-6 h-6" />
                            </div>
                            <h3 className="text-white text-2xl font-black tracking-tight mb-2">Performa Sistem</h3>
                            <p className="text-orange-100/70 text-sm font-medium leading-relaxed">Sistem saat ini melayani total <span className="text-white font-bold">{stats.total_aspirasi} aspirasi</span> dari seluruh siswa.</p>
                        </div>
                        <div className="mt-8">
                            <div className="flex items-baseline gap-2">
                                <span className="text-6xl font-black text-white tracking-tighter">{stats.total_aspirasi}</span>
                                <span className="text-orange-200 font-bold text-sm tracking-widest uppercase">Aspirasi</span>
                            </div>
                        </div>
                    </div>
                    {/* Decorative blobs */}
                    <div className="absolute top-[-10%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                    <div className="absolute bottom-[-5%] left-[-5%] w-32 h-32 bg-black/10 rounded-full blur-2xl"></div>
                </div>

                {/* SMALL METRIC CARDS */}
                <StatCard 
                    title="Total Siswa" 
                    value={stats.total_siswa} 
                    icon={<Users className="w-5 h-5" />} 
                    color="orange"
                    trend="+12%"
                />
                <StatCard 
                    title="Guru Aktif" 
                    value={stats.total_guru} 
                    icon={<TrendingUp className="w-5 h-5" />} 
                    color="amber"
                    trend="Aktif"
                />
                <StatCard 
                    title="Kategori" 
                    value={stats.total_categories} 
                    icon={<Folder className="w-5 h-5" />} 
                    color="rose"
                    trend="Update"
                />
                <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between hover:bg-white/[0.05] transition-all">
                    <div>
                        <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-1">Status Sistem</p>
                        <p className="text-white font-bold text-lg leading-tight tracking-tight">Semua Sistem Normal</p>
                    </div>
                    <div className="flex items-center gap-2 mt-4 text-emerald-400 text-xs font-bold">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                        Online
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                {/* Distribution Chart / Status Tiles */}
                <div className="lg:col-span-1 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group">
                    <h3 className="text-xl font-bold text-white tracking-tight mb-8">Distribusi <span className="text-orange-400">Status</span></h3>
                    <div className="space-y-6">
                        <StatusItem label="Menunggu (Pending)" value={stats.pending} count={stats.total_aspirasi} color="from-orange-400 to-amber-500" />
                        <StatusItem label="Proses (Ongoing)" value={stats.ongoing} count={stats.total_aspirasi} color="from-blue-400 to-indigo-500" />
                        <StatusItem label="Selesai (Completed)" value={stats.completed} count={stats.total_aspirasi} color="from-emerald-400 to-teal-500" />
                    </div>
                    <div className="mt-10 pt-8 border-t border-white/5">
                        <div className="p-4 rounded-2xl bg-orange-500/5 border border-orange-500/10">
                            <p className="text-orange-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Goal Mingguan</p>
                            <p className="text-stone-400 text-xs leading-relaxed">Selesaikan setidaknya <span className="text-white font-bold">80%</span> aspirasi mingguan untuk performa maksimal.</p>
                        </div>
                    </div>
                </div>

                {/* Activity Feed / Recent Aspirations */}
                <div className="lg:col-span-2 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 relative">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-bold text-white tracking-tight">Log <span className="text-rose-400">Aspirasi</span></h3>
                        <Link href={route('admin.aspirations.index')} className="text-[10px] font-black tracking-widest uppercase text-stone-500 hover:text-orange-400 transition-colors flex items-center gap-2">
                            Semua Data <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                    
                    <div className="space-y-4">
                        {recent_aspirations.map((item) => (
                            <Link key={item.id} href={route('admin.aspirations.show', item.id)} className="block group">
                                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 group-hover:bg-white/5 group-hover:border-white/10 transition-all duration-300">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-800 to-stone-900 border border-white/5 flex items-center justify-center text-white font-bold shadow-lg">
                                                {item.user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold tracking-tight group-hover:text-orange-400 transition-colors">{item.user.name}</h4>
                                                <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest">{item.category.name}</p>
                                            </div>
                                        </div>
                                        <div className="flex-1 md:px-8">
                                            <p className="text-stone-400 text-xs line-clamp-1 italic">"{item.description}"</p>
                                        </div>
                                        <div>
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border
                                                ${item.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                                  item.status === 'ongoing' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                                                  'bg-orange-500/10 text-orange-400 border-orange-500/20'}`}
                                            >
                                                {item.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function StatCard({ title, value, icon, color, trend }) {
    const colors = {
        orange: 'from-orange-400 to-orange-600 shadow-orange-500/20',
        amber: 'from-amber-400 to-amber-600 shadow-amber-500/20',
        rose: 'from-rose-400 to-rose-600 shadow-rose-500/20',
    };
    
    return (
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex flex-col justify-between hover:scale-[1.02] transition-all hover:border-white/20">
            <div className="flex justify-between items-start mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center text-white shadow-lg`}>
                    {icon}
                </div>
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{trend}</span>
            </div>
            <div>
                <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-1">{title}</p>
                <p className="text-white text-3xl font-black tracking-tighter">{value}</p>
            </div>
        </div>
    );
}

function StatusItem({ label, value, count, color }) {
    const percentage = count > 0 ? (value / count) * 100 : 0;
    return (
        <div className="group cursor-default">
            <div className="flex justify-between items-end mb-2">
                <span className="text-stone-400 text-[11px] font-bold uppercase tracking-wider">{label}</span>
                <span className="text-white font-black text-lg">{value}</span>
            </div>
            <div className="h-1.5 w-full bg-white/[0.05] rounded-full overflow-hidden border border-white/5">
                <div 
                    className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 group-hover:brightness-125`} 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}
