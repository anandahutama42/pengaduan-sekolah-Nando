import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { LayoutDashboard, FolderTree, UserCircle, LogOut, Menu, X, ChevronRight } from 'lucide-react';

export default function AdminLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#0c0a09] text-stone-200 selection:bg-orange-500/30 font-sans overflow-x-hidden">
            {/* Immersive Sunset Background Effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-orange-600/10 blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-rose-500/10 blur-[130px] animate-pulse" style={{ animationDuration: '12s' }} />
                <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-amber-500/5 blur-[100px]" />
            </div>

            {/* Sidebar Desktop */}
            <aside className={`fixed left-0 top-0 h-full w-72 z-50 transition-transform duration-500 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} p-6`}>
                <div className="h-full w-full bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] flex flex-col shadow-2xl overflow-hidden shadow-orange-900/10 relative group">
                    {/* Sidebar Header */}
                    <div className="p-8 border-b border-white/5 relative z-10 text-center">
                        <Link href={route('admin.dashboard')} className="inline-flex flex-col items-center group">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-600 flex items-center justify-center shadow-2xl shadow-orange-500/40 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 ring-4 ring-white/5">
                                <span className="text-white font-black text-2xl tracking-tighter">AS</span>
                            </div>
                            <div className="mt-4">
                                <span className="block font-black text-xl text-white tracking-tight">AdminPanel</span>
                                <span className="block text-[10px] text-orange-400 font-bold uppercase tracking-[0.2em] mt-1">Sistem Aspirasi</span>
                            </div>
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-8 space-y-3 relative z-10 overflow-y-auto custom-scrollbar">
                        <SidebarLink href={route('admin.dashboard')} active={route().current('admin.dashboard')} icon={<LayoutDashboard className="w-5 h-5"/>} label="Statistik" />
                        <SidebarLink href={route('admin.categories.index')} active={route().current('admin.categories.*')} icon={<FolderTree className="w-5 h-5"/>} label="Kategori" />
                        <div className="pt-6 pb-2 px-4">
                            <span className="text-[10px] font-bold text-stone-500 uppercase tracking-[0.3em]">Pengaturan</span>
                        </div>
                        <SidebarLink href={route('profile.edit')} active={route().current('profile.edit')} icon={<UserCircle className="w-5 h-5"/>} label="Profil" />
                    </nav>

                    {/* Sidebar Footer */}
                    <div className="p-6 border-t border-white/5 relative z-10">
                        <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3 border border-white/5 mb-4 group/user">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-stone-800 to-stone-700 flex items-center justify-center border border-white/10 text-white font-bold">
                                {user.name.charAt(0)}
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-xs font-bold text-white truncate">{user.name}</p>
                                <p className="text-[10px] text-stone-500 truncate">Administrator</p>
                            </div>
                        </div>
                        <Link href={route('logout')} method="post" as="button" className="w-full py-3 px-4 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all border border-orange-500/20">
                            <LogOut className="w-4 h-4" />
                            Keluar
                        </Link>
                    </div>
                    
                    {/* Decorative glow inside sidebar */}
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-orange-600/10 blur-[60px] pointer-events-none"></div>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-40 bg-[#0c0a09]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold text-xs ring-2 ring-orange-500/20">AS</div>
                    <span className="font-black text-white tracking-tight">AdminPanel</span>
                </div>
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-stone-400 hover:text-white transition-colors">
                    {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </header>

            {/* Main Content Area */}
            <main className={`transition-all duration-500 ease-in-out lg:pl-72 min-h-screen relative z-10 flex flex-col`}>
                {/* Header Content */}
                <div className="px-6 lg:px-12 pt-8 lg:pt-12 pb-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-1">
                            {header}
                        </div>
                        <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-1.5 rounded-2xl backdrop-blur-md hidden md:flex">
                            <div className="px-4 py-2 bg-orange-500/10 text-orange-400 rounded-xl text-xs font-bold border border-orange-500/20">
                                {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Body */}
                <div className="flex-1 px-6 lg:px-12 py-6">
                    {children}
                </div>

                {/* Footer */}
                <footer className="px-6 lg:px-12 py-12 text-center">
                    <div className="max-w-7xl mx-auto border-t border-white/5 pt-8">
                        <p className="text-stone-600 text-xs font-bold uppercase tracking-[0.3em]">
                            &copy; {new Date().getFullYear()} <span className="text-stone-500">SuaraSiswa</span> &bull; Sunset Edition
                        </p>
                    </div>
                </footer>
            </main>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
            )}
            
            <style dangerouslySetInnerHTML={{ __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 107, 0, 0.3); }
            `}} />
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
                <span className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {icon}
                </span>
                <span className="font-bold text-sm tracking-tight">{label}</span>
            </div>
            {active && <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />}
        </Link>
    );
}
