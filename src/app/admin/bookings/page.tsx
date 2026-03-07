"use client";

import { motion } from "framer-motion";
import { Search, Calendar, MapPin, ExternalLink } from "lucide-react";

export default function AdminBookingsPage() {
    const bookings = [
        { id: "#RT-992104", customer: "John Smith", car: "Porsche 911", date: "Oct 16 - 18", status: "Confirmed", amount: "$685.00" },
        { id: "#RT-992105", customer: "Sarah Lee", car: "Lamborghini Urus", date: "Oct 20 - 22", status: "Pending", amount: "$495.00" },
        { id: "#RT-992106", customer: "Mike Ross", car: "Range Rover", date: "Oct 15 - 19", status: "Active", amount: "$920.00" },
        { id: "#RT-992107", customer: "Emma Stone", car: "Tesla Model S", date: "Oct 24 - 26", status: "Confirmed", amount: "$545.00" },
    ];

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-black text-black uppercase tracking-tighter">Reservations</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Track all active and upcoming rentals</p>
                </div>
                <div className="bg-white px-6 py-3 rounded-2xl border border-gray-100 flex items-center gap-3 w-full md:w-80">
                    <Search size={18} className="text-gray-400" />
                    <input type="text" placeholder="Search bookings..." className="bg-transparent border-none outline-none font-bold text-sm w-full" />
                </div>
            </header>

            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50">
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Booking ID</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Customer</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Vehicle</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Dates</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Amount</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Status</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50 text-right">View</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {bookings.map((booking, i) => (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                key={booking.id}
                                className="group hover:bg-gray-50/50 transition-colors"
                            >
                                <td className="px-8 py-6 font-bold text-gray-400 text-xs">{booking.id}</td>
                                <td className="px-8 py-6 font-black uppercase text-sm">{booking.customer}</td>
                                <td className="px-8 py-6 font-bold text-sm">{booking.car}</td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                                        <Calendar size={14} /> {booking.date}
                                    </div>
                                </td>
                                <td className="px-8 py-6 font-black text-sm">{booking.amount}</td>
                                <td className="px-8 py-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${booking.status === 'Pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                            booking.status === 'Active' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                'bg-green-50 text-green-600 border-green-100'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="p-3 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-black hover:scale-105 transition-all">
                                        <ExternalLink size={16} />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
