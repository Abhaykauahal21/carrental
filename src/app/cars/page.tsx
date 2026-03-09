"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { apiFetch } from "@/lib/api";
import { Car } from "@/types";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import { useEffect, useState, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useScroll, useTransform } from "framer-motion";

function CarsContent() {
    const searchParams = useSearchParams();
    const queryCategory = searchParams.get("category");
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 200]);

    const [cars, setCars] = useState<Car[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const data = await apiFetch('/cars');
                setCars(data);
            } catch (error) {
                console.error('Failed to fetch cars:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCars();
    }, []);

    useEffect(() => {
        if (queryCategory) {
            // Capitalize for matching state
            const formatted = queryCategory.charAt(0).toUpperCase() + queryCategory.slice(1).toLowerCase();
            setActiveCategory(formatted);
        }
    }, [queryCategory]);

    const categories = ["All", "Luxury", "Sport", "SUV", "Electric"];

    const filteredCars = cars.filter(car => {
        const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            car.brand.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === "All" || car.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <main ref={containerRef} className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            {/* Header Section */}
            <section className="pt-40 pb-20 px-6 relative overflow-hidden bg-[#f6f2eb]">

                {/* Background Watermark */}
                <motion.div
                    style={{ y: watermarkY }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.03 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
                >
                    <span className="text-[25vw] font-black uppercase tracking-[-0.05em] leading-none italic">FLEET</span>
                </motion.div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col items-center text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-block px-4 py-1.5 bg-white/50 backdrop-blur-md rounded-full border border-black/5 text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-8"
                        >
                            Curated Collection 2024
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="text-[8vw] md:text-[6.5vw] font-black text-black uppercase leading-[0.85] tracking-tighter italic"
                        >
                            Explore Our <br />
                            <span className="bg-gradient-to-r from-black via-gray-600 to-black bg-clip-text text-transparent animate-gradient-x px-4">Exclusive</span> Fleet<span className="text-yellow-500">.</span>
                        </motion.h1>
                    </div>

                    {/* Filter & Search Dashboard Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 1 }}
                        className="bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white p-4 shadow-2xl flex flex-col lg:flex-row items-center gap-6"
                    >
                        {/* Categories List */}
                        <div className="flex flex-wrap items-center justify-center gap-2 flex-1">
                            {categories.map((cat, i) => (
                                <motion.button
                                    key={cat}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.05 + 0.6 }}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-8 py-3.5 rounded-full font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-500
                                        ${activeCategory === cat
                                            ? "bg-black text-white shadow-xl"
                                            : "bg-transparent text-gray-400 hover:text-black"
                                        }`}
                                >
                                    {cat}
                                </motion.button>
                            ))}
                        </div>

                        {/* Search Bar - Dashboard Style */}
                        <div className="flex items-center bg-white/60 rounded-[2rem] border border-white/50 px-6 py-1 w-full lg:w-96 shadow-sm group focus-within:ring-2 ring-black/5 transition-all">
                            <Search size={18} className="text-gray-400 group-focus-within:text-black transition-colors" />
                            <input
                                type="text"
                                placeholder="Search machines..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 bg-transparent border-none outline-none px-4 py-4 font-black uppercase text-[10px] tracking-widest text-black placeholder:text-gray-300"
                            />
                            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white cursor-pointer hover:bg-yellow-500 transition-colors">
                                <ChevronDown size={14} />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Cars Grid Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                {isLoading ? (
                    <div className="py-40 text-center">
                        <div className="inline-block w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                        <p className="mt-4 font-black uppercase text-[10px] tracking-widest text-gray-400">Syncing Fleet...</p>
                    </div>
                ) : filteredCars.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredCars.map((car, index) => (
                            <CarCard key={car._id} car={car} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="py-40 text-center">
                        <h2 className="text-3xl font-black text-black/20 uppercase italic">No cars found matching your criteria</h2>
                    </div>
                )}
            </section>

            <Footer />
        </main>
    );
}

export default function CarsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center">Loading fleet...</div>}>
            <CarsContent />
        </Suspense>
    );
}
