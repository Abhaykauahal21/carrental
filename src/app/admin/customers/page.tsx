"use client";

import { motion } from "framer-motion";
import { Search, UserPlus, Mail, Phone, MoreHorizontal } from "lucide-react";

export default function AdminCustomersPage() {
    const customers = [
        { id: 1, name: "John Smith", email: "john@example.com", phone: "+1 234 567 890", totalRentals: 12, status: "Active" },
        { id: 2, name: "Sarah Lee", email: "sarah@example.com", phone: "+1 987 654 321", totalRentals: 5, status: "New" },
        { id: 3, name: "Mike Ross", email: "mike@example.com", phone: "+1 555 010 999", totalRentals: 8, status: "Active" },
    ];

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-black text-black uppercase tracking-tighter">Customer Base</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Manage your elite clientele</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-white px-6 py-3 rounded-2xl border border-gray-100 flex items-center gap-3 w-full md:w-80">
                        <Search size={18} className="text-gray-400" />
                        <input type="text" placeholder="Search customers..." className="bg-transparent border-none outline-none font-bold text-sm" />
                    </div>
                    <button className="bg-black text-white px-6 py-3 rounded-2xl font-bold uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/10 flex items-center gap-2">
                        <UserPlus size={16} /> Add New
                    </button>
                </div>
            </header>

            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50">
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Customer</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Contact</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Rentals</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Status</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {customers.map((customer, i) => (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                key={customer.id}
                                className="group hover:bg-gray-50/50 transition-colors"
                            >
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-black text-black">
                                            {customer.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="font-black uppercase text-sm tracking-tighter">{customer.name}</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">ID: #CS-00{customer.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                                            <Mail size={12} className="text-gray-300" /> {customer.email}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                                            <Phone size={12} className="text-gray-300" /> {customer.phone}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 font-black text-sm">{customer.totalRentals}</td>
                                <td className="px-8 py-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${customer.status === 'Active' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                                        }`}>
                                        {customer.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button className="p-3 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-black">
                                        <MoreHorizontal size={16} />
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
