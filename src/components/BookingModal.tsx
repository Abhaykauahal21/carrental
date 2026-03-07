"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Phone, User, FileText, Upload, ChevronRight, CheckCircle2 } from "lucide-react";
import { Car } from "@/data/cars";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface BookingModalProps {
    car: Car;
    isOpen: boolean;
    onClose: () => void;
}

export default function BookingModal({ car, isOpen, onClose }: BookingModalProps) {
    const [step, setStep] = useState(1);
    const router = useRouter();
    const [formData, setFormData] = useState({
        fullName: "",
        mobile: "",
        pickupLocation: "",
        pickupDate: "",
        returnDate: "",
        notes: ""
    });

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Skip actual document upload logic for UI only
        onClose();
        router.push("/booking-summary");
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                >
                    {/* Left Side: Car Info (Desktop) */}
                    <div className="hidden md:flex md:w-1/3 bg-[#f6f2eb] p-8 flex-col border-r border-gray-100">
                        <div className="mb-6">
                            <span className="text-yellow-600 font-bold text-xs uppercase tracking-widest">{car.brand}</span>
                            <h3 className="text-2xl font-black text-black uppercase leading-tight">{car.name}</h3>
                        </div>
                        <div className="relative aspect-video mb-6">
                            <Image src={car.images[0]} alt={car.name} fill className="object-contain" />
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-black/5">
                                <span className="text-gray-400 text-sm font-bold uppercase">Price</span>
                                <span className="text-black font-black">${car.pricePerDay}/day</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-black/5">
                                <span className="text-gray-400 text-sm font-bold uppercase">Transmission</span>
                                <span className="text-black font-black">{car.transmission}</span>
                            </div>
                        </div>
                        <div className="mt-auto py-6 px-4 bg-yellow-400 rounded-2xl text-center">
                            <p className="text-black/60 text-xs font-bold uppercase mb-1 tracking-tighter">Total Estimated</p>
                            <p className="text-black text-2xl font-black">${car.pricePerDay * 2}+</p>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                        <button
                            onClick={onClose}
                            className="absolute top-8 right-8 p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="mb-10">
                            <div className="flex items-center gap-2 mb-2">
                                {[1, 2, 3].map((s) => (
                                    <div
                                        key={s}
                                        className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= step ? "bg-black" : "bg-gray-100"}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Step {step} of 3</p>
                        </div>

                        {/* Steps */}
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-3xl font-black text-black uppercase tracking-tighter mb-8">Personal Details</h2>
                                    <div className="space-y-4">
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                required
                                                type="text"
                                                placeholder="Full Name"
                                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                                value={formData.fullName}
                                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                            />
                                        </div>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                required
                                                type="tel"
                                                placeholder="Mobile Number"
                                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                                value={formData.mobile}
                                                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        disabled={!formData.fullName || !formData.mobile}
                                        className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 mt-8 disabled:opacity-50"
                                    >
                                        Next Component <ChevronRight size={18} />
                                    </button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-3xl font-black text-black uppercase tracking-tighter mb-8">Booking info</h2>
                                    <div className="space-y-4">
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <select
                                                required
                                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium appearance-none"
                                                value={formData.pickupLocation}
                                                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                                            >
                                                <option value="">Select Pickup Location</option>
                                                <option value="Airport">International Airport</option>
                                                <option value="Downtown">Downtown Showroom</option>
                                                <option value="Hotel">Grand Hyatt Hotel</option>
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                <input
                                                    required
                                                    type="date"
                                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                                    value={formData.pickupDate}
                                                    onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                                                />
                                            </div>
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                <input
                                                    required
                                                    type="date"
                                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                                    value={formData.returnDate}
                                                    onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <button
                                            type="button"
                                            onClick={handleBack}
                                            className="px-8 py-5 border-2 border-black/5 rounded-2xl font-black uppercase text-sm"
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleNext}
                                            disabled={!formData.pickupLocation || !formData.pickupDate || !formData.returnDate}
                                            className="flex-1 py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            Continue <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-3xl font-black text-black uppercase tracking-tighter mb-8">Upload Documents</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="p-8 border-2 border-dashed border-gray-100 rounded-[2rem] bg-gray-50/50 flex flex-col items-center text-center group hover:bg-white hover:border-yellow-400 transition-all cursor-pointer">
                                            <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                                <Upload className="text-yellow-600" />
                                            </div>
                                            <p className="font-bold text-sm uppercase">Driving License</p>
                                            <p className="text-xs text-gray-400 mt-1">PDF or JPEG (Max 5MB)</p>
                                        </div>
                                        <div className="p-8 border-2 border-dashed border-gray-100 rounded-[2rem] bg-gray-50/50 flex flex-col items-center text-center group hover:bg-white hover:border-yellow-400 transition-all cursor-pointer">
                                            <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                                <Upload className="text-yellow-600" />
                                            </div>
                                            <p className="font-bold text-sm uppercase">Aadhar Card</p>
                                            <p className="text-xs text-gray-400 mt-1">PDF or JPEG (Max 5MB)</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <button
                                            type="button"
                                            onClick={handleBack}
                                            className="px-8 py-5 border-2 border-black/5 rounded-2xl font-black uppercase text-sm"
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 py-5 bg-yellow-400 text-black rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] shadow-xl"
                                        >
                                            Complete Booking <CheckCircle2 size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
