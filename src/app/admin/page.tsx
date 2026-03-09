"use client";

import { adminApiFetch, resolveImageUrl } from "@/lib/api";
import { DashboardStats, Booking } from "@/types";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    TrendingUp,
    Users,
    Car as CarIcon,
    DollarSign,
    Calendar,
    MoreVertical,
    Plus,
    CalendarCheck,
    ArrowUpRight,
    ArrowDownRight,
    ShoppingBag,
    CreditCard,
    CheckCircle2,
    Clock,
    XCircle,
    Activity
} from "lucide-react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import Link from "next/link";

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await adminApiFetch('/stats');
                setStats(data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (isLoading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black uppercase text-xs tracking-widest text-gray-400">Syncing Intelligence...</p>
            </div>
        </div>
    );

    const recentBookings = stats?.recentBookings || [];

    // Fallback data for charts
    const bookingData = [
        { name: "Jan", bookings: 45 },
        { name: "Feb", bookings: 52 },
        { name: "Mar", bookings: 48 },
        { name: "Apr", bookings: 70 },
        { name: "May", bookings: 61 },
        { name: "Jun", bookings: 85 },
    ];

    const revenueData = [
        { name: "Jan", revenue: 12000 },
        { name: "Feb", revenue: 15000 },
        { name: "Mar", revenue: 18000 },
        { name: "Apr", revenue: 22000 },
        { name: "May", revenue: 20000 },
        { name: "Jun", revenue: 32000 },
    ];

    const categoryData = [
        { name: "SUV", value: 40, color: "#000000" },
        { name: "Sedan", value: 30, color: "#333333" },
        { name: "Electric", value: 15, color: "#eab308" },
        { name: "Van", value: 10, color: "#666666" },
        { name: "Hatchback", value: 5, color: "#999999" },
    ];

    return (
        <div className="space-y-6 sm:space-y-10">
            {/* Header with Quick Actions */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div>
                    <h2 className="text-3xl sm:text-4xl font-black text-black uppercase tracking-tighter">Dashboard Analytics</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Platform performance overview</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <Link href="/admin/add-car" className="flex-1 sm:flex-none">
                        <button className="w-full flex items-center justify-center gap-3 bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold uppercase text-[10px] sm:text-xs tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/10">
                            <Plus size={18} /> Add New Car
                        </button>
                    </Link>
                    <Link href="/admin/bookings" className="flex-1 sm:flex-none">
                        <button className="w-full flex items-center justify-center gap-3 bg-white border border-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold uppercase text-[10px] sm:text-xs tracking-widest hover:bg-gray-50 transition-all">
                            <ShoppingBag size={18} /> Bookings
                        </button>
                    </Link>
                    <Link href="/admin/cars" className="hidden sm:flex items-center gap-3 bg-white border border-gray-100 px-8 py-4 rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-gray-50 transition-all">
                        <Activity size={18} /> Manage Fleet
                    </Link>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <StatCard
                    label="Total Cars"
                    value={stats?.totalCars.toString() || "0"}
                    change="+0%"
                    isUp={true}
                    icon={<CarIcon size={20} />}
                    sparkData={[10, 15, 8, 20, 18, 25, 22]}
                />
                <StatCard
                    label="Total Bookings"
                    value={stats?.totalBookings.toString() || "0"}
                    change="+0%"
                    isUp={true}
                    icon={<CalendarCheck size={20} />}
                    sparkData={[20, 25, 45, 30, 50, 45, 60]}
                />
                <StatCard
                    label="Active Rentals"
                    value={recentBookings.filter(b => b.status === 'Confirmed').length.toString()}
                    change="+0%"
                    isUp={true}
                    icon={<Users size={20} />}
                    sparkData={[30, 40, 35, 50, 48, 60, 75]}
                />
                <StatCard
                    label="Total Revenue"
                    value={`₹${(stats?.totalRevenue || 0).toLocaleString('en-IN')}`}
                    change="+0%"
                    isUp={true}
                    icon={<DollarSign size={20} />}
                    sparkData={[80, 70, 90, 85, 95, 80, 75]}
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                {/* Bookings Overview */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-6 sm:p-10 border border-gray-100 shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between mb-8 sm:mb-10">
                        <h3 className="text-xl font-black uppercase tracking-tighter">Bookings Overview</h3>
                        <div className="hidden sm:flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-black" />
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Growth</span>
                        </div>
                    </div>
                    <div className="h-[250px] sm:h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={bookingData}>
                                <defs>
                                    <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#000000" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#000000" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#9ca3af' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#9ca3af' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '15px' }}
                                    itemStyle={{ fontSize: '12px', fontWeight: '900', textTransform: 'uppercase' }}
                                />
                                <Area type="monotone" dataKey="bookings" stroke="#000000" strokeWidth={3} fillOpacity={1} fill="url(#colorBookings)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-gray-100 shadow-sm flex flex-col items-center overflow-hidden">
                    <h3 className="text-xl font-black uppercase tracking-tighter w-full text-left mb-8 sm:mb-10">Cars by Category</h3>
                    <div className="h-[200px] sm:h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '15px', border: 'none' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full mt-6 sm:mt-10">
                        {categoryData.map((cat, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                                <span className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-widest truncate">{cat.name} ({cat.value}%)</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section: Table */}
            <div className="bg-white rounded-[2.5rem] sm:rounded-[3.5rem] p-6 sm:p-10 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-8 sm:mb-10">
                    <h3 className="text-xl font-black uppercase tracking-tighter">Recent Bookings</h3>
                    <Link href="/admin/bookings" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors underline underline-offset-4 decoration-2">View All</Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">
                                <th className="text-left pb-6">Customer</th>
                                <th className="text-left pb-6">Car Model</th>
                                <th className="text-left pb-6">Period</th>
                                <th className="text-left pb-6">Amount</th>
                                <th className="text-left pb-6">Payment</th>
                                <th className="text-right pb-6">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentBookings.map((booking: any) => (
                                <tr key={booking._id} className="group border-b border-gray-50 last:border-none">
                                    <td className="py-5 sm:py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center font-black text-xs text-gray-400 group-hover:bg-yellow-400 group-hover:text-black transition-all">
                                                {booking.customer.name[0]}
                                            </div>
                                            <span className="font-black uppercase text-xs tracking-tighter">{booking.customer.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-5 sm:py-6">
                                        <div className="flex items-center gap-3">
                                            {typeof booking.car === 'object' && booking.car.images?.[0] && (
                                                <div className="w-12 h-8 relative bg-gray-50 rounded-lg overflow-hidden">
                                                    <img
                                                        src={resolveImageUrl(booking.car.images[0])}
                                                        alt={booking.car.name}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                            )}
                                            <span className="font-bold text-xs uppercase tracking-tighter text-gray-500">
                                                {typeof booking.car === 'object' ? booking.car.name : 'Unknown Car'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-5 sm:py-6 text-xs font-medium text-gray-400">
                                        {new Date(booking.pickupDate).toLocaleDateString()} — {new Date(booking.returnDate).toLocaleDateString()}
                                    </td>
                                    <td className="py-5 sm:py-6 font-black text-sm">₹{booking.totalAmount.toLocaleString('en-IN')}</td>
                                    <td className="py-5 sm:py-6">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${booking.paymentStatus === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-yellow-50 text-yellow-600 border-yellow-100'
                                            }`}>
                                            {booking.paymentStatus}
                                        </span>
                                    </td>
                                    <td className="py-5 sm:py-6 text-right">
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${booking.status === 'Confirmed' ? 'bg-black text-white border-black' :
                                            booking.status === 'Completed' ? 'bg-gray-100 text-gray-400 border-gray-100' :
                                                'bg-blue-50 text-blue-600 border-blue-100'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Revenue Bar */}
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
                    <h3 className="text-xl font-black uppercase tracking-tighter">Monthly Revenue</h3>
                    <select className="bg-gray-50 border-none outline-none font-black uppercase text-[10px] tracking-widest px-4 py-2 rounded-xl self-start sm:self-auto">
                        <option>2024</option>
                        <option>2023</option>
                    </select>
                </div>
                <div className="h-[250px] sm:h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#9ca3af' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#9ca3af' }} />
                            <Tooltip cursor={{ fill: '#f8f9fa' }} contentStyle={{ borderRadius: '15px', border: 'none' }} />
                            <Bar dataKey="revenue" fill="#000000" radius={[10, 10, 0, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, change, isUp, icon, sparkData }: any) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden relative"
        >
            <div className="flex items-center justify-between mb-6 sm:mb-8">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black border border-gray-100">
                    {icon}
                </div>
                <div className={`flex items-center gap-1 font-black text-[10px] sm:text-xs ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                    {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                </div>
            </div>

            <p className="text-gray-400 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest mb-1">{label}</p>
            <h3 className="text-3xl sm:text-4xl font-black text-black tracking-tighter">{value}</h3>

            {/* Tiny Background Sparkline */}
            <div className="absolute bottom-0 left-0 right-0 h-14 sm:h-16 opacity-10 pointer-events-none">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sparkData.map((d: number) => ({ v: d }))}>
                        <Area type="monotone" dataKey="v" stroke="#000" fill="#000" strokeWidth={0} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
