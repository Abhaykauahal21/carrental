"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { cars } from "@/data/cars";
import Image from "next/image";
import { Calendar, MapPin, User, Phone, FileText, ArrowUpRight, ChevronLeft, ShieldCheck, CreditCard, Clock } from "lucide-react";
import { useState } from "react";
import Magnetic from "@/components/Magnetic";

export default function BookingPage() {
    const params = useParams();
    const router = useRouter();
    const carId = params.id as string;
    const car = cars.find(c => c.id === carId) || cars[0];

    const [isFocused, setIsFocused] = useState<string | null>(null);

    // Mouse tilt for the car showcase
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), { damping: 20, stiffness: 150 });
    const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), { damping: 20, stiffness: 150 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width);
        mouseY.set((e.clientY - rect.top) / rect.height);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/booking-summary?id=${car.id}`);
    };

    return (
        <main className="min-h-screen bg-[#f6f2eb] overflow-x-hidden">
            <Navbar />

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row min-h-screen pt-20">

                {/* Left Side: Car Showcase (Sticky) */}
                <div className="lg:w-[45%] bg-[#f6f2eb] p-8 lg:p-16 flex flex-col justify-center relative lg:sticky lg:top-20 lg:h-[calc(100vh-80px)]">

                    {/* Background Watermark */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03] z-0">
                        <span className="text-[20vw] font-black uppercase tracking-tighter italic">RESERVE</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10"
                    >
                        <button
                            onClick={() => router.back()}
                            className="flex items-center gap-3 text-gray-400 font-black uppercase text-[10px] tracking-[0.4em] mb-12 hover:text-black transition-all group"
                        >
                            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Selection
                        </button>

                        <div className="mb-12">
                            <span className="px-4 py-1.5 bg-yellow-400/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-yellow-700 border border-yellow-400/10 mb-6 inline-block">
                                Concierge Booking
                            </span>
                            <h1 className="text-6xl md:text-7xl font-black text-black uppercase tracking-tighter leading-[0.85] italic mb-4">
                                {car.name}
                            </h1>
                            <p className="text-gray-400 text-xs font-black uppercase tracking-[0.4em]">
                                {car.brand} • {car.category}
                            </p>
                        </div>

                        {/* Interactive Car Display */}
                        <motion.div
                            onMouseMove={handleMouseMove}
                            onMouseLeave={() => { mouseX.set(0.5); mouseY.set(0.5); }}
                            style={{ rotateX, rotateY, perspective: 1000 }}
                            className="relative aspect-[16/10] w-full cursor-crosshair group mb-12"
                        >
                            <Image
                                src={car.images[0]}
                                alt={car.name}
                                fill
                                className="object-contain drop-shadow-[0_50px_50px_rgba(0,0,0,0.15)] group-hover:drop-shadow-[0_80px_80px_rgba(0,0,0,0.25)] transition-all duration-700"
                            />
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-4 bg-black/10 blur-3xl rounded-full opacity-60" />
                        </motion.div>

                        {/* Summary Details */}
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { icon: Clock, label: "Duration", val: "48 Hours" },
                                { icon: ShieldCheck, label: "Insurance", val: "Premium" },
                                { icon: CreditCard, label: "Deposit", val: `$${(car.pricePerDay * 0.4).toFixed(0)}` }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/40 backdrop-blur-md p-5 rounded-3xl border border-white/50">
                                    <item.icon size={18} className="text-yellow-600 mb-3" />
                                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400 mb-1">{item.label}</p>
                                    <p className="text-sm font-black text-black uppercase">{item.val}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Concierge Form */}
                <div className="lg:w-[55%] bg-white lg:rounded-l-[4rem] shadow-[-40px_0_80px_-20px_rgba(0,0,0,0.05)] p-8 lg:p-20 z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        className="max-w-2xl mx-auto"
                    >
                        <div className="mb-16">
                            <h2 className="text-4xl font-black text-black uppercase tracking-tighter italic mb-4">
                                Personal Details<span className="text-yellow-500">.</span>
                            </h2>
                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Provide your information for the rental contract.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            {/* Personal Info Group */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    { icon: User, label: "Full Name", placeholder: "e.g. Alexander Pierce", id: "name" },
                                    { icon: Phone, label: "Mobile Number", placeholder: "+91 00000 00000", id: "phone" }
                                ].map((field) => (
                                    <div key={field.id} className="relative group">
                                        <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === field.id ? "text-yellow-600" : "text-gray-400"}`}>
                                            {field.label}
                                        </label>
                                        <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === field.id ? "border-black" : "border-gray-100"}`}>
                                            <field.icon size={18} className={`${isFocused === field.id ? "text-black" : "text-gray-300"} transition-colors`} />
                                            <input
                                                required
                                                onFocus={() => setIsFocused(field.id)}
                                                onBlur={() => setIsFocused(null)}
                                                type="text"
                                                placeholder={field.placeholder}
                                                className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black placeholder:text-gray-200"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Rental Info Group */}
                            <div className="space-y-10 pt-6">
                                <div className="relative group">
                                    <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "location" ? "text-yellow-600" : "text-gray-400"}`}>
                                        Pickup Location
                                    </label>
                                    <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "location" ? "border-black" : "border-gray-100"}`}>
                                        <MapPin size={18} className={`${isFocused === "location" ? "text-black" : "text-gray-300"} transition-colors`} />
                                        <input
                                            required
                                            onFocus={() => setIsFocused("location")}
                                            onBlur={() => setIsFocused(null)}
                                            type="text"
                                            placeholder="Where should we deliver?"
                                            className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black placeholder:text-gray-200"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    {[
                                        { label: "Pickup Date", id: "pickup" },
                                        { label: "Return Date", id: "return" }
                                    ].map((field) => (
                                        <div key={field.id} className="relative group">
                                            <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === field.id ? "text-yellow-600" : "text-gray-400"}`}>
                                                {field.label}
                                            </label>
                                            <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === field.id ? "border-black" : "border-gray-100"}`}>
                                                <Calendar size={18} className={`${isFocused === field.id ? "text-black" : "text-gray-300"} transition-colors`} />
                                                <input
                                                    required
                                                    onFocus={() => setIsFocused(field.id)}
                                                    onBlur={() => setIsFocused(null)}
                                                    type="date"
                                                    className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Verification Vault */}
                            <div className="pt-10">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-black mb-8">Security Verification</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {[
                                        { title: "Driver's license", icon: FileText },
                                        { title: "Identity Proof", icon: ShieldCheck }
                                    ].map((doc, i) => (
                                        <div key={i} className="group/doc relative overflow-hidden p-8 rounded-[2rem] border-2 border-dashed border-gray-100 hover:border-black transition-all cursor-pointer flex flex-col items-center text-center gap-4 hover:bg-gray-50/50">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover/doc:bg-black group-hover/doc:text-white transition-all duration-500">
                                                <doc.icon size={20} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-black mb-1">{doc.title}</p>
                                                <p className="text-[7px] text-gray-400 font-bold uppercase tracking-tighter">Click to upload doc</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Submit CTA */}
                            <div className="pt-10">
                                <Magnetic>
                                    <button
                                        type="submit"
                                        className="w-full py-6 bg-black text-white rounded-3xl font-black uppercase tracking-[0.4em] text-[10px] group/submit relative overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] transition-all hover:scale-[1.02] flex items-center justify-center gap-4"
                                    >
                                        <span className="relative z-10">Continue to Summary</span>
                                        <ArrowUpRight size={18} className="relative z-10 text-yellow-500 group-hover/submit:translate-x-1 group-hover/submit:-translate-y-1 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover/submit:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                                    </button>
                                </Magnetic>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
