"use client";

import Image from "next/image";
import { Gauge, Settings2, Users, Fuel, Tag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Car } from "@/data/cars";

interface CarCardProps {
    car: Car;
}

export default function CarCard({ car }: CarCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-gray-100/50 flex flex-col h-full"
        >
            {/* Car Image Container */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#f6f2eb]">
                <Image
                    src={car.images[0]}
                    alt={car.name}
                    fill
                    className="object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-black/5 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-black/60">
                        {car.brand}
                    </span>
                </div>
                <div className="absolute top-6 right-6">
                    <span className="px-4 py-2 bg-yellow-400 text-black rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                        {car.category}
                    </span>
                </div>
            </div>

            {/* Content Container */}
            <div className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-2xl font-black text-black uppercase leading-tight">
                            {car.name}
                        </h3>
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-1">
                            {car.brand} {car.category}
                        </p>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-black">$</span>
                            <span className="text-3xl font-black text-black">{car.pricePerDay}</span>
                        </div>
                        <span className="text-gray-400 text-xs font-bold uppercase tracking-tighter">/ per day</span>
                    </div>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                        <Users size={18} className="text-yellow-600" />
                        <span className="text-sm font-bold text-gray-700">{car.seats} Seats</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                        <Settings2 size={18} className="text-yellow-600" />
                        <span className="text-sm font-bold text-gray-700 truncate">{car.transmission}</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                        <Fuel size={18} className="text-yellow-600" />
                        <span className="text-sm font-bold text-gray-700">{car.fuelType}</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                        <Gauge size={18} className="text-yellow-600" />
                        <span className="text-sm font-bold text-gray-700">Sport</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-auto">
                    <Link href={`/cars/${car.id}`} className="flex-1">
                        <button className="w-full py-4 px-6 rounded-2xl border-2 border-black/5 font-bold hover:bg-black/5 transition-all text-sm uppercase">
                            Details
                        </button>
                    </Link>
                    <Link href={`/booking/${car.id}`} className="flex-[1.5]">
                        <button className="w-full py-4 px-6 rounded-2xl bg-black text-white font-bold hover:scale-[1.02] active:scale-[0.98] transition-all text-sm uppercase flex items-center justify-center gap-2 group/btn">
                            Rent Car
                            <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                        </button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
