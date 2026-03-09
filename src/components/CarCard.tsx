"use client";

import Image from "next/image";
import { Gauge, Settings2, Users, Fuel, Tag, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { Car } from "@/types";
import { resolveImageUrl } from "@/lib/api";
import Magnetic from "./Magnetic";

interface CarCardProps {
    car: Car;
    index?: number;
}

export default function CarCard({ car, index = 0 }: CarCardProps) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 400 };
    const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), springConfig);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        mouseX.set(x);
        mouseY.set(y);
    }

    function handleMouseLeave() {
        mouseX.set(0.5);
        mouseY.set(0.5);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative bg-white rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-white transition-all duration-700 hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] flex flex-col h-full perspective-1000"
        >
            {/* Tag Badges */}
            <div className="absolute top-8 left-8 z-30 flex gap-2">
                <span className="px-5 py-2 bg-black/5 backdrop-blur-xl rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-black/60 border border-black/5">
                    {car.brand}
                </span>
            </div>
            <div className="absolute top-8 right-8 z-30">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg transform group-hover:rotate-[360deg] transition-transform duration-1000">
                    <Star size={18} className="text-black fill-black" />
                </div>
            </div>

            {/* Car Image Container with Immersive Shadow */}
            <div className="relative aspect-[16/11] overflow-hidden bg-gradient-to-b from-[#f6f2eb] to-white group-hover:to-yellow-500/5 transition-colors duration-700">
                <motion.div
                    style={{ transform: "translateZ(50px)" }}
                    className="relative w-full h-full p-8"
                >
                    <Image
                        src={resolveImageUrl(car.images[0])}
                        alt={car.name}
                        fill
                        className="object-contain p-8 transition-all duration-[1.5s] ease-[0.16, 1, 0.3, 1] group-hover:scale-110 group-hover:-translate-y-4 group-hover:drop-shadow-[0_40px_40px_rgba(0,0,0,0.25)] drop-shadow-[0_20px_20px_rgba(0,0,0,0.1)]"
                    />
                </motion.div>

                {/* Image Ground Shadow (reveals on hover) */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[60%] h-4 bg-black/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>

            {/* Content Container */}
            <div className="p-10 pt-6 flex flex-col flex-1 relative" style={{ transform: "translateZ(30px)" }}>

                {/* Title and Pricing */}
                <div className="flex justify-between items-start mb-10">
                    <div className="max-w-[65%]">
                        <h3 className="text-3xl font-black text-black uppercase leading-tight tracking-tighter italic">
                            {car.name}
                        </h3>
                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2 flex items-center gap-2">
                            <span className="w-4 h-px bg-yellow-500" />
                            Elite {car.category}
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="text-black leading-none">
                            <span className="text-sm font-black mr-1 uppercase tracking-tighter">₹</span>
                            <span className="text-4xl font-black tracking-tighter italic">{car.pricePerDay.toLocaleString('en-IN')}</span>
                        </div>
                        <span className="text-gray-400 text-[8px] font-black uppercase tracking-[0.4em] block mt-1">/24 Hours</span>
                    </div>
                </div>

                {/* Specs Strip - Sophisticated Glass Reveal */}
                <div className="grid grid-cols-4 gap-2 mb-10 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                    {[
                        { icon: Users, val: car.seats, label: "Seats" },
                        { icon: Fuel, val: car.fuelType.split(" ")[0], label: "Fuel" },
                        { icon: Settings2, val: car.transmission.charAt(0), label: "Gear" },
                        { icon: Gauge, val: "Top", label: "Spec" }
                    ].map((spec, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-black/5 group-hover:bg-yellow-500/10 transition-colors border border-transparent group-hover:border-yellow-500/20">
                            <spec.icon size={14} className="text-black/40 group-hover:text-black transition-colors" />
                            <span className="text-[10px] font-black uppercase tracking-tighter text-black">{spec.val}</span>
                        </div>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-auto">
                    <Link href={`/cars/${car._id}`} className="flex-1">
                        <button className="w-full py-5 rounded-[2rem] border border-black/5 bg-gray-50 font-black uppercase text-[9px] tracking-[0.3em] hover:bg-black hover:text-white transition-all duration-500">
                            View Details
                        </button>
                    </Link>
                    <Magnetic>
                        <Link href={`/booking/${car._id}`} className="block">
                            <button className="relative group/btn overflow-hidden px-8 py-5 rounded-[2rem] bg-black text-white font-black uppercase text-[9px] tracking-[0.3em] shadow-xl flex items-center gap-3">
                                <span className="relative z-10">Rent</span>
                                <ArrowUpRight size={18} className="relative z-10 text-yellow-500 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
                            </button>
                        </Link>
                    </Magnetic>
                </div>
            </div>
        </motion.div>
    );
}
