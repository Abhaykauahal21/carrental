"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { cars } from "@/data/cars";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function CarsContent() {
    const searchParams = useSearchParams();
    const queryCategory = searchParams.get("category");

    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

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
        <main className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            {/* Header Section */}
            <section className="pt-32 pb-20 px-6 bg-[linear-gradient(180deg,#f6f2eb_0%,#fcfaf7_100%)]">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div className="max-w-2xl">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="inline-block px-4 py-2 bg-yellow-400/20 rounded-full text-yellow-700 text-xs font-bold uppercase tracking-widest mb-4"
                            >
                                Car Collection
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-7xl font-black text-black uppercase leading-[0.9] tracking-tighter"
                            >
                                Explore Our <br /> <span className="text-yellow-600">Exclusive</span> Fleet
                            </motion.h1>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white p-2 rounded-[2rem] shadow-xl border border-gray-100 flex items-center md:min-w-[400px]"
                        >
                            <div className="pl-4 text-gray-400">
                                <Search size={20} />
                            </div>
                            <input
                                type="text"
                                placeholder="Search your dream car..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 bg-transparent border-none outline-none px-4 py-3 font-medium text-black placeholder:text-gray-300"
                            />
                            <button className="bg-black text-white p-4 rounded-[1.5rem] hover:scale-105 transition active:scale-95">
                                <SlidersHorizontal size={20} />
                            </button>
                        </motion.div>
                    </div>

                    {/* Categories Chips */}
                    <div className="flex flex-wrap gap-4">
                        {categories.map((cat, i) => (
                            <motion.button
                                key={cat}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 + 0.3 }}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-8 py-3 rounded-full font-bold text-sm uppercase tracking-wider transition-all
                                    ${activeCategory === cat
                                        ? "bg-black text-white shadow-xl scale-105"
                                        : "bg-white text-gray-400 hover:text-black border border-gray-100"
                                    }`}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cars Grid Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                {filteredCars.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredCars.map((car) => (
                            <CarCard key={car.id} car={car} />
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
