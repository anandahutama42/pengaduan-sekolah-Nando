import SiswaLayout from '@/Layouts/SiswaLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ aspiration }) {
    const statusBadge = (status) => {
        const styles = {
            pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
            ongoing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
            completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        };
        return (
            <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${styles[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <SiswaLayout
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('siswa.dashboard')} className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <div>
                        <div className="flex items-center gap-3">
                            <h2 className="text-3xl font-bold text-white tracking-tight">Detail Aspirasi</h2>
                            {statusBadge(aspiration.status)}
                        </div>
                        <p className="text-slate-400 text-sm mt-1">Status terbaru per tanggal {new Date(aspiration.updated_at).toLocaleDateString('id-ID')}</p>
                    </div>
                </div>
            }
        >
            <Head title={`Detail Aspirasi #${aspiration.id}`} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Content & Progress */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                            <div>
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Kategori</h4>
                                <span className="text-white font-semibold text-lg">{aspiration.category.name}</span>
                            </div>
                            <div className="text-right">
                                <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Terdaftar pada</p>
                                <p className="text-slate-300 text-sm">{new Date(aspiration.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-white font-bold text-xl mb-4 italic leading-relaxed">
                                "{aspiration.description}"
                            </h3>
                        </div>
                    </div>

                    {/* Progress Timeline */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                             <span className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center">
                                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                             </span>
                            Progres Perbaikan
                        </h3>
                        
                        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-teal-500/50 before:via-white/5 before:to-transparent">
                            {aspiration.progresses.length > 0 ? (
                                aspiration.progresses.map((progress) => (
                                    <div key={progress.id} className="relative flex items-start gap-8 ps-12">
                                        <div className="absolute left-0 w-10 h-10 rounded-full bg-slate-900 border border-teal-500/50 flex items-center justify-center z-10">
                                            <div className="w-2 h-2 rounded-full bg-teal-500 shadow-lg shadow-teal-500/50"></div>
                                        </div>
                                        <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex-1">
                                            <p className="text-slate-200 text-sm leading-relaxed">{progress.description}</p>
                                            <p className="text-slate-600 text-[10px] uppercase font-bold tracking-widest mt-2">
                                                Diperbarui pada {new Date(progress.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-500 text-sm ps-12 italic">Sekolah sedang meninjau aspirasi Anda. Harap tunggu pembaruan selanjutnya.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right: Feedback */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-8">
                        <div className="bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border border-teal-500/30 rounded-2xl p-6 backdrop-blur-xl">
                            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                </svg>
                                Tanggapan Sekolah
                            </h4>
                            {aspiration.feedback ? (
                                <div className="text-slate-200 text-sm leading-relaxed bg-black/20 rounded-xl p-4 border border-white/5">
                                    {aspiration.feedback}
                                </div>
                            ) : (
                                <div className="text-slate-500 text-sm italic py-4">
                                    Belum ada tanggapan resmi dari pihak sekolah.
                                </div>
                            )}
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                            <p className="text-slate-500 text-xs mb-4">Butuh bantuan lain terkait aspirasi ini?</p>
                            <a href="#" className="text-teal-400 font-bold text-sm hover:underline">Kontak Admin Sekolah</a>
                        </div>
                    </div>
                </div>
            </div>
        </SiswaLayout>
    );
}
