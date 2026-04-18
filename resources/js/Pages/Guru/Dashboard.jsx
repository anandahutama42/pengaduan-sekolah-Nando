import AdminLayout from '@/Layouts/AdminLayout'; 
import { Head, Link } from '@inertiajs/react';
import { MessageSquare, Clock, CheckCircle, FolderIcon, ArrowRight, User } from 'lucide-react';

export default function Dashboard({ stats, recent_aspirations }) {
    return (
        <AdminLayout
            header={
                <div className="space-y-1">
                    <h2 className="text-4xl font-black text-white tracking-tighter leading-none">
                        Halo, <span className="text-orange-500 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">Bapak/Ibu Guru</span>
                    </h2>
                    <p className="text-stone-500 text-sm font-bold tracking-tight uppercase">Dashboard Pantauan Aspirasi Siswa</p>
                </div>
            }
        >
            <Head title="Guru Dashboard" />

            {/* QUICK METRICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <MiniStatCard title="Total Aspirasi" value={stats.total_aspirasi} color="orange" icon={<MessageSquare className="w-4 h-4" />} />
                <MiniStatCard title="Menunggu" value={stats.pending} color="amber" icon={<Clock className="w-4 h-4" />} />
                <MiniStatCard title="Dalam Proses" value={stats.ongoing} color="rose" icon={<ActivityIcon className="w-4 h-4" />} />
                <MiniStatCard title="Kategori" value={stats.categories} color="stone" icon={<FolderIcon className="w-4 h-4" />} />
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 relative overflow-hidden group">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 relative z-10">
                    <div>
                        <h3 className="text-2xl font-black text-white tracking-tight">Timeline <span className="text-orange-400">Aspirasi Terbaru</span></h3>
                        <p className="text-stone-500 text-sm font-medium mt-1">Interaksi terakhir dari para siswa.</p>
                    </div>
                    <Link href={route('guru.aspirations.index')} className="px-8 py-3 bg-orange-500/10 border border-orange-500/20 rounded-2xl text-orange-400 text-xs font-black uppercase tracking-widest hover:bg-orange-500/20 transition-all flex items-center gap-3">
                        Buka Semua <ArrowRight className="w-4 h-4" />
                    </Link>
                 </div>
                 
                 <div className="space-y-6 relative z-10">
                     {recent_aspirations.map((item, idx) => (
                         <div key={item.id} className="group/item relative">
                              {/* Horizontal link line for visual vertical timeline feel */}
                             {idx !== recent_aspirations.length - 1 && (
                                 <div className="absolute left-[2.45rem] top-16 bottom-[-1.5rem] w-0.5 bg-gradient-to-b from-white/10 to-transparent"></div>
                             )}
                             
                             <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] hover:bg-white/[0.05] hover:border-orange-500/30 transition-all duration-500 shadow-xl hover:shadow-orange-900/10">
                                 <div className="flex flex-col md:flex-row justify-between gap-6">
                                     <div className="flex items-start gap-6">
                                         <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-stone-800 to-stone-900 flex items-center justify-center text-white ring-4 ring-white/5 group-hover/item:ring-orange-500/20 transition-all shadow-inner">
                                             <div className="flex flex-col items-center">
                                                <span className="text-2xl font-black">{item.user.name.charAt(0)}</span>
                                                <div className="w-4 h-0.5 bg-orange-500 rounded-full mt-1"></div>
                                             </div>
                                         </div>
                                         <div className="space-y-1">
                                             <div className="flex items-center gap-3">
                                                 <h4 className="text-white text-xl font-bold tracking-tight">{item.user.name}</h4>
                                                 <StatusBadge status={item.status} />
                                             </div>
                                             <p className="text-orange-400 text-[10px] font-black uppercase tracking-widest">{item.category.name} &bull; {new Date(item.created_at).toLocaleDateString('id-ID', { month: 'long', day: 'numeric' })}</p>
                                             <div className="pt-4 max-w-2xl">
                                                 <p className="text-stone-400 text-md font-medium leading-relaxed italic">"{item.description}"</p>
                                             </div>
                                         </div>
                                     </div>
                                     
                                     <div className="flex items-end md:items-center">
                                         <Link href={route('guru.aspirations.show', item.id)} className="w-full md:w-auto px-6 py-4 bg-white/5 rounded-2xl flex items-center justify-center gap-3 text-white hover:bg-orange-600 transition-all group/btn shadow-lg">
                                             <span className="text-sm font-bold">Respon</span>
                                             <ChevronIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                         </Link>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     ))}
                 </div>

                 {/* Decorative element */}
                 <div className="absolute top-1/2 right-[-10%] w-96 h-96 bg-orange-600/5 rounded-full blur-[120px] pointer-events-none"></div>
            </div>
        </AdminLayout>
    );
}

function MiniStatCard({ title, value, color, icon }) {
    const colors = {
        orange: 'bg-orange-500/20 text-orange-400 border-orange-500/20',
        amber: 'bg-amber-500/20 text-amber-400 border-amber-500/20',
        rose: 'bg-rose-500/20 text-rose-400 border-rose-500/20',
        stone: 'bg-white/5 text-stone-400 border-white/10',
    };
    return (
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] hover:bg-white/[0.05] transition-all group">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-6 border ${colors[color]}`}>
                {icon}
            </div>
            <p className="text-stone-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{title}</p>
            <p className="text-white text-3xl font-black tracking-tighter group-hover:text-orange-400 transition-colors uppercase">{value}</p>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        pending: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
        ongoing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    };
    return (
        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${styles[status]}`}>
            {status}
        </span>
    );
}

function ActivityIcon({ className }) {
    return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
}

function ChevronIcon({ className }) {
    return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>;
}
