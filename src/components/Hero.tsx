"use client";

import Image from "next/image";
import { ChevronDown, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function Hero() {
    const [vehicleType, setVehicleType] = useState<"Car" | "Vans">("Car");

    return (
        <section className="relative min-h-[85vh] md:min-h-[90vh] flex flex-col items-center justify-center pt-16 md:pt-20 px-5 md:px-6 overflow-hidden bg-[linear-gradient(180deg,#f6f2eb_0%,#f0e6d7_100%)]">

            {/* Glow Background */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-yellow-400/10 rounded-full blur-[120px] -z-0" />

            {/* Content */}
            <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center relative z-20">

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="
          text-[42px]
          leading-[0.9]
          font-black
          tracking-tight
          text-black
          mb-6
          md:text-7xl
          lg:text-8xl
          uppercase
          "
                >
                    Premium Car <br /> Rental
                </motion.h1>

                {/* Car Section */}
                <div className="relative w-full max-w-5xl flex flex-col items-center">

                    {/* Car Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="relative w-full h-[170px] md:h-[320px] lg:h-[380px] z-20"
                    >
                        <Image
                            src="/images/hero-car-removebg-preview.png"
                            alt="Premium SUV"
                            fill
                            priority
                            className="object-contain"
                        />
                    </motion.div>

                    {/* Car Shadow */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="
            absolute
            bottom-2
            md:bottom-6
            w-[65%]
            h-6
            bg-black/20
            blur-2xl
            rounded-full
            "
                    />
                </div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 z-30"
                >
                    {/* Explore Cars */}
                    <Link href="/cars">
                        <button
                            className="
                px-7
                py-3
                rounded-full
                bg-black
                text-white
                font-semibold
                text-sm
                md:text-base
                hover:scale-105
                transition
                shadow-lg
                w-full sm:w-auto
                "
                        >
                            Explore Cars
                        </button>
                    </Link>

                    {/* Book Cars */}
                    <Link href="/cars">
                        <button
                            className="
                px-7
                py-3
                rounded-full
                border
                border-black/20
                bg-white/80
                backdrop-blur
                text-black
                font-semibold
                text-sm
                md:text-base
                hover:bg-white
                transition
                shadow-md
                w-full sm:w-auto
                "
                        >
                            Book Cars
                        </button>
                    </Link>
                </motion.div>

                {/* Floating Stars */}
                <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute right-4 md:right-10 top-1/2 text-yellow-500/40"
                >
                    <Star className="w-6 h-6 md:w-10 md:h-10" />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute left-4 md:left-10 top-1/3 text-yellow-500/30"
                >
                    <Star className="w-5 h-5 md:w-8 md:h-8" />
                </motion.div>
            </div>

            {/* Golden Ground */}
            <div
                className="
        absolute
        bottom-0
        left-0
        right-0
        h-[30vh]
        md:h-[40vh]
        bg-[linear-gradient(180deg,#eab54f_0%,#d79c2e_100%)]
        z-10
        "
                style={{
                    clipPath: "ellipse(120% 100% at 50% 100%)"
                }}
            />

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="
        absolute
        bottom-4
        md:bottom-8
        left-1/2
        -translate-x-1/2
        w-9
        h-9
        md:w-11
        md:h-11
        border-2
        border-white/60
        rounded-full
        flex
        items-center
        justify-center
        text-white
        z-30
        "
            >
                <ChevronDown size={18} />
            </motion.div>

        </section>
    );
}