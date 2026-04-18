import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-4xl font-black text-white tracking-tighter leading-none">
                    Dashboard <span className="text-orange-500">Utama</span>
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-2xl relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none"></div>
                        <div className="p-16 text-center relative z-10">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-400 to-rose-600 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-orange-500/40 transform group-hover:rotate-6 transition-transform">
                                <Sparkles className="text-white w-10 h-10" />
                            </div>
                            <h3 className="text-3xl font-black text-white tracking-tight mb-4">Selamat Datang Kembali!</h3>
                            <p className="max-w-md mx-auto text-stone-500 text-lg font-medium leading-relaxed mb-10">
                                Kamu telah berhasil masuk ke sistem <span className="text-orange-400 font-bold">SuaraSiswa</span>. Silakan pilih menu di samping untuk mulai berinteraksi.
                            </p>
                            <Link 
                                href="/"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all group/btn"
                            >
                                Kembali ke Beranda
                                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
