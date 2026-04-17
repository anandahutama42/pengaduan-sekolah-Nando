import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Show({ aspiration }) {
    const statusForm = useForm({
        status: aspiration.status,
    });

    const feedbackForm = useForm({
        feedback: aspiration.feedback || '',
    });

    const progressForm = useForm({
        description: '',
    });

    const updateStatus = (e) => {
        e.preventDefault();
        statusForm.patch(route('admin.aspirations.status', aspiration.id));
    };

    const addFeedback = (e) => {
        e.preventDefault();
        feedbackForm.patch(route('admin.aspirations.feedback', aspiration.id));
    };

    const addProgress = (e) => {
        e.preventDefault();
        progressForm.post(route('admin.aspirations.progress', aspiration.id), {
            onSuccess: () => progressForm.reset(),
        });
    };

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
        <AdminLayout
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('admin.dashboard')} className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <div>
                        <div className="flex items-center gap-3">
                            <h2 className="text-3xl font-bold text-white tracking-tight">Detail Aspirasi</h2>
                            {statusBadge(aspiration.status)}
                        </div>
                        <p className="text-slate-400 text-sm mt-1">ID Pengaduan: #{aspiration.id.toString().padStart(5, '0')}</p>
                    </div>
                </div>
            }
        >
            <Head title={`Detail Aspirasi #${aspiration.id}`} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* User & Content Info */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/30 text-xl">
                                    {aspiration.user.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold text-lg">{aspiration.user.name}</h3>
                                    <p className="text-slate-500 text-sm italic">{aspiration.user.email}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Dikirim pada</p>
                                <p className="text-slate-300 text-sm">{new Date(aspiration.created_at).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">Kategori</h4>
                                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-sm font-medium">
                                    {aspiration.category.name}
                                </span>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">Isi Aspirasi</h4>
                                <div className="bg-slate-900/50 border border-white/5 rounded-xl p-6 text-slate-200 leading-relaxed text-lg italic">
                                    "{aspiration.description}"
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline / Progress */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Log Progres Perbaikan
                        </h3>
                        
                        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500/50 before:via-white/5 before:to-transparent">
                            {aspiration.progresses.length > 0 ? (
                                aspiration.progresses.map((progress) => (
                                    <div key={progress.id} className="relative flex items-start gap-8 ps-12">
                                        <div className="absolute left-0 w-10 h-10 rounded-full bg-slate-900 border border-indigo-500/50 flex items-center justify-center z-10">
                                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                                        </div>
                                        <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex-1">
                                            <p className="text-slate-200 text-sm leading-relaxed">{progress.description}</p>
                                            <p className="text-slate-600 text-[10px] uppercase font-bold tracking-widest mt-2">
                                                {new Date(progress.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-500 text-sm ps-12 italic">Belum ada progres perbaikan yang dicatat.</p>
                            )}
                        </div>

                        {/* Form Progres */}
                        <form onSubmit={addProgress} className="mt-12 ps-12 space-y-4">
                            <textarea
                                value={progressForm.description}
                                onChange={(e) => progressForm.setData('description', e.target.value)}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                                placeholder="Tambah update progres baru..."
                                rows="2"
                                required
                            />
                            <button
                                type="submit"
                                disabled={progressForm.processing}
                                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all disabled:opacity-50"
                            >
                                Update Progres
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right: Sidebar Actions */}
                <div className="space-y-8">
                    {/* Status Management */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                        <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Update Status</h4>
                        <form onSubmit={updateStatus} className="space-y-4">
                            <select
                                value={statusForm.status}
                                onChange={(e) => statusForm.setData('status', e.target.value)}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                            >
                                <option value="pending">Pending</option>
                                <option value="ongoing">Dalam Proses (Ongoing)</option>
                                <option value="completed">Selesai (Completed)</option>
                            </select>
                            <button
                                type="submit"
                                disabled={statusForm.processing}
                                className="w-full py-3 bg-white/10 border border-white/10 text-white rounded-xl hover:bg-white/20 transition-all font-bold text-sm"
                            >
                                Perbarui Status
                            </button>
                        </form>
                    </div>

                    {/* Admin Feedback */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                        <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Umpan Balik Admin</h4>
                        <form onSubmit={addFeedback} className="space-y-4">
                            <textarea
                                value={feedbackForm.feedback}
                                onChange={(e) => feedbackForm.setData('feedback', e.target.value)}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:ring-2 focus:ring-indigo-500/50"
                                placeholder="Berikan tanggapan resmi..."
                                rows="5"
                                required
                            />
                            <button
                                type="submit"
                                disabled={feedbackForm.processing}
                                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all font-bold text-sm shadow-lg shadow-indigo-600/20"
                            >
                                Kirim Umpan Balik
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
