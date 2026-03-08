"use client";

import Image from "next/image";
import { ChevronDown, Star, Zap, Gauge, ShieldCheck, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, useScroll } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Magnetic from "./Magnetic";

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 100, stiffness: 1000 };
    const x = useSpring(useTransform(mouseX, [0, 1920], [-15, 15]), springConfig);
    const y = useSpring(useTransform(mouseY, [0, 1080], [-10, 10]), springConfig);

    // Scroll-driven Parallax
    const watermarkY = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const carY = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const carScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 50]);

    // Combined Parallax for Car
    const combinedCarY = useTransform([y, carY], ([mouseYVal, scrollYVal]) => (mouseYVal as number) + (scrollYVal as number));

    useEffect(() => {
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
            className="relative min-h-[90vh] md:min-h-[95vh] flex flex-col items-center justify-center pt-24 md:pt-32 px-5 md:px-6 overflow-hidden bg-[#f6f2eb]"
        >

            {/* Background Text Watermark */}
            <motion.div
                style={{ y: watermarkY }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.03 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
            >
                <h2 className="text-[18vw] font-black uppercase tracking-[-0.05em] leading-none">
                    LUXURY
                </h2>
            </motion.div>

            {/* Content Container */}
            <motion.div
                style={{ y: contentY }}
                className="max-w-7xl mx-auto w-full flex flex-col items-center text-center relative z-20"
            >

                {/* Meta Tag */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-6 flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/5 bg-white/30 backdrop-blur-md shadow-sm"
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-black">Elite Fleet 2024</span>
                </motion.div>

                {/* Heading with Masked Typography */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[10vw] md:text-[7.5vw] leading-[0.85] font-black tracking-tighter text-black mb-10 uppercase italic"
                >
                    <span className="block">Dream</span>
                    <span className="block relative">
                        <span className="relative z-10 bg-gradient-to-r from-black via-gray-700 to-black bg-clip-text text-transparent animate-gradient-x px-4">Machines</span>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
                            className="absolute bottom-2 md:bottom-4 left-0 h-3 md:h-6 bg-yellow-500/20 -z-10"
                        />
                    </span>
                </motion.h1>

                {/* Car Section */}
                <div className="relative w-full max-w-6xl flex flex-col items-center py-6 md:py-16">

                    {/* Car Image with Parallax */}
                    <motion.div
                        style={{ x, y: combinedCarY, scale: carScale }}
                        initial={{ opacity: 0, scale: 0.85, x: 100 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full h-[180px] md:h-[350px] lg:h-[450px] z-20"
                    >
                        <Image
                            src="/images/hero-car-removebg-preview.png"
                            alt="Premium SUV"
                            fill
                            priority
                            className="object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.2)]"
                        />
                    </motion.div>

                    {/* Floating Spec Cards (Glassmorphism) */}
                    <motion.div
                        style={{ x: useTransform(x, (v) => v * -0.5), y: useTransform(y, (v) => v * -0.5) }}
                        className="absolute top-0 right-[15%] hidden lg:block z-30"
                    >
                        <div className="bg-white/40 backdrop-blur-2xl p-5 rounded-[2rem] border border-white/50 shadow-2xl flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center text-white">
                                    <Gauge size={14} />
                                </div>
                                <div>
                                    <p className="text-[7px] font-black uppercase tracking-widest text-black/40 leading-none mb-1">Top Speed</p>
                                    <p className="font-black text-lg italic uppercase">320 KM/H</p>
                                </div>
                            </div>
                            <div className="h-px w-full bg-black/5" />
                            <div className="flex items-center gap-3 text-right justify-end">
                                <div>
                                    <p className="text-[7px] font-black uppercase tracking-widest text-black/40 leading-none mb-1">0-100</p>
                                    <p className="font-black text-lg italic uppercase">3.2 SEC</p>
                                </div>
                                <div className="w-8 h-8 rounded-xl bg-yellow-500 flex items-center justify-center text-black">
                                    <Zap size={14} />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ x: useTransform(x, (v) => v * 0.3), y: useTransform(y, (v) => v * 0.3) }}
                        className="absolute bottom-[25%] left-[15%] hidden lg:block z-30"
                    >
                        <div className="bg-black/90 backdrop-blur-2xl p-5 rounded-[2rem] border border-white/10 shadow-2xl flex items-center gap-4 text-white">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center ring-1 ring-white/20">
                                <ShieldCheck size={20} className="text-yellow-500" />
                            </div>
                            <div>
                                <p className="text-[7px] font-black uppercase tracking-[0.2em] text-white/40 leading-none mb-1">Safety First</p>
                                <p className="font-black text-xs uppercase italic">Concierge Insured</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Car Shadow */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.3, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="absolute bottom-4 md:bottom-12 w-[60%] h-10 bg-black blur-3xl rounded-full z-0"
                    />
                </div>

                {/* CTA Buttons with Magnetic Effect */}
                <div className="flex flex-col sm:flex-row gap-6 z-30 mb-16 md:mb-0">
                    <Magnetic>
                        <Link href="/cars" className="block w-full sm:w-auto">
                            <button className="relative group overflow-hidden px-14 py-5 rounded-[2rem] bg-black text-white font-black uppercase text-[10px] tracking-[0.4em] transition-all hover:scale-105 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] flex items-center justify-center gap-4">
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Journey
                                    <motion.span
                                        animate={{ x: [0, 4, 0], y: [0, -4, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <ArrowUpRight size={18} className="text-yellow-500" />
                                    </motion.span>
                                </span>

                                {/* Light Sweep Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-light-sweep pointer-events-none" />

                                <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
                                <span className="absolute inset-0 bg-yellow-500 group-hover:bg-white mix-blend-difference z-20 pointer-events-none" />
                            </button>
                        </Link>
                    </Magnetic>

                    <Magnetic>
                        <Link href="/cars" className="block w-full sm:w-auto">
                            <button className="relative group overflow-hidden px-14 py-5 rounded-[2rem] border border-black/10 bg-white font-black uppercase text-[10px] tracking-[0.4em] text-black transition-all shadow-lg hover:shadow-xl">
                                <span className="relative z-10 group-hover:text-white transition-colors duration-500">Premium Selection</span>

                                {/* Glass Reveal Effect */}
                                <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
                            </button>
                        </Link>
                    </Magnetic>
                </div>

                {/* Meta Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 2 }}
                    className="max-w-md text-[10px] font-black uppercase tracking-[0.2em] mt-10 hidden md:block"
                >
                    Bespoke automotive experiences curated for the world's most discerning drivers.
                </motion.p>
            </motion.div>

            {/* Ground Element */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[30vh] md:h-[40vh] bg-[#eab54f] z-10"
                style={{ clipPath: "ellipse(140% 100% at 50% 100%)" }}
            />

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-30"
            >
                <p className="text-[8px] font-black uppercase tracking-[0.4em] text-white/60">Scroll</p>
                <div className="w-px h-10 bg-white/20 relative overflow-hidden">
                    <motion.div
                        animate={{ top: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute h-full w-full bg-white z-10"
                    />
                </div>
            </motion.div>

            {/* Custom Animations Styled JSX */}
            <style jsx global>{`
                @keyframes gradient-x {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-gradient-x {
                    background-size: 200% 100%;
                    animation: gradient-x 6s ease infinite;
                }
            `}</style>

        </section>
    );
}
