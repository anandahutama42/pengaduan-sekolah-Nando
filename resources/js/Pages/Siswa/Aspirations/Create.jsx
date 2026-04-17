import SiswaLayout from '@/Layouts/SiswaLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ categories }) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        description: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('siswa.aspirations.store'));
    };

    return (
        <SiswaLayout
            header={
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Kirim Aspirasi</h2>
                    <p className="text-slate-400 text-sm mt-1">Suarakan pikiranmu untuk sekolah yang lebih baik.</p>
                </div>
            }
        >
            <Head title="Kirim Aspirasi" />

            <div className="max-w-2xl mx-auto">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Pilih Kategori</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setData('category_id', cat.id)}
                                        className={`p-4 rounded-xl border text-sm font-medium transition-all text-left ${
                                            data.category_id === cat.id
                                                ? 'bg-teal-500/20 border-teal-500 text-white shadow-lg shadow-teal-500/10'
                                                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:border-white/20'
                                        }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                            {errors.category_id && <p className="mt-2 text-sm text-red-400">{errors.category_id}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Deskripsi Aspirasi / Pengaduan</label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl px-6 py-5 text-white text-lg focus:ring-2 focus:ring-teal-500/50 min-h-[200px] transition-all"
                                placeholder="Jelaskan secara detail aspirasi atau keluhanmu di sini..."
                                required
                            />
                            {errors.description && <p className="mt-2 text-sm text-red-400">{errors.description}</p>}
                        </div>

                        <div className="pt-4 flex items-center justify-between gap-4">
                            <Link href={route('siswa.dashboard')} className="text-slate-500 hover:text-white transition-colors font-medium">
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing || !data.category_id || !data.description}
                                className="px-10 py-4 bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-teal-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
                            >
                                Kirim Sekarang
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </SiswaLayout>
    );
}
