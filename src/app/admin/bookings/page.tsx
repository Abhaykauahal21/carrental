"use client";

import { motion } from "framer-motion";
import { Search, Calendar, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";

import { useState, useEffect } from "react";
import { adminApiFetch, resolveImageUrl } from "@/lib/api";
import { Booking } from "@/types";

export default function AdminBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchBookings = async () => {
        try {
            const data = await adminApiFetch('/bookings');
            setBookings(data);
        } catch (error) {
            console.error('Failed to fetch bookings:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const filteredBookings = bookings.filter(booking =>
        booking.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (typeof booking.car === 'object' && booking.car.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        booking._id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (isLoading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black uppercase text-xs tracking-widest text-gray-400">Loading Reservations...</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-black text-black uppercase tracking-tighter">Reservations</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Track all active and upcoming rentals</p>
                </div>
                <div className="bg-white px-6 py-3 rounded-2xl border border-gray-100 flex items-center gap-3 w-full md:w-80">
                    <Search size={18} className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search bookings..."
                        className="bg-transparent border-none outline-none font-bold text-sm w-full"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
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
                        {filteredBookings.map((booking, i) => (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                key={booking._id}
                                className="group hover:bg-gray-50/50 transition-colors"
                            >
                                <td className="px-8 py-6 font-bold text-gray-400 text-xs">#{booking._id.slice(-6).toUpperCase()}</td>
                                <td className="px-8 py-6 font-black uppercase text-sm">{booking.customer.name}</td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-3">
                                        {typeof booking.car === 'object' && booking.car.images?.[0] && (
                                            <div className="w-10 h-6 relative bg-gray-50 rounded-lg overflow-hidden">
                                                <img src={resolveImageUrl(booking.car.images[0])} alt="" className="w-full h-full object-contain" />
                                            </div>
                                        )}
                                        <span className="font-bold text-sm">{typeof booking.car === 'object' ? booking.car.name : 'Unknown'}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex flex-col gap-1 text-[10px] font-bold text-gray-400">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={12} /> {new Date(booking.pickupDate).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-1 pl-4">
                                            to {new Date(booking.returnDate).toLocaleDateString()}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 font-black text-sm">₹{booking.totalAmount.toLocaleString('en-IN')}</td>
                                <td className="px-8 py-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${booking.status === 'Pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                        booking.status === 'Confirmed' ? 'bg-black text-white border-black' :
                                            'bg-green-50 text-green-600 border-green-100'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <Link href={`/admin/bookings/${booking._id}`}>
                                        <button className="p-3 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-black hover:scale-105 transition-all">
                                            <ExternalLink size={16} />
                                        </button>
                                    </Link>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
