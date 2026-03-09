"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Lottie from "lottie-react";
import hudAnimation from "../../public/hud-ui.json";

export default function Preloader() {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                const diff = (100 - prev) / 6;
                const next = prev + Math.max(1, (Math.random() * diff));

                if (next >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsVisible(false), 1000);
                    return 100;
                }
                return next;
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    const logoLetters = "RENTAL.".split("");

    return (
        <AnimatePresence mode="wait">
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 1, ease: [0.65, 0, 0.35, 1] }
                    }}
                >
                    {/* Background Holographic HUD - Subtle & Immersive */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none scale-150 blur-[2px]">
                        <Lottie
                            animationData={hudAnimation}
                            loop={true}
                        />
                    </div>

                    {/* Dynamic Shimmer Light */}
                    <motion.div
                        className="absolute inset-0 z-0 pointer-events-none"
                        animate={{
                            background: [
                                "radial-gradient(circle at 20% 30%, rgba(235,192,109,0.05) 0%, transparent 50%)",
                                "radial-gradient(circle at 80% 70%, rgba(235,192,109,0.05) 0%, transparent 50%)",
                                "radial-gradient(circle at 20% 30%, rgba(235,192,109,0.05) 0%, transparent 50%)"
                            ]
                        }}
                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    />

                    <div className="relative flex flex-col items-center z-10">
                        {/* Liquid Text Reveal Container */}
                        <div className="relative mb-12">
                            <div className="flex overflow-hidden py-2">
                                {logoLetters.map((char, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ y: "150%", opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{
                                            duration: 1.2,
                                            delay: i * 0.1,
                                            ease: [0.76, 0, 0.24, 1]
                                        }}
                                        className={`text-6xl md:text-9xl font-bold tracking-tighter inline-block ${char === '.' ? 'text-accent' : 'text-white'}`}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </div>

                            {/* Horizontal Shimmer Sweep */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full skew-x-[-20deg]"
                                animate={{ x: ["-100%", "200%"] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            />
                        </div>

                        {/* Centered Decorative HUD Ring */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            className="w-48 h-48 md:w-64 md:h-64 relative mb-12"
                        >
                            <Lottie animationData={hudAnimation} loop={true} />

                            {/* Animated Border Rings */}
                            <motion.div
                                className="absolute inset-0 rounded-full border border-accent/20"
                                animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                            <motion.div
                                className="absolute inset-[-10px] rounded-full border border-white/5"
                                animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.3, 0.1] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />
                        </motion.div>

                        {/* Minimalist Progress Layout */}
                        <div className="w-64 md:w-80 flex flex-col gap-4">
                            <div className="flex justify-between items-end">
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.3 }}
                                    className="text-[10px] tracking-[0.6em] uppercase text-white font-light"
                                >
                                    System Protocol
                                </motion.span>
                                <div className="font-mono text-2xl text-accent font-light">
                                    {Math.floor(progress)}%
                                </div>
                            </div>

                            {/* High-End Progress Bar */}
                            <div className="h-[1px] w-full bg-white/5 relative overflow-hidden">
                                <motion.div
                                    className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_15px_rgba(235,192,109,0.5)]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.1 }}
                                />
                                <motion.div
                                    className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    animate={{ x: ["-100%", "400%"] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                />
                            </div>

                            <div className="flex justify-center">
                                <motion.span
                                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="text-[8px] tracking-[0.8em] uppercase text-white/40"
                                >
                                    Luxury Awaits
                                </motion.span>
                            </div>
                        </div>
                    </div>

                    {/* Corner Technical Accents */}
                    <div className="absolute top-12 left-12 flex flex-col gap-2 opacity-10 hidden md:flex">
                        <div className="w-12 h-[1px] bg-white" />
                        <span className="text-[8px] tracking-[0.4em] uppercase">Auth: 0x82...91</span>
                    </div>
                    <div className="absolute top-12 right-12 flex flex-col items-end gap-2 opacity-10 hidden md:flex">
                        <div className="w-12 h-[1px] bg-white" />
                        <span className="text-[8px] tracking-[0.4em] uppercase">Status: Nominal</span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
