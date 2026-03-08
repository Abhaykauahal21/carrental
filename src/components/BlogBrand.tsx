"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";
import { Smartphone, CheckCircle2, CreditCard, MapPin } from "lucide-react";

const blogs = [
    {
        title: "The Art of Bespoke Travel: Curated Journeys",
        date: "15",
        month: "MAR",
        img: "https://images.unsplash.com/photo-1549924231-f129b911e442"
    },
    {
        title: "The Silhouette of Speed: Choosing Your Class",
        date: "10",
        month: "MAR",
        img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70"
    },
    {
        title: "Future Silhouettes: The Electric Evolution",
        date: "05",
        month: "MAR",
        img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d"
    }
];

const brands = [
    "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/1/1b/Tesla_logo.png",
    "https://upload.wikimedia.org/wikipedia/commons/3/3e/Toyota_logo.png",
    "https://upload.wikimedia.org/wikipedia/commons/7/7e/Audi_logo.svg"
];

export default function BlogBrand() {

    // Parallax for Phone
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 100, stiffness: 1000 };
    const x = useSpring(useTransform(mouseX, [0, 1920], [-25, 25]), springConfig);
    const y = useSpring(useTransform(mouseY, [0, 1080], [-20, 20]), springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section className="py-32 px-6 max-w-7xl mx-auto relative">

            {/* BLOG SECTION (Magazine Aesthetic) */}
            <div className="mb-32 md:mb-40">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10"
                >
                    <div className="space-y-4">
                        <span className="text-yellow-500 font-black uppercase text-[10px] tracking-[0.4em]">Editorial</span>
                        <h2 className="text-4xl md:text-7xl font-black uppercase italic leading-[0.9] tracking-tighter">
                            Insights <br /> & Stories<span className="text-yellow-500">.</span>
                        </h2>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">

                    {blogs.map((blog, i) => (

                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="group cursor-pointer relative"
                        >
                            <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-2xl mb-8 translate-y-0 group-hover:-translate-y-4 transition-transform duration-700 ease-out">
                                <Image
                                    src={blog.img}
                                    alt={blog.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                {/* Magazine Date UI */}
                                <div className="absolute top-8 right-8 flex flex-col items-center">
                                    <span className="text-3xl font-black text-white italic leading-none">{blog.date}</span>
                                    <span className="text-[9px] font-black text-yellow-500 tracking-[0.2em]">{blog.month}</span>
                                    <div className="w-px h-8 bg-white/20 mt-3" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-black italic uppercase leading-[1] tracking-tighter group-hover:text-yellow-500 transition-colors duration-500">
                                {blog.title}
                            </h3>
                            <div className="w-10 h-px bg-black/10 mt-6 group-hover:w-full transition-all duration-700" />

                        </motion.div>

                    ))}

                </div>

            </div>


            {/* BRAND LOGO CAROUSEL (Partners Strip) */}
            <div className="py-24 border-y border-black/5 mb-32 md:mb-40 overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

                <div className="flex w-max animate-brand-scroll gap-40 items-center">
                    {[...brands, ...brands, ...brands].map((logo, i) => (
                        <div
                            key={i}
                            className="relative w-40 h-10 grayscale opacity-20 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
                        >
                            <Image
                                src={logo}
                                alt="brand"
                                fill
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>


            {/* APP DOWNLOAD CTA (Hyper-Stylized) */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-black rounded-[4rem] p-12 lg:p-24 flex flex-col md:flex-row items-center justify-between text-white overflow-hidden shadow-[0_80px_150px_-30px_rgba(0,0,0,0.6)]"
            >
                {/* Noise texture specifically for app section */}
                <div
                    className="absolute inset-0 opacity-[0.05] pointer-events-none select-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
                />

                <div className="max-w-2xl space-y-10 z-10 text-center md:text-left">
                    <div className="space-y-4">
                        <span className="text-yellow-500 font-black uppercase text-[10px] tracking-[0.5em]">Future Mobility</span>
                        <h2 className="text-5xl lg:text-[7.5rem] font-black leading-[0.8] uppercase italic tracking-tighter bg-gradient-to-br from-white via-white/80 to-white/40 bg-clip-text text-transparent">
                            Digital <br /> Concierge<span className="text-yellow-500">.</span>
                        </h2>
                    </div>

                    <p className="text-white/40 text-lg font-medium max-w-sm">
                        Command our entire fleet with a single touch. Experience the pinnacle of mobility from your device.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
                        <Magnetic>
                            <button className="bg-white text-black px-12 py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.4em] hover:scale-105 transition-all shadow-xl">
                                Apple Store
                            </button>
                        </Magnetic>

                        <Magnetic>
                            <button className="border border-white/20 px-12 py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.4em] hover:bg-white hover:text-black transition-all">
                                Play Store
                            </button>
                        </Magnetic>
                    </div>
                </div>


                {/* Immersive Phone UI with Floating Elements */}
                <div className="relative mt-24 md:mt-0 flex items-center justify-center">

                    {/* Floating UI Elements */}
                    <motion.div
                        style={{ x: useTransform(x, (v) => v * 0.5), y: useTransform(y, (v) => v * 0.5) }}
                        className="absolute -top-16 -left-8 z-30 bg-white/20 backdrop-blur-3xl p-5 rounded-[1.8rem] border border-white/20 shadow-2xl flex items-center gap-3"
                    >
                        <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-black">
                            <CheckCircle2 size={16} />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-widest leading-none">Booking Confirmed</span>
                    </motion.div>

                    <motion.div
                        style={{ x: useTransform(x, (v) => v * -0.4), y: useTransform(y, (v) => v * -0.4) }}
                        className="absolute bottom-16 -right-12 z-30 bg-black/60 backdrop-blur-3xl p-5 rounded-[1.8rem] border border-white/20 shadow-2xl space-y-2"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center">
                                <MapPin size={14} className="text-yellow-500" />
                            </div>
                            <span className="text-[7px] font-black uppercase tracking-widest text-white/40">Dropoff Location</span>
                        </div>
                        <p className="font-black text-[10px] uppercase tracking-tighter italic">South Mumbai Center</p>
                    </motion.div>

                    <motion.div
                        style={{ x, y, rotateZ: -10 }}
                        className="relative w-[260px] h-[520px] z-20"
                    >
                        <div className="absolute inset-0 bg-yellow-500/20 blur-[120px] rounded-full translate-y-10" />
                        <div className="relative w-full h-full p-4 bg-white/5 backdrop-blur-md rounded-[3.8rem] border-4 border-white/10 shadow-2xl">
                            <div className="relative w-full h-full rounded-[3.2rem] overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb"
                                    alt="mobile"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Ground Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-br from-yellow-500/5 via-transparent to-transparent pointer-events-none" />

            </motion.div>


            {/* BRAND SCROLL ANIMATION */}
            <style jsx global>{`
                @keyframes brandScroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }

                .animate-brand-scroll {
                    animation: brandScroll 40s linear infinite;
                }

                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

        </section>
    );
}
