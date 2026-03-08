"use client";

import Image from "next/image";
import { motion, useInView, animate, useMotionValue, useTransform, useScroll } from "framer-motion";
import { Check, Star } from "lucide-react";
import { useRef, useEffect } from "react";
import Magnetic from "./Magnetic";

function Counter({ value, duration = 2 }: { value: number, duration?: number }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            animate(count, value, { duration, ease: "easeOut" });
        }
    }, [isInView, count, value, duration]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
}

function RevealText({ text }: { text: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const words = text.split(" ");

    return (
        <p ref={ref} className="text-gray-500 text-lg leading-relaxed max-w-lg font-medium">
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.04 }}
                    className="inline-block mr-1"
                >
                    {word}
                </motion.span>
            ))}
        </p>
    );
}

export default function PremiumRental() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const watermarkY = useTransform(scrollYProgress, [0, 1], [150, -150]);

    return (
        <section ref={containerRef} className="py-32 md:py-32 px-6 max-w-7xl mx-auto overflow-hidden relative">

            {/* Background Watermark */}
            <motion.div
                style={{ y: watermarkY }}
                className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-[0.02] pointer-events-none select-none -z-10"
            >
                <span className="text-[20vw] font-black uppercase tracking-[-0.05em] leading-none italic">ELITE</span>
            </motion.div>

            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] -z-10" />

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* LEFT CONTENT */}
                <div className="space-y-10">

                    {/* HEADING with Masked Typography */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-yellow-500 font-black uppercase text-[10px] tracking-[0.5em] mb-6 block">Unmatched Quality</span>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] italic">
                            Redefining <br />
                            <span className="bg-gradient-to-r from-black via-gray-600 to-black bg-clip-text text-transparent animate-gradient-x">Luxury</span><span className="text-yellow-500">.</span>
                        </h2>
                    </motion.div>

                    {/* PARAGRAPH WITH WORD REVEAL */}
                    <RevealText
                        text="We provide a concierge-level car rental experience, featuring a fleet of the world's most prestigious vehicles, maintained to surgical standards for your absolute satisfaction."
                    />

                    {/* FEATURES */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                        {[
                            "Bespoke Fleet Selection",
                            "White-Glove Delivery",
                            "24/7 VIP Concierge",
                            "Unlimited Miles Option"
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-5 group"
                            >
                                <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500 shadow-lg">
                                    <Check className="w-5 h-5" />
                                </div>
                                <span className="text-gray-900 font-black uppercase text-[10px] tracking-[0.2em]">{item}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA BUTTON */}
                    <div className="pt-8">
                        <Magnetic>
                            <motion.button
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="relative group overflow-hidden bg-black text-white px-14 py-5 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.4em] shadow-2xl hover:scale-105 transition-all"
                            >
                                <span className="relative z-10">Explore Fleet</span>
                                <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]" />
                                <span className="absolute inset-0 bg-yellow-500 group-hover:bg-white mix-blend-difference z-20 pointer-events-none" />
                            </motion.button>
                        </Magnetic>
                    </div>

                </div>


                {/* RIGHT IMAGE (Ultra Stylized) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_80px_120px_-20px_rgba(0,0,0,0.4)] group"
                >

                    <Image
                        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
                        alt="Porsche"
                        fill
                        className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                    />

                    {/* Light Sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.2s] ease-in-out pointer-events-none" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Overlay Label */}
                    <div className="absolute bottom-12 left-12 text-white">
                        <motion.div
                            animate={{ rotate: [0, 15, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            <Star className="text-yellow-500 fill-yellow-500 mb-4 w-7 h-7" />
                        </motion.div>
                        <p className="font-black uppercase tracking-[0.4em] text-[9px] text-white/60 mb-2">Featured Iconic Model</p>
                        <h4 className="text-4xl lg:text-5xl font-black italic uppercase tracking-tighter">Porsche 911 GT3</h4>
                    </div>

                </motion.div>
            </div>


            {/* STATS SECTION */}
            <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">

                {[
                    { value: 50, suffix: "+", label: "Elite Models" },
                    { value: 12, suffix: "K+", label: "Premium Bookings" },
                    { value: 100, suffix: "%", label: "Client Satisfaction" },
                ].map((stat, i) => (

                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white p-12 text-center group hover:bg-black transition-all duration-700 shadow-xl overflow-hidden"
                    >
                        {/* Inner corner accent */}
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <h3 className="text-6xl font-black mb-5 group-hover:text-white transition-colors tracking-tighter italic leading-none">
                            <Counter value={stat.value} />{stat.suffix}
                        </h3>

                        <p className="text-gray-400 group-hover:text-yellow-500 transition-colors uppercase font-black text-[10px] tracking-[0.4em]">
                            {stat.label}
                        </p>

                    </motion.div>

                ))}
            </div>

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
