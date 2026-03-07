"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, Home, Car, Download, Calendar, MapPin, Share2 } from "lucide-react";
import Link from "next/link";
import { cars } from "@/data/cars";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const carId = searchParams.get("id");
    const car = cars.find(c => c.id === carId) || cars[1];

    return (
        <main className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[3.5rem] p-12 md:p-20 shadow-2xl border border-gray-100 overflow-hidden relative"
                >
                    {/* Success Icon */}
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-2xl shadow-green-200">
                        <CheckCircle2 size={48} />
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tighter mb-4">{car.name} <br /> Reserved!</h1>
                    <p className="text-gray-400 text-lg font-medium mb-12 max-w-lg mx-auto">
                        Your {car.brand} {car.name} is waiting. We've sent the booking voucher to your registered email.
                    </p>

                    {/* Booking Details Ticket */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 mb-12 relative">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-1">
                                <Calendar size={12} /> Date
                            </p>
                            <p className="font-black text-black uppercase text-sm">Oct 16, 2024</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-1">
                                <Car size={12} /> Model
                            </p>
                            <p className="font-black text-black uppercase text-sm truncate">{car.brand} {car.name}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center gap-1">
                                <MapPin size={12} /> Pickup
                            </p>
                            <p className="font-black text-black uppercase text-sm">Intl Airport</p>
                        </div>

                        {/* Ticket decorative cuts */}
                        <div className="absolute top-1/2 -left-4 w-8 h-8 bg-[#fcfaf7] rounded-full -translate-y-1/2 border-r border-gray-100 hidden md:block" />
                        <div className="absolute top-1/2 -right-4 w-8 h-8 bg-[#fcfaf7] rounded-full -translate-y-1/2 border-l border-gray-100 hidden md:block" />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/" className="w-full sm:w-auto">
                            <button className="w-full px-10 py-5 bg-black text-white rounded-2xl font-black uppercase text-sm tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-2">
                                <Home size={18} /> Back Home
                            </button>
                        </Link>
                        <Link href="/cars" className="w-full sm:w-auto">
                            <button className="w-full px-10 py-5 bg-yellow-400 text-black rounded-2xl font-black uppercase text-sm tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-xl shadow-yellow-200">
                                <Car size={18} /> More Cars
                            </button>
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-6">
                        <button className="text-gray-400 hover:text-black transition-colors">
                            <Download size={20} />
                        </button>
                        <button className="text-gray-400 hover:text-black transition-colors">
                            <Share2 size={20} />
                        </button>
                    </div>

                    {/* Decorative Background Element */}
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -z-0" />
                </motion.div>
            </section>

            <Footer />
        </main>
    );
}

export default function BookingConfirmationPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center font-black uppercase tracking-widest">Confirming Reservation...</div>}>
            <ConfirmationContent />
        </Suspense>
    );
}
