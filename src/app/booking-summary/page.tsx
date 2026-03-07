"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin, CreditCard, ArrowRight, Download, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { cars } from "@/data/cars";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SummaryContent() {
    const searchParams = useSearchParams();
    const carId = searchParams.get("id");

    // Default to the first car if none specified (for demo/flow continuity)
    const car = cars.find(c => c.id === carId) || cars[1];

    return (
        <main className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100"
                >
                    {/* Header: Success Message */}
                    <div className="bg-green-50 p-12 text-center border-b border-green-100">
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-green-200">
                            <CheckCircle2 size={40} />
                        </div>
                        <h1 className="text-4xl font-black text-black uppercase tracking-tighter mb-2">Booking Received!</h1>
                        <p className="text-green-700 font-bold uppercase text-xs tracking-widest">Transaction ID: #RT-992104</p>
                    </div>

                    <div className="p-8 md:p-12">
                        {/* Car Summary */}
                        <div className="flex flex-col md:flex-row items-center gap-10 mb-12 p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                            <div className="relative w-full md:w-1/3 aspect-video">
                                <img src={car.images[0]} alt={car.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <span className="text-yellow-600 font-bold text-xs uppercase tracking-widest">{car.brand}</span>
                                <h2 className="text-3xl font-black text-black uppercase leading-tight mb-2">{car.name}</h2>
                                <p className="text-gray-400 text-sm font-bold uppercase">{car.category} • {car.transmission}</p>
                            </div>
                        </div>

                        {/* Booking Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            <div className="space-y-6">
                                <h3 className="text-lg font-black uppercase tracking-tighter border-b border-gray-100 pb-4">Schedule & Location</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400">
                                            <Calendar size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase">Dates</p>
                                            <p className="text-black font-black">Oct 16 - Oct 18, 2024</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase">Pickup</p>
                                            <p className="text-black font-black">International Airport Showroom</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-lg font-black uppercase tracking-tighter border-b border-gray-100 pb-4">Verification Status</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                        <span className="text-sm font-bold text-gray-700">Driving License</span>
                                        <span className="text-xs font-black text-green-600 uppercase">Uploaded</span>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                        <span className="text-sm font-bold text-gray-700">Aadhar Card</span>
                                        <span className="text-xs font-black text-green-600 uppercase">Uploaded</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Breakdown */}
                        <div className="bg-black rounded-[2.5rem] p-10 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
                                        <CreditCard size={20} className="text-yellow-400" /> Payment Summary
                                    </h3>
                                    <span className="px-4 py-1.5 bg-yellow-400/20 rounded-full text-yellow-400 text-[10px] font-black uppercase tracking-widest border border-yellow-400/30">
                                        MOCK PAYMENT
                                    </span>
                                </div>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-white/60 font-bold uppercase text-xs">
                                        <span>Rental Amount (2 Days)</span>
                                        <span>${car.pricePerDay * 2}.00</span>
                                    </div>
                                    <div className="flex justify-between text-white/60 font-bold uppercase text-xs">
                                        <span>Insurance & Service Fee</span>
                                        <span>$45.00</span>
                                    </div>
                                    <div className="flex justify-between border-t border-white/10 pt-4 mt-4">
                                        <span className="text-xl font-black uppercase tracking-tighter">Token Amount</span>
                                        <span className="text-3xl font-black text-yellow-400">${(car.pricePerDay * 2 * 0.2).toFixed(0)}</span>
                                    </div>
                                </div>
                                <Link href={`/payment?id=${car.id}`}>
                                    <button className="w-full py-5 bg-yellow-400 text-black rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-xl shadow-yellow-400/10">
                                        Proceed to Final Payment <ArrowRight size={18} />
                                    </button>
                                </Link>
                            </div>
                            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-yellow-400 opacity-10 rounded-full blur-3xl" />
                        </div>

                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <button className="flex-1 py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
                                <Download size={16} /> Download Voucher
                            </button>
                            <button
                                onClick={() => window.history.back()}
                                className="flex-1 py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
                            >
                                Edit Booking
                            </button>
                            <Link href="/" className="flex-1">
                                <button className="w-full py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
                                    Return Home
                                </button>
                            </Link>
                        </div>
                    </div>
                </motion.div>

                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2 text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">
                        <ShieldCheck size={14} className="text-green-500" /> SECURE SSL ENCRYPTED TRANSACTION
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

export default function BookingSummaryPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center font-black uppercase tracking-widest">Generating Summary...</div>}>
            <SummaryContent />
        </Suspense>
    );
}
