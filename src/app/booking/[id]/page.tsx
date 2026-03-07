"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { cars } from "@/data/cars";
import Image from "next/image";
import { Calendar, MapPin, User, Phone, FileText, ArrowRight, ChevronLeft } from "lucide-react";
import { useState } from "react";

export default function BookingPage() {
    const params = useParams();
    const router = useRouter();
    const carId = params.id as string;
    const car = cars.find(c => c.id === carId) || cars[0];

    const [step, setStep] = useState(1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/booking-summary?id=${car.id}`);
    };

    return (
        <main className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-10 hover:text-black transition-colors"
                >
                    <ChevronLeft size={14} /> Back to details
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Left Side: Car Info */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-gray-100 sticky top-32"
                        >
                            <span className="text-yellow-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-2 block">Booking Request</span>
                            <h1 className="text-4xl font-black text-black uppercase tracking-tighter mb-6">{car.name}</h1>

                            <div className="relative aspect-video mb-8 bg-gray-50 rounded-2xl p-4">
                                <Image
                                    src={car.images[0]}
                                    alt={car.name}
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            <div className="space-y-4 pt-6 border-t border-gray-100">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Price per day</span>
                                    <span className="font-black text-black text-xl">${car.pricePerDay}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Estimated Days</span>
                                    <span className="font-black text-black">2 Days</span>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                    <span className="text-black font-black uppercase tracking-tighter text-lg">Total Deposit</span>
                                    <span className="font-black text-yellow-600 text-3xl">${(car.pricePerDay * 2 * 0.2).toFixed(0)}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Booking Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100"
                    >
                        <h2 className="text-2xl font-black text-black uppercase tracking-tighter mb-8">Personal Details</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div className="relative">
                                    <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                    <input
                                        required
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full pl-16 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:border-black outline-none transition-all font-medium"
                                    />
                                </div>
                                <div className="relative">
                                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                    <input
                                        required
                                        type="tel"
                                        placeholder="Mobile Number"
                                        className="w-full pl-16 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:border-black outline-none transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <h2 className="text-2xl font-black text-black uppercase tracking-tighter pt-4 mb-4">Rental Info</h2>

                            <div className="space-y-4">
                                <div className="relative">
                                    <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                    <input
                                        required
                                        type="text"
                                        placeholder="Pickup Location"
                                        className="w-full pl-16 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:border-black outline-none transition-all font-medium"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative">
                                        <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                                        <input
                                            required
                                            type="text"
                                            placeholder="Pickup Date"
                                            className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl text-xs font-bold"
                                            onFocus={(e) => e.target.type = "date"}
                                        />
                                    </div>
                                    <div className="relative">
                                        <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                                        <input
                                            required
                                            type="text"
                                            placeholder="Return Date"
                                            className="w-full pl-14 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl text-xs font-bold"
                                            onFocus={(e) => e.target.type = "date"}
                                        />
                                    </div>
                                </div>
                            </div>

                            <h2 className="text-2xl font-black text-black uppercase tracking-tighter pt-4 mb-4">Verification Documents</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-6 border-2 border-dashed border-gray-100 rounded-2xl text-center space-y-2 group hover:border-black transition-all cursor-pointer">
                                    <FileText className="mx-auto text-gray-300 group-hover:text-black" size={24} />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Driving License</p>
                                    <p className="text-[8px] text-gray-400 font-bold">PDF, JPG (Max 5MB)</p>
                                </div>
                                <div className="p-6 border-2 border-dashed border-gray-100 rounded-2xl text-center space-y-2 group hover:border-black transition-all cursor-pointer">
                                    <FileText className="mx-auto text-gray-300 group-hover:text-black" size={24} />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Aadhar Card</p>
                                    <p className="text-[8px] text-gray-400 font-bold">PDF, JPG (Max 5MB)</p>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase tracking-[0.2em] mt-10 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-black/10"
                            >
                                Continue To Summary <ArrowRight size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
