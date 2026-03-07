"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";

function RevealText({ text }: { text: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const words = text.split(" ");

    return (
        <p ref={ref} className="text-gray-600 text-lg leading-relaxed max-w-lg">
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
    return (
        <section className="py-20 md:py-24 px-6 max-w-7xl mx-auto">

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                {/* LEFT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-7"
                >

                    {/* HEADING */}
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-[1]"
                    >
                        Premium Car <br /> Rental
                    </motion.h2>

                    {/* PARAGRAPH WITH WORD REVEAL */}
                    <RevealText
                        text="Selected Car Service is ready to help with service and repairs of exclusive modern and classic cars. Our workshop specialists provide the best service experience for your vehicle."
                    />

                    {/* FEATURES */}
                    <div className="space-y-3 pt-2">
                        {[
                            "Premium Luxury Vehicles",
                            "24/7 Customer Support",
                            "Trusted & Secure Booking"
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="flex items-center gap-3"
                            >
                                <Check className="text-yellow-500 w-5 h-5" />
                                <span className="text-gray-700">{item}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA BUTTON */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="bg-black text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition"
                    >
                        See all our Cars
                    </motion.button>

                </motion.div>


                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group"
                >

                    <Image
                        src="/images/premium-porsche.png"
                        alt="Porsche"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition" />

                </motion.div>
            </div>


            {/* STATS SECTION */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

                {[
                    { value: "45M+", label: "Total Capital Raised" },
                    { value: "5M+", label: "Happy Customers" },
                    { value: "3000", label: "Customer Reviews" },
                ].map((stat, i) => (

                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
                    >

                        <h3 className="text-5xl font-black">{stat.value}</h3>

                        <p className="text-gray-500 mt-2 uppercase tracking-wider text-sm">
                            {stat.label}
                        </p>

                    </motion.div>

                ))}
            </div>

        </section>
    );
}