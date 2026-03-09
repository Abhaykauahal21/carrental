"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { MoreVertical, Edit2, Trash2, Search, Plus } from "lucide-react";
import { apiFetch, adminApiFetch, resolveImageUrl } from "@/lib/api";
import { Car } from "@/types";
import Link from "next/link";

export default function AdminCarsPage() {
    const [cars, setCars] = useState<Car[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchCars = async () => {
        try {
            const data = await apiFetch('/cars');
            setCars(data);
        } catch (error) {
            console.error('Failed to fetch cars:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this car?")) return;

        try {
            await adminApiFetch(`/cars/${id}`, { method: 'DELETE' });
            setCars(cars.filter(car => car._id !== id));
        } catch (error) {
            console.error('Delete failed:', error);
            alert('Failed to delete car');
        }
    };

    const filteredCars = cars.filter(car =>
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (isLoading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black uppercase text-xs tracking-widest text-gray-400">Loading Fleet...</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-black text-black uppercase tracking-tighter">Car Inventory</h2>
                    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-1">Manage your fleet details</p>
                </div>
                <div className="flex gap-4">
                    <div className="bg-white px-6 py-3 rounded-2xl border border-gray-100 flex items-center gap-3">
                        <Search size={18} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search inventory..."
                            className="bg-transparent border-none outline-none font-bold text-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Link href="/admin/add-car">
                        <button className="bg-black text-white px-6 py-3 rounded-2xl font-bold uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/10 flex items-center gap-2">
                            <Plus size={16} /> Add Car
                        </button>
                    </Link>
                </div>
            </header>

            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50">
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Car Details</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Category</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Pricing</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">Status</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredCars.map((car, i) => (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                key={car._id}
                                className="group hover:bg-gray-50/50 transition-colors"
                            >
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-20 h-12 relative bg-gray-50 rounded-xl overflow-hidden p-2">
                                            <img src={resolveImageUrl(car.images[0])} alt={car.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <p className="font-black uppercase text-sm tracking-tighter">{car.name}</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{car.brand}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="px-4 py-1.5 bg-gray-100 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500">
                                        {car.category}
                                    </span>
                                </td>
                                <td className="px-8 py-6 font-black text-sm">₹{car.pricePerDay.toLocaleString('en-IN')}<span className="text-[10px] text-gray-400">/day</span></td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${car.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${car.isAvailable ? 'text-green-600' : 'text-red-600'}`}>
                                            {car.isAvailable ? 'Available' : 'Booked'}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Link href={`/admin/cars/edit/${car._id}`}>
                                            <button className="p-3 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-black">
                                                <Edit2 size={16} />
                                            </button>
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(car._id)}
                                            className="p-3 bg-white shadow-sm border border-gray-100 rounded-xl text-gray-400 hover:text-red-500"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
