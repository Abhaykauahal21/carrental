"use client";

import Image from "next/image";
import { Tag, Zap, Gauge, Flame, Wind } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { Car } from "@/types";
import { motion, useMotionValue, useTransform, useSpring as useFramerSpring, useScroll } from "framer-motion";
import Magnetic from "./Magnetic";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function FeaturedCars() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 100, stiffness: 1000 };
    const x = useFramerSpring(useTransform(mouseX, [0, 1920], [-15, 15]), springConfig);
    const y = useFramerSpring(useTransform(mouseY, [0, 1080], [-10, 10]), springConfig);

    // Scroll Transform for watermark
    const watermarkY = useTransform(scrollYProgress, [0, 1], [100, -100]);

    const [cars, setCars] = useState<Car[]>([]);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const data = await apiFetch('/cars');
                setCars(data);
            } catch (err) {
                console.error("Failed to fetch featured cars", err);
            }
        };
        fetchCars();

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section
            ref={containerRef}
            className="py-32 px-6 bg-[#f6f2eb] relative overflow-hidden"
        >

            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center mb-24"
                >
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px w-6 bg-yellow-500" />
                        <span className="text-black font-black uppercase text-[10px] tracking-[0.5em]">Curated Pieces</span>
                        <div className="h-px w-6 bg-yellow-500" />
                    </div>
                    <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter leading-[0.9]">
                        Selected <br /> Masterpieces<span className="text-yellow-500">.</span>
                    </h2>
                </motion.div>

                <Swiper
                    modules={[EffectFade, Pagination, Autoplay]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    speed={1500}
                    slidesPerView={1}
                    grabCursor={true}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    pagination={{
                        clickable: true
                    }}
                    className="pb-24"
                >

                    {cars.slice(0, 4).map((car) => (

                        <SwiperSlide key={car._id}>

                            <div className="flex flex-col items-center relative">

                                {/* Background Watermark */}
                                <motion.div
                                    style={{ y: watermarkY }}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 0.02 }}
                                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 w-full text-center"
                                >
                                    <span className="text-[15vw] font-black uppercase tracking-tighter leading-none italic">{car.brand}</span>
                                </motion.div>

                                {/* Car Image with Parallax */}
                                <motion.div
                                    style={{ x, y }}
                                    className="relative w-full max-w-6xl h-[300px] md:h-[500px] lg:h-[600px] mb-12 z-20"
                                >
                                    <Image
                                        src={resolveImageUrl(car.images[0])}
                                        alt={car.name}
                                        fill
                                        className="object-contain drop-shadow-[0_60px_60px_rgba(0,0,0,0.2)]"
                                    />
                                </motion.div>

                                {/* Specs Card (Dashboard Aesthetic) */}
                                <motion.div
                                    initial={{ opacity: 0, y: 60 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full max-w-5xl bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white shadow-2xl p-10 lg:p-14 relative overflow-hidden group/card"
                                >
                                    {/* Inner Glow */}
                                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/5 to-transparent shadow-[0_4px_20px_rgba(0,0,0,0.05)]" />

                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-yellow-500">{car.brand}</span>
                                                <div className="h-px w-8 bg-black/10" />
                                            </div>
                                            <h3 className="text-4xl lg:text-5xl font-black uppercase italic tracking-tighter leading-none">
                                                {car.name}
                                            </h3>
                                        </div>

                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-black/30 mb-2 leading-none">Price Range</p>
                                                <div className="flex items-end gap-2">
                                                    <span className="text-4xl font-black italic tracking-tighter">₹{car.pricePerDay.toLocaleString('en-IN')}</span>
                                                    <span className="text-black/30 font-black uppercase text-[9px] mb-2">/ Day</span>
                                                </div>
                                            </div>
                                            <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center text-white shadow-xl shadow-black/20">
                                                <Tag size={24} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Specs Grid */}
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16 px-4">
                                        {[
                                            { icon: <Flame size={18} className="text-yellow-500" />, label: "Power", value: car.fuelType },
                                            { icon: <Gauge size={18} className="text-yellow-500" />, label: "Drive", value: car.transmission },
                                            { icon: <Wind size={18} className="text-yellow-500" />, label: "Aerodynamics", value: "Class A" },
                                            { icon: <Zap size={18} className="text-yellow-500" />, label: "Category", value: car.category },
                                        ].map((spec, i) => (
                                            <div key={i} className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-xl bg-black/5 flex items-center justify-center">
                                                        {spec.icon}
                                                    </div>
                                                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-black/30">{spec.label}</p>
                                                </div>
                                                <p className="text-base font-black uppercase italic tracking-tight">{spec.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-black/5">
                                        <Magnetic>
                                            <Link href={`/booking/${car._id}`} className="block w-full">
                                                <button className="relative group overflow-hidden w-full py-5 rounded-[2rem] bg-black text-white font-black uppercase text-[10px] tracking-[0.3em] transition-all hover:scale-105 shadow-2xl">
                                                    <span className="relative z-10">Instant Reserve</span>
                                                    <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
                                                    <span className="absolute inset-0 bg-yellow-500 group-hover:bg-white mix-blend-difference z-20 pointer-events-none" />
                                                </button>
                                            </Link>
                                        </Magnetic>

                                        <Magnetic>
                                            <Link href={`/cars/${car._id}`} className="block w-full">
                                                <button className="w-full py-5 rounded-[2rem] border border-black/10 bg-white font-black uppercase text-[10px] tracking-[0.3em] text-black hover:bg-black/5 transition-all">
                                                    Full Specifications
                                                </button>
                                            </Link>
                                        </Magnetic>
                                    </div>

                                </motion.div>

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

            {/* Pagination Style */}
            <style jsx global>{`
                .swiper-pagination {
                    bottom: 0 !important;
                }
                .swiper-pagination-bullet {
                    width: 12px;
                    height: 4px;
                    border-radius: 2px;
                    background: #000;
                    opacity: 0.1;
                    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .swiper-pagination-bullet-active {
                    opacity: 1;
                    width: 60px;
                    background: #EBC06D;
                }
            `}</style>

        </section>
    );
}
