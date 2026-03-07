"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function LocationSection() {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Side: Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-foreground uppercase leading-[1]">
                        Find Cars in <br /> Your Locations
                    </h2>
                    <p className="text-muted text-lg leading-relaxed max-w-lg">
                        When we develop our cars, we always focus on the details. Our
                        commitment to design and innovation propels us towards a smarter and
                        more sustainable future. The same commitment goes for our range of
                        additionals, an exclusive collection of Polestar products that celebrate
                        and showcase our unique community identity. The additionals range will
                        keep expanding. And who knows, we might even drop some surprises in
                        limited numbers every now and then.
                    </p>
                    <button className="bg-black text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 glow-card">
                        Find a Location
                    </button>
                </motion.div>

                {/* Right Side: Mockup Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative aspect-square flex items-center justify-center"
                >
                    {/* Decorative background circle */}
                    <div className="absolute inset-0 bg-accent/10 rounded-full scale-110 blur-3xl -z-10" />

                    <div className="relative w-full max-w-[500px] aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-gray-900">
                        <Image
                            src="/images/mobile-app.png"
                            alt="Mobile App Mockup"
                            fill
                            className="object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
