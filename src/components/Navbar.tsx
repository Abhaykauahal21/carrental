"use client";

import Link from "next/link";
import { User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Magnetic from "./Magnetic";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Cars", href: "/cars" },
    { name: "Blog", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Admin", href: "/admin" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center items-center pointer-events-none",
                isScrolled ? "pt-4" : "pt-0"
            )}
        >
            <motion.div
                initial={false}
                animate={{
                    width: isScrolled ? "90%" : "100%",
                    maxWidth: isScrolled ? "1200px" : "100%",
                    borderRadius: isScrolled ? "32px" : "0px",
                    y: isScrolled ? 10 : 0,
                    backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.8)" : "rgba(255, 255, 255, 0)",
                    backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
                    boxShadow: isScrolled ? "0 10px 30px rgba(0,0,0,0.05)" : "none",
                    border: isScrolled ? "1px solid rgba(0,0,0,0.05)" : "0px solid transparent"
                }}
                className={cn(
                    "w-full transition-all duration-500 px-6 py-4 pointer-events-auto",
                    isScrolled ? "py-3" : "py-6"
                )}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Magnetic>
                        <Link href="/" className="text-2xl font-black tracking-tighter text-black uppercase italic group block">
                            Rental<span className={cn("text-yellow-500 transition-colors", isScrolled ? "text-yellow-400" : "")}>.</span>
                        </Link>
                    </Magnetic>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Magnetic key={link.name}>
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:text-yellow-500 px-2 py-1",
                                        isScrolled ? "text-gray-500" : "text-gray-400"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            </Magnetic>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Magnetic>
                            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-black transition-colors px-2 py-1">
                                <User size={16} /> Login
                            </button>
                        </Magnetic>
                        <Magnetic>
                            <button className={cn(
                                "px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all",
                                isScrolled
                                    ? "bg-black text-white hover:scale-105 shadow-lg shadow-black/10"
                                    : "bg-white text-black hover:bg-gray-100"
                            )}>
                                Book Now
                            </button>
                        </Magnetic>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-black"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            className="absolute top-[calc(100%+10px)] left-0 right-0 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-[2.5rem] p-8 flex flex-col space-y-6 md:hidden shadow-2xl"
                        >
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-2xl font-black uppercase tracking-tighter text-black"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-6 border-t border-gray-50">
                                <button className="bg-black text-white w-full py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-xl shadow-black/10">
                                    Book Now
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </nav>
    );
}
