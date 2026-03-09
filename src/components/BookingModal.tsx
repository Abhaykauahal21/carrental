"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Phone, User, ChevronRight, CheckCircle2, ChevronDown, Mail } from "lucide-react";
import { Car } from "@/types";
import { apiFetch, resolveImageUrl } from "@/lib/api";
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
        email: "",
        mobile: "",
        pickupLocation: "",
        pickupDate: "",
        returnDate: "",
        driverOption: "Self Drive" as "Self Drive" | "With Driver",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // 1. Create Booking & Razorpay Order
            const { booking, razorpayOrder } = await apiFetch('/bookings', {
                method: 'POST',
                body: JSON.stringify({
                    carId: car._id,
                    customer: {
                        name: formData.fullName,
                        email: formData.email,
                        phone: formData.mobile
                    },
                    pickupLocation: formData.pickupLocation,
                    dropLocation: formData.pickupLocation, // Using pickup for now as simplified drop
                    pickupDate: formData.pickupDate,
                    returnDate: formData.returnDate,
                    driverOption: formData.driverOption
                })
            });

            // 2. Open Razorpay Checkouts
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                name: "Elite Car Rental",
                description: `Booking for ${car.brand} ${car.name}`,
                order_id: razorpayOrder.id,
                handler: async function (response: any) {
                    try {
                        await apiFetch('/bookings/verify', {
                            method: 'POST',
                            body: JSON.stringify(response)
                        });
                        router.push(`/payment?status=success&bookingId=${booking._id}`);
                        onClose();
                    } catch (err) {
                        console.error('Verification failed:', err);
                        router.push(`/payment?status=failed`);
                    }
                },
                prefill: {
                    name: formData.fullName,
                    email: formData.email,
                    contact: formData.mobile
                },
                theme: { color: "#EAB308" }
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();

        } catch (error) {
            console.error('Booking failed:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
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
                            <Image src={resolveImageUrl(car.images[0])} alt={car.name} fill className="object-contain" />
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-3 border-b border-black/5">
                                <span className="text-gray-400 text-sm font-bold uppercase">Price</span>
                                <span className="text-black font-black">₹{car.pricePerDay.toLocaleString('en-IN')}/day</span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-black/5">
                                <span className="text-gray-400 text-sm font-bold uppercase">Transmission</span>
                                <span className="text-black font-black">{car.transmission}</span>
                            </div>
                        </div>
                        <div className="mt-auto py-6 px-4 bg-yellow-400 rounded-2xl text-center">
                            <p className="text-black/60 text-xs font-bold uppercase mb-1 tracking-tighter">Premium Experience</p>
                            <p className="text-black text-2xl font-black">Elite Fleet</p>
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
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                required
                                                type="email"
                                                placeholder="Email Address"
                                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-black outline-none transition-all font-medium"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                                        disabled={!formData.fullName || !formData.email || !formData.mobile}
                                        className="w-full py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 mt-8 disabled:opacity-50"
                                    >
                                        Next <ChevronRight size={18} />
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
                                                <option value="Hotel">Hotel / Residence</option>
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Pickup Date</label>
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
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Return Date</label>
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
                                    <h2 className="text-3xl font-black text-black uppercase tracking-tighter mb-8">Final Review</h2>

                                    <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100 space-y-6">
                                        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-black/5">
                                            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Driver Mode</span>
                                            <div className="relative">
                                                <select
                                                    className="appearance-none bg-black text-white px-6 py-2 rounded-xl font-bold text-xs uppercase cursor-pointer pr-10"
                                                    value={formData.driverOption}
                                                    onChange={(e) => setFormData({ ...formData, driverOption: e.target.value as any })}
                                                >
                                                    <option value="Self Drive">Self Drive</option>
                                                    <option value="With Driver">With Driver</option>
                                                </select>
                                                <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Pricing Overview</p>
                                            <div className="flex justify-between">
                                                <span className="text-sm font-medium">Rental Charges</span>
                                                <span className="font-black italic">₹{car.pricePerDay.toLocaleString('en-IN')} / day</span>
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
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex-1 py-5 bg-yellow-400 text-black rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] shadow-xl disabled:opacity-50"
                                        >
                                            {isSubmitting ? "Processing..." : <>Pay Now & Book <CheckCircle2 size={18} /></>}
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
