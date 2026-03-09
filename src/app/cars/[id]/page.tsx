"use client";

import { useParams } from "next/navigation";
import { Car } from "@/types";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import { Gauge, Settings2, Users, Fuel, ArrowLeft, CheckCircle2, Zap } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function CarDetailPage() {
    const params = useParams();
    const [car, setCar] = useState<Car | null>(null);
    const [activeImage, setActiveImage] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCar = async () => {
            if (!params.id) return;
            try {
                const data = await apiFetch(`/cars/${params.id}`);
                setCar(data);
            } catch (error) {
                console.error('Failed to fetch car:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCar();
    }, [params.id]);

    if (isLoading) return (
        <div className="h-screen flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black uppercase text-xs tracking-widest text-gray-400">Syncing Details...</p>
            </div>
        </div>
    );

    if (!car) return <div className="h-screen flex items-center justify-center">Car not found</div>;

    const specs = [
        { icon: <Users size={24} />, label: "Seats", value: `${car.seats} Person` },
        { icon: <Settings2 size={24} />, label: "Transmission", value: car.transmission },
        { icon: <Fuel size={24} />, label: "Fuel", value: car.fuelType },
        { icon: <Zap size={24} />, label: "Performance", value: "Premium" },
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <Link href="/cars" className="inline-flex items-center gap-2 text-gray-400 hover:text-black font-bold uppercase text-xs tracking-widest mb-12 transition-colors">
                    <ArrowLeft size={16} /> Back to Gallery
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Gallery */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative aspect-[16/10] bg-[#f6f2eb] rounded-[3rem] overflow-hidden"
                        >
                            <Image
                                src={resolveImageUrl(car.images[activeImage])}
                                alt={car.name}
                                fill
                                className="object-contain p-12"
                                priority
                            />
                        </motion.div>

                        <div className="grid grid-cols-3 gap-6">
                            {car.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(i)}
                                    className={`relative aspect-video rounded-2xl overflow-hidden border-4 transition-all
                                        ${activeImage === i ? "border-yellow-400 shadow-lg" : "border-transparent opacity-50 hover:opacity-100"}`}
                                >
                                    <Image src={resolveImageUrl(img)} alt={`${car.name} View ${i + 1}`} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-10"
                        >
                            <span className="text-yellow-600 font-bold text-sm uppercase tracking-[0.3em] mb-4 block">{car.brand}</span>
                            <h1 className="text-6xl md:text-8xl font-black text-black uppercase leading-[0.85] tracking-tighter mb-8">
                                {car.name}
                            </h1>
                            <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-xl">
                                {car.description}
                            </p>

                            <div className="grid grid-cols-2 gap-6 mb-12">
                                {specs.map((spec, i) => (
                                    <div key={i} className="flex items-center gap-5 p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-yellow-600 shadow-sm">
                                            {spec.icon}
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase">{spec.label}</p>
                                            <p className="text-lg font-black text-black">{spec.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Features List */}
                            <div className="space-y-4 mb-12">
                                {["Comprehensive Insurance Inc.", "24/7 Roadside Assistance", "Unlimited Kilometers"].map((f, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                            <CheckCircle2 size={14} />
                                        </div>
                                        <span className="text-gray-700 font-bold text-sm uppercase">{f}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto">
                                <div className="flex flex-col">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-bold text-black">₹</span>
                                        <span className="text-6xl font-black text-black">{car.pricePerDay.toLocaleString('en-IN')}</span>
                                    </div>
                                    <span className="text-gray-400 text-sm font-bold uppercase">per day</span>
                                </div>
                                <Link href={`/booking/${car._id}`} className="flex-1 w-full sm:w-auto">
                                    <button className="w-full py-6 px-12 bg-black text-white rounded-[2rem] font-black uppercase text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-black/20">
                                        Rent This Car
                                    </button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
