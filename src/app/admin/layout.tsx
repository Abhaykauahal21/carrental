"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    Car as CarIcon,
    CalendarCheck,
    Users,
    TrendingUp,
    MoreVertical,
    Plus,
    ChevronRight,
    Search,
    Bell,
    Settings,
    Menu,
    X,
    LogOut
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ProtectedRoute from "@/components/admin/ProtectedRoute";
import { useAuth } from "@/hooks/useAuth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user, logout } = useAuth();

    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: "Dashboard", href: "/admin" },
        { icon: <CarIcon size={20} />, label: "Cars", href: "/admin/cars" },
        { icon: <Plus size={20} />, label: "Add New Car", href: "/admin/add-car" },
        { icon: <CalendarCheck size={20} />, label: "Bookings", href: "/admin/bookings" },
        { icon: <Users size={20} />, label: "Customers", href: "/admin/customers" },
        { icon: <Settings size={20} />, label: "Settings", href: "/admin/settings" },
    ];

    const SidebarContent = () => (
        <>
            <div className="mb-12">
                <Link href="/admin">
                    <h1 className="text-2xl font-black tracking-tighter uppercase italic">
                        Rental<span className="text-yellow-500">.</span>Admin
                    </h1>
                </Link>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsSidebarOpen(false)}
                        className={`flex items-center justify-between p-4 rounded-2xl font-bold uppercase text-xs tracking-widest transition-all
                            ${pathname === item.href
                                ? "bg-black text-white shadow-xl shadow-black/10"
                                : "text-gray-400 hover:text-black hover:bg-gray-50"
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            {item.icon}
                            {item.label}
                        </div>
                        {pathname === item.href && <ChevronRight size={14} />}
                    </Link>
                ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-gray-50 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center font-black text-black uppercase text-sm">
                        {user?.username?.[0] || 'A'}
                    </div>
                    <div>
                        <p className="font-bold text-sm truncate max-w-[120px]">{user?.username || 'Admin'}</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-tighter font-black">Super Admin</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center gap-3 p-4 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all"
                >
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </>
    );

    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-[#fcfaf7] flex flex-col lg:flex-row">
                {/* Desktop Sidebar */}
                <aside className="hidden lg:flex w-72 bg-white border-r border-gray-100 sticky top-0 h-screen flex-col p-8 z-50">
                    <SidebarContent />
                </aside>

                {/* Mobile Sidebar Drawer */}
                <AnimatePresence>
                    {isSidebarOpen && (
                        <>
                            {/* Overlay */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsSidebarOpen(false)}
                                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden"
                            />
                            {/* Drawer */}
                            <motion.aside
                                initial={{ x: "-100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "-100%" }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className="fixed inset-y-0 left-0 w-72 bg-white z-[70] flex flex-col p-8 lg:hidden shadow-2xl"
                            >
                                <button
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="absolute right-6 top-8 text-gray-400 hover:text-black"
                                >
                                    <X size={24} />
                                </button>
                                <SidebarContent />
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* Content Area */}
                <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
                    {/* Top Header */}
                    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-12 sticky top-0 z-40">
                        <div className="flex items-center gap-4 lg:gap-0">
                            {/* Hamburger */}
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="lg:hidden w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                            >
                                <Menu size={20} />
                            </button>

                            <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 w-64 xl:w-96">
                                <Search size={18} className="text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search everything..."
                                    className="bg-transparent border-none outline-none px-3 py-1 text-sm font-medium w-full"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4 lg:gap-8">
                            <button className="hidden sm:flex w-10 h-10 rounded-xl bg-gray-50 items-center justify-center text-gray-400 hover:text-black transition-colors relative">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-500 rounded-full border-2 border-white" />
                            </button>

                            <div className="flex items-center gap-3 lg:pl-8 lg:border-l lg:border-gray-100">
                                <div className="text-right hidden sm:block">
                                    <p className="text-[10px] font-black uppercase tracking-tighter leading-none">{user?.username || 'Admin'}</p>
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Administrator</p>
                                </div>
                                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-yellow-400 font-black shadow-lg shadow-black/10 uppercase text-xs">
                                    {user?.username?.[0] || 'A'}
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Main Dashboard Content */}
                    <main className="flex-1 p-4 sm:p-6 lg:p-12 overflow-x-hidden">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
