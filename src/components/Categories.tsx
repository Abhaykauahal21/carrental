"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./Magnetic";

const categories = [
    { name: "Luxury", slug: "luxury", img: "/images/cat-sedan.png", description: "The pinnacle of comfort" },
    { name: "SUV", slug: "suv", img: "/images/cat-suv.png", description: "Commanding presence" },
    { name: "Vans", slug: "vans", img: "/images/cat-van.png", description: "Spacious utility" },
    { name: "Electric", slug: "electric", img: "/images/cat-electric.png", description: "Pure silent power" },
];

export default function Categories() {
    const [active, setActive] = useState<number | null>(null);

    return (
        <section className="py-32 px-6 max-w-7xl mx-auto relative overflow-hidden">

            {/* Background Decorative Element */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-center mb-24"
            >
                <div className="flex items-center justify-center gap-3 mb-6">
                    <div className="h-px w-8 bg-black/10" />
                    <span className="text-yellow-500 font-black uppercase text-[10px] tracking-[0.4em]">Class Selections</span>
                    <div className="h-px w-8 bg-black/10" />
                </div>
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">
                    Curated <br /> Fleet <span className="text-yellow-500">Segments.</span>
                </h2>
                <p className="text-gray-400 font-bold uppercase text-[9px] tracking-[0.4em] mt-8 max-w-lg mx-auto leading-relaxed">
                    Meticulously maintained vehicles categorized by your lifestyle and journey requirements
                </p>
            </motion.div>


            {/* DESKTOP ACCORDION */}
            <div className="hidden md:flex h-[600px] gap-8">

                {categories.map((cat, i) => {

                    const isActive = active === i;

                    return (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            onMouseEnter={() => setActive(i)}
                            onMouseLeave={() => setActive(null)}
                            className={`
                                relative
                                flex
                                items-end
                                overflow-hidden
                                rounded-[4rem]
                                cursor-pointer
                                transition-all
                                duration-1000
                                ease-[cubic-bezier(0.16,1,0.3,1)]
                                shadow-2xl
                                group
                                ${isActive ? "flex-[3.5]" : "flex-[1.2] opacity-60 grayscale hover:opacity-100 hover:grayscale-0"}
                            `}
                        >
                            <Link href={`/cars?category=${cat.slug}`} className="absolute inset-0 block">
                                <Image
                                    src={cat.img}
                                    alt={cat.name}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />

                                {/* Light Sweep Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                                {/* Inner Shadow Overlay */}
                                <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.4)] pointer-events-none" />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-14 flex flex-col justify-between">

                                    <div className="flex justify-between items-start">
                                        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-3xl border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <Sparkles size={18} className="text-yellow-500" />
                                        </div>
                                        <div className="text-white/40 font-black text-xs uppercase tracking-[0.3em]">0{i + 1}</div>
                                    </div>

                                    <div className="flex flex-col gap-4">
                                        <h3 className="text-5xl lg:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">
                                            {cat.name}
                                        </h3>
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.p
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 0.6, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    className="text-white text-[10px] font-black uppercase tracking-[0.4em]"
                                                >
                                                    {cat.description}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>

                                        <div className="flex justify-end mt-4">
                                            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-3xl text-white group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500 group-hover:scale-110">
                                                <ArrowUpRight size={28} />
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </Link>

                        </motion.div>
                    );
                })}
            </div>



            {/* MOBILE PREMIUM SCROLL */}
            <div className="md:hidden flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar px-4 -mx-4">

                {categories.map((cat, i) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="
                            relative
                            min-w-[320px]
                            h-[450px]
                            rounded-[3rem]
                            overflow-hidden
                            snap-center
                            shadow-2xl
                            group
                            border border-black/5
                        "
                    >
                        <Link href={`/cars?category=${cat.slug}`} className="absolute inset-0 block">
                            <Image
                                src={cat.img}
                                alt={cat.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-10 flex flex-col justify-between">

                                <div className="text-white/30 font-black text-[10px] tracking-widest italic">Segment 0{i + 1}</div>

                                <div>
                                    <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-4">
                                        {cat.name}
                                    </h3>

                                    <div className="flex justify-between items-center">
                                        <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">{cat.description}</p>
                                        <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-md text-white">
                                            <ArrowUpRight size={24} />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </Link>

                    </motion.div>
                ))}

            </div>

        </section>
    );
}
