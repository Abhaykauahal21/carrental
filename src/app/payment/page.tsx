"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CreditCard, ShieldCheck, ArrowRight, Lock, CreditCard as CardIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { cars } from "@/data/cars";

function PaymentContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const carId = searchParams.get("id");
    const car = cars.find(c => c.id === carId) || cars[1];

    const [isProcessing, setIsProcessing] = useState(false);

    const handlePay = () => {
        setIsProcessing(true);
        setTimeout(() => {
            router.push(`/booking-confirmation?id=${car.id}`);
        }, 2000);
    };

    return (
        <main className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Payment Form */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-gray-100"
                        >
                            <h1 className="text-3xl font-black text-black uppercase tracking-tighter mb-8">Payment Method</h1>

                            <div className="space-y-6">
                                <div className="p-6 rounded-[2rem] border-2 border-black bg-black/5 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <CardIcon className="text-black" />
                                        <span className="font-bold uppercase text-sm">Credit / Debit Card</span>
                                    </div>
                                    <div className="w-5 h-5 rounded-full border-4 border-black bg-white" />
                                </div>

                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Card Number"
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                        defaultValue="4242 4242 4242 4242"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="MM / YY"
                                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                            defaultValue="12/26"
                                        />
                                        <input
                                            type="password"
                                            placeholder="CVV"
                                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                            defaultValue="***"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Cardholder Name"
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                        defaultValue="JOHN DOE"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handlePay}
                                disabled={isProcessing}
                                className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest mt-10 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                            >
                                {isProcessing ? (
                                    <>Processing...</>
                                ) : (
                                    <>Pay Now <ArrowRight size={18} /></>
                                )}
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 text-xs font-bold uppercase">
                                <Lock size={14} /> 256-bit SSL Secure Payment
                            </div>
                        </motion.div>
                    </div>

                    {/* Summary Sidebar */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-black rounded-[2.5rem] p-8 text-white shadow-xl"
                        >
                            <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-2 text-yellow-400">
                                <ShieldCheck size={20} /> Checkout
                            </h3>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-white/50 font-bold uppercase text-[10px] tracking-widest">
                                    <span>Token Amount (20%)</span>
                                    <span>${(car.pricePerDay * 2 * 0.2).toFixed(0)}.00</span>
                                </div>
                                <div className="flex justify-between text-white/50 font-bold uppercase text-[10px] tracking-widest">
                                    <span>Taxes (0%)</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                                    <span className="font-black uppercase tracking-tighter">Total Pay</span>
                                    <span className="text-4xl font-black text-yellow-400">${(car.pricePerDay * 2 * 0.2).toFixed(0)}</span>
                                </div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <p className="text-white/60 text-[10px] font-bold uppercase leading-relaxed text-center">
                                    This is a simulated payment flow for UI demonstration purposes.
                                </p>
                            </div>
                        </motion.div>

                        <button
                            onClick={() => router.back()}
                            className="w-full py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs text-gray-400 hover:text-black hover:bg-gray-50 transition-all"
                        >
                            Cancel Booking
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

export default function PaymentPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center font-black uppercase tracking-widest">Loading Secure Payment...</div>}>
            <PaymentContent />
        </Suspense>
    );
}
