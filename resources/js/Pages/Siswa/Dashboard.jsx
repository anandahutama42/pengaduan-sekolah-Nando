import SiswaLayout from '@/Layouts/SiswaLayout';
import { Head, Link } from '@inertiajs/react';
import { Plus, MessageCircle, Clock, CheckCircle, Activity, Sparkles, HelpCircle, ChevronRight } from 'lucide-react';

export default function Dashboard({ stats, recent_aspirations }) {
    return (
        <SiswaLayout
            header={
                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full w-fit">
                            <Sparkles className="w-3 h-3 text-orange-400" />
                            <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">Siswa Dashboard</span>
                        </div>
                        <h2 className="text-5xl font-black text-white tracking-tighter leading-tight">
                            Halo, <br className="md:hidden" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500">Apa Kabarmu?</span>
                        </h2>
                        <p className="text-stone-500 text-lg font-medium max-w-lg">Kontribusikan suaramu untuk menciptakan lingkungan sekolah yang lebih baik.</p>
                    </div>
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-rose-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                        <Link
                            href={route('siswa.aspirations.create')}
                            className="relative flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-rose-600 text-white font-black rounded-3xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                            <Plus className="w-6 h-6" />
                            <span className="text-lg">Kirim Aspirasi Baru</span>
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard Siswa" />

            {/* BENTO METRICS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <MetricCard title="Total Kiriman" value={stats.total_sent} color="orange" icon={<MessageCircle className="w-4 h-4" />} />
                <MetricCard title="Menunggu" value={stats.pending} color="amber" icon={<Clock className="w-4 h-4" />} />
                <MetricCard title="Progres" value={stats.ongoing} color="rose" icon={<Activity className="w-4 h-4" />} />
                <MetricCard title="Selesai" value={stats.completed} color="stone" icon={<CheckCircle className="w-4 h-4" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* RECENT FEED */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-2xl font-black text-white tracking-tight">Milikmu <span className="text-orange-400">Baru-baru Ini</span></h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {recent_aspirations.length > 0 ? (
                            recent_aspirations.map((item) => (
                                <Link key={item.id} href={route('siswa.aspirations.show', item.id)} className="group">
                                    <div className="bg-white/[0.03] border border-white/5 rounded-[2.5rem] p-8 backdrop-blur-3xl hover:bg-white/[0.05] hover:border-orange-500/30 transition-all duration-500 relative overflow-hidden group/item">
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
                                            <div className="space-y-4 flex-1">
                                                <div className="flex items-center gap-3">
                                                    <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black text-stone-500 uppercase tracking-widest">{item.category.name}</span>
                                                    <span className="text-[10px] font-bold text-stone-600 uppercase tracking-widest">{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
                                                </div>
                                                <p className="text-white text-xl font-bold tracking-tight line-clamp-2 leading-snug">"{item.description}"</p>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <StatusBadge status={item.status} />
                                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-stone-600 group-hover:text-orange-400 group-hover:bg-orange-500/10 transition-all border border-white/5 group-hover:border-orange-500/20">
                                                    <ChevronRight className="w-6 h-6" />
                                                </div>
                                            </div>
                                        </div>
                                        {/* Accent line on hover */}
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="bg-white/[0.02] border border-dashed border-white/10 rounded-[2.5rem] p-20 text-center">
                                <Activity className="w-12 h-12 text-stone-800 mx-auto mb-6" />
                                <p className="text-stone-600 font-bold italic">Layar masih kosong, mulailah bersuara!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* SIDE INFO */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-gradient-to-br from-orange-600 to-rose-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-orange-500/20 group">
                        <div className="relative z-10">
                            <h4 className="text-2xl font-black mb-6 flex items-center gap-3 tracking-tight">
                                <HelpCircle className="w-6 h-6" />
                                Tips Jitu
                            </h4>
                            <div className="space-y-6">
                                <TipItem num="01" text="Gunakan bahasa yang sopan agar aspirasimu didengar dengan baik." />
                                <TipItem num="02" text="Sertakan detail yang jelas agar solusi bisa cepat ditemukan." />
                                <TipItem num="03" text="Pilih kategori yang tepat untuk respon yang lebih akurat." />
                            </div>
                        </div>
                        {/* Blob */}
                        <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                    </div>

                    <div className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-xl text-center flex flex-col items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center mb-6 border border-orange-500/20">
                            <MessageCircle className="w-8 h-8 text-orange-400" />
                        </div>
                        <p className="text-white text-xl font-black tracking-tight mb-2">Punya Saran Lain?</p>
                        <p className="text-stone-500 text-sm font-medium mb-8">Setiap ide kecilmu sangat berharga bagi kemajuan sekolah kita bersama.</p>
                        <Link href={route('siswa.aspirations.create')} className="text-orange-400 font-black uppercase text-xs tracking-widest hover:tracking-[0.2em] transition-all">Mulai Menulis &rarr;</Link>
                    </div>
                </div>
            </div>
        </SiswaLayout>
    );
}

function MetricCard({ title, value, color, icon }) {
    const colors = {
        orange: 'from-orange-500 to-amber-600 shadow-orange-500/10',
        amber: 'from-amber-400 to-orange-500 shadow-amber-500/10',
        rose: 'from-rose-500 to-rose-700 shadow-rose-500/10',
        stone: 'from-stone-800 to-stone-900 shadow-stone-800/10',
    };
    return (
        <div className="bg-white/[0.03] border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl hover:bg-white/[0.05] transition-all group">
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${colors[color]} flex items-center justify-center text-white mb-6 shadow-lg`}>
                {icon}
            </div>
            <p className="text-stone-500 font-black text-[10px] uppercase tracking-[0.2em] mb-1">{title}</p>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white tracking-tighter group-hover:text-orange-400 transition-colors">{value}</span>
            </div>
        </div>
    );
}

function TipItem({ num, text }) {
    return (
        <div className="flex gap-4">
            <span className="text-xs font-black text-white/40 tracking-widest leading-none mt-1">{num}</span>
            <p className="text-sm font-bold text-orange-50 leading-relaxed italic">"{text}"</p>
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
        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${styles[status]}`}>
            {status}
        </span>
    );
}
