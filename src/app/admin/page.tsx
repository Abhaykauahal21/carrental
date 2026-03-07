"use client";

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
    LineChart,
    Line
} from "recharts";
import Link from "next/link";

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

const recentBookings = [
    { id: 1, customer: "Alexander Pierce", car: "Lamborghini Urus", pickup: "Oct 12", return: "Oct 15", amount: "$3,200", status: "Confirmed", payment: "Completed" },
    { id: 2, customer: "Elena Smith", car: "Porsche 911 GT3", pickup: "Oct 13", return: "Oct 14", amount: "$1,800", status: "Pending", payment: "Pending" },
    { id: 3, customer: "Marcus J.", car: "Tesla Model S", pickup: "Oct 14", return: "Oct 18", amount: "$2,400", status: "Confirmed", payment: "Completed" },
    { id: 4, customer: "Sarah Johnson", car: "Range Rover", pickup: "Oct 15", return: "Oct 22", amount: "$4,500", status: "Completed", payment: "Completed" },
];

const activityFeed = [
    { id: 1, type: "booking", text: "New booking created for Porsche 911", time: "2 mins ago" },
    { id: 2, type: "car", text: "New car added: Ferrari Roma 2024", time: "1 hour ago" },
    { id: 3, type: "confirm", text: "Booking #RT-9921 verified by admin", time: "3 hours ago" },
    { id: 4, type: "cancel", text: "Customer Sarah J. cancelled booking", time: "5 hours ago" },
];

export default function AdminDashboardPage() {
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
                    <button className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-white border border-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-bold uppercase text-[10px] sm:text-xs tracking-widest hover:bg-gray-50 transition-all">
                        <ShoppingBag size={18} /> Bookings
                    </button>
                    <button className="hidden sm:flex items-center gap-3 bg-white border border-gray-100 px-8 py-4 rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-gray-50 transition-all">
                        <Activity size={18} /> Manage Fleet
                    </button>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <StatCard
                    label="Total Cars"
                    value="42"
                    change="+5%"
                    isUp={true}
                    icon={<CarIcon size={20} />}
                    sparkData={[10, 15, 8, 20, 18, 25, 22]}
                />
                <StatCard
                    label="Total Bookings"
                    value="1,240"
                    change="+12%"
                    isUp={true}
                    icon={<CalendarCheck size={20} />}
                    sparkData={[20, 25, 45, 30, 50, 45, 60]}
                />
                <StatCard
                    label="Total Customers"
                    value="892"
                    change="+18%"
                    isUp={true}
                    icon={<Users size={20} />}
                    sparkData={[30, 40, 35, 50, 48, 60, 75]}
                />
                <StatCard
                    label="Total Revenue"
                    value="$124.5k"
                    change="-2%"
                    isUp={false}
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

            {/* Bottom Section: Table & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
                {/* Bookings - Responsive View */}
                <div className="lg:col-span-3 space-y-6 sm:space-y-8">
                    <div className="bg-white rounded-[2.5rem] sm:rounded-[3.5rem] p-6 sm:p-10 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-8 sm:mb-10">
                            <h3 className="text-xl font-black uppercase tracking-tighter">Recent Bookings</h3>
                            <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors underline underline-offset-4 decoration-2">View All</button>
                        </div>

                        {/* Desktop Table */}
                        <div className="hidden sm:block overflow-x-auto">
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
                                    {recentBookings.map((booking) => (
                                        <tr key={booking.id} className="group border-b border-gray-50 last:border-none">
                                            <td className="py-5 sm:py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center font-black text-xs text-gray-400 group-hover:bg-yellow-400 group-hover:text-black transition-all">
                                                        {booking.customer[0]}
                                                    </div>
                                                    <span className="font-black uppercase text-xs tracking-tighter">{booking.customer}</span>
                                                </div>
                                            </td>
                                            <td className="py-5 sm:py-6 font-bold text-xs uppercase tracking-tighter text-gray-500">{booking.car}</td>
                                            <td className="py-5 sm:py-6 text-xs font-medium text-gray-400">{booking.pickup} — {booking.return}</td>
                                            <td className="py-5 sm:py-6 font-black text-sm">{booking.amount}</td>
                                            <td className="py-5 sm:py-6">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${booking.payment === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-yellow-50 text-yellow-600 border-yellow-100'
                                                    }`}>
                                                    {booking.payment}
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

                        {/* Mobile Stacked View */}
                        <div className="sm:hidden space-y-4">
                            {recentBookings.map((booking) => (
                                <div key={booking.id} className="bg-gray-50 p-5 rounded-[2rem] border border-gray-100 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-xs text-black shadow-sm">
                                                {booking.customer[0]}
                                            </div>
                                            <span className="font-black uppercase text-xs tracking-tighter">{booking.customer}</span>
                                        </div>
                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border bg-black text-white border-black`}>
                                            {booking.status}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Model</p>
                                            <p className="font-black text-xs uppercase tracking-tighter mt-1">{booking.car}</p>
                                            <p className="text-[10px] font-medium text-gray-400 mt-1">{booking.pickup} — {booking.return}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Amount</p>
                                            <p className="font-black text-sm mt-1">{booking.amount}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Revenue Bar - Now part of grid or stack */}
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

                {/* Activity Feed */}
                <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-gray-100 shadow-sm flex flex-col h-fit">
                    <h3 className="text-xl font-black uppercase tracking-tighter mb-8 flex items-center gap-2">
                        <Activity size={20} className="text-yellow-500" /> Recent Activity
                    </h3>
                    <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-50">
                        {activityFeed.map((activity) => (
                            <div key={activity.id} className="relative pl-10">
                                <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center shadow-sm ${activity.type === 'booking' ? 'bg-black text-white' :
                                        activity.type === 'car' ? 'bg-yellow-400 text-black' :
                                            activity.type === 'confirm' ? 'bg-green-500 text-white' :
                                                'bg-red-500 text-white'
                                    }`}>
                                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                </div>
                                <p className="text-[11px] font-bold text-black uppercase tracking-tighter leading-relaxed">
                                    {activity.text}
                                </p>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                                    {activity.time}
                                </p>
                            </div>
                        ))}
                    </div>
                    <button className="w-full py-4 mt-10 bg-gray-50 border border-gray-100 rounded-2xl font-black uppercase text-[10px] tracking-widest text-gray-400 hover:text-black transition-all">
                        View Log Feed
                    </button>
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
