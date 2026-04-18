import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { LayoutDashboard, UserCircle, LogOut, Menu, X, ChevronRight } from 'lucide-react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#0c0a09] text-stone-200 selection:bg-orange-500/30 font-sans overflow-x-hidden">
            {/* Sunset Effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-orange-600/10 blur-[130px] animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-rose-500/10 blur-[120px]" />
            </div>

            {/* Sidebar */}
            <aside className={`fixed left-0 top-0 h-full w-72 z-50 transition-transform duration-500 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} p-6`}>
                <div className="h-full w-full bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] flex flex-col shadow-2xl overflow-hidden relative">
                    <div className="p-8 border-b border-white/5 text-center">
                        <Link href="/" className="inline-flex flex-col items-center group">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-600 flex items-center justify-center shadow-2xl shadow-orange-500/40 transition-all duration-500 ring-4 ring-white/5">
                                <span className="text-white font-black text-2xl tracking-tighter">SS</span>
                            </div>
                            <div className="mt-4">
                                <span className="block font-black text-xl text-white tracking-tight">SuaraSiswa</span>
                            </div>
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 py-8 space-y-3 overflow-y-auto custom-scrollbar">
                        <SidebarLink href={route('dashboard')} active={route().current('dashboard')} icon={<LayoutDashboard className="w-5 h-5"/>} label="Dashboard" />
                        <div className="pt-6 pb-2 px-4 italic text-stone-500 text-[10px] uppercase tracking-widest">Akun</div>
                        <SidebarLink href={route('profile.edit')} active={route().current('profile.edit')} icon={<UserCircle className="w-5 h-5"/>} label="Profil" />
                    </nav>

                    <div className="p-6 border-t border-white/5">
                        <Link href={route('logout')} method="post" as="button" className="w-full py-3 px-4 bg-orange-600/10 hover:bg-orange-600/20 text-orange-400 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all border border-orange-500/20">
                            <LogOut className="w-4 h-4" />
                            Keluar
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-40 bg-[#0c0a09]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white font-bold text-xs">SS</div>
                    <span className="font-black text-white tracking-tight">SuaraSiswa</span>
                </div>
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-stone-400">
                    {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </header>

            {/* Main Content */}
            <main className={`transition-all duration-500 lg:pl-72 min-h-screen relative z-10 flex flex-col`}>
                <div className="px-6 lg:px-12 pt-8 lg:pt-16 pb-6">
                    {header}
                </div>
                <div className="flex-1 px-6 lg:px-12 py-6">
                    {children}
                </div>
            </main>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
            )}
        </div>
    );
}

function SidebarLink({ href, active, icon, label }) {
    return (
        <Link 
            href={href} 
            className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group
                ${active 
                    ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-xl shadow-orange-500/20' 
                    : 'text-stone-400 hover:bg-white/5 hover:text-white'
                }`}
        >
            <div className="flex items-center gap-4">
                <span className="group-hover:scale-110 transition-transform">{icon}</span>
                <span className="font-bold text-sm tracking-tight">{label}</span>
            </div>
            {active && <ChevronRight className="w-4 h-4 opacity-50" />}
        </Link>
    );
}
