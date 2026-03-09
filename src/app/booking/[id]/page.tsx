"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Calendar, MapPin, User, Phone, FileText, ArrowUpRight, ChevronLeft, ShieldCheck, CreditCard, Clock } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { Car } from "@/types";

export default function BookingPage() {
    const params = useParams();
    const router = useRouter();
    const carId = params.id as string;
    const [car, setCar] = useState<Car | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCar = async () => {
            try {
                const data = await apiFetch(`/cars/${carId}`);
                setCar(data);
            } catch (err) {
                console.error("Failed to fetch car", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCar();
    }, [carId]);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        pickupDate: "",
        returnDate: "",
        driverOption: "Self Drive" as "Self Drive" | "With Driver",
    });
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [isFocused, setIsFocused] = useState<string | null>(null);

    // Mouse tilt for the car showcase
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), { damping: 20, stiffness: 150 });
    const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), { damping: 20, stiffness: 150 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width);
        mouseY.set((e.clientY - rect.top) / rect.height);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (!car) return;
        setIsSubmitting(true);
        try {
            const { booking, razorpayOrder } = await apiFetch('/bookings', {
                method: 'POST',
                body: JSON.stringify({
                    carId: car._id,
                    customer: {
                        name: formData.fullName,
                        email: formData.email,
                        phone: formData.phone
                    },
                    pickupLocation: formData.location,
                    dropLocation: formData.location,
                    pickupDate: formData.pickupDate,
                    returnDate: formData.returnDate,
                    driverOption: formData.driverOption
                })
            });

            // DEMO MODE: Bypass Razorpay modal and call verification directly with mock data
            const mockResponse = {
                razorpay_order_id: razorpayOrder.id,
                razorpay_payment_id: "PAYID_MOCK_" + Date.now(),
                razorpay_signature: "MOCK_SIGNATURE"
            };

            try {
                await apiFetch('/bookings/verify', {
                    method: 'POST',
                    body: JSON.stringify(mockResponse)
                });
                router.push(`/booking-summary?id=${car._id}&bookingId=${booking._id}&status=success`);
            } catch (err) {
                console.error('Verification failed:', err);
                router.push(`/booking-summary?id=${car._id}&status=failed`);
            }
            return;

            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                name: "Elite Car Rental",
                description: `Booking for ${car?.brand} ${car?.name}`,
                order_id: razorpayOrder.id,
                handler: async function (response: any) {
                    try {
                        await apiFetch('/bookings/verify', {
                            method: 'POST',
                            body: JSON.stringify(response)
                        });
                        router.push(`/booking-summary?id=${car?._id}&bookingId=${booking._id}&status=success`);
                    } catch (err) {
                        console.error('Verification failed:', err);
                        router.push(`/booking-summary?id=${car?._id}&status=failed`);
                    }
                },
                prefill: {
                    name: formData.fullName,
                    email: formData.email,
                    contact: formData.phone
                },
                theme: { color: "#EAB308" }
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error) {
            console.error("Booking failed", error);
            alert("Checkout failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) return (
        <div className="min-h-screen bg-[#f6f2eb] flex items-center justify-center">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-black border-t-yellow-500 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="font-black uppercase text-[10px] tracking-[0.3em]">Opening Vault...</p>
            </div>
        </div>
    );

    if (!car) return <div>Car not found</div>;

    return (
        <main className="min-h-screen bg-[#f6f2eb] overflow-x-hidden">
            <Navbar />

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row min-h-screen pt-20">

                {/* Left Side: Car Showcase (Sticky) */}
                <div className="lg:w-[45%] bg-[#f6f2eb] p-8 lg:p-16 flex flex-col justify-center relative lg:sticky lg:top-20 lg:h-[calc(100vh-80px)]">

                    {/* Background Watermark */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03] z-0">
                        <span className="text-[20vw] font-black uppercase tracking-tighter italic">RESERVE</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10"
                    >
                        <button
                            onClick={() => router.back()}
                            className="flex items-center gap-3 text-gray-400 font-black uppercase text-[10px] tracking-[0.4em] mb-12 hover:text-black transition-all group"
                        >
                            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Selection
                        </button>

                        <div className="mb-12">
                            <span className="px-4 py-1.5 bg-yellow-400/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-yellow-700 border border-yellow-400/10 mb-6 inline-block">
                                Concierge Booking — Step {step} of 3
                            </span>
                            <h1 className="text-6xl md:text-7xl font-black text-black uppercase tracking-tighter leading-[0.85] italic mb-4">
                                {car.name}
                            </h1>
                            <p className="text-gray-400 text-xs font-black uppercase tracking-[0.4em]">
                                {car.brand} • {car.category}
                            </p>
                        </div>

                        {/* Interactive Car Display */}
                        <motion.div
                            onMouseMove={handleMouseMove}
                            onMouseLeave={() => { mouseX.set(0.5); mouseY.set(0.5); }}
                            style={{ rotateX, rotateY, perspective: 1000 }}
                            className="relative aspect-[16/10] w-full cursor-crosshair group mb-12"
                        >
                            <Image
                                src={resolveImageUrl(car?.images[0] || "")}
                                alt={car?.name || "Car"}
                                fill
                                className="object-contain drop-shadow-[0_50px_50px_rgba(0,0,0,0.15)] group-hover:drop-shadow-[0_80px_80px_rgba(0,0,0,0.25)] transition-all duration-700"
                            />
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-4 bg-black/10 blur-3xl rounded-full opacity-60" />
                        </motion.div>

                        {/* Summary Details */}
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { icon: Clock, label: "Price/Day", val: `₹${car.pricePerDay.toLocaleString('en-IN')}` },
                                { icon: ShieldCheck, label: "Insurance", val: "Premium" },
                                { icon: CreditCard, label: "Deposit", val: car ? `₹${(car.pricePerDay * 0.4).toFixed(0)}` : "0" }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/40 backdrop-blur-md p-5 rounded-3xl border border-white/50">
                                    <item.icon size={18} className="text-yellow-600 mb-3" />
                                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400 mb-1">{item.label}</p>
                                    <p className="text-sm font-black text-black uppercase">{item.val}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Concierge Form */}
                <div className="lg:w-[55%] bg-white lg:rounded-l-[4rem] shadow-[-40px_0_80px_-20px_rgba(0,0,0,0.05)] p-8 lg:p-20 z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        className="max-w-2xl mx-auto"
                    >
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-10"
                                    >
                                        <div className="mb-16">
                                            <h2 className="text-4xl font-black text-black uppercase tracking-tighter italic mb-4">
                                                Personal Details<span className="text-yellow-500">.</span>
                                            </h2>
                                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Provide your info for the contract.</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="relative group">
                                                <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "fullName" ? "text-yellow-600" : "text-gray-400"}`}>Full Name</label>
                                                <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "fullName" ? "border-black" : "border-gray-100"}`}>
                                                    <User size={18} className={`${isFocused === "fullName" ? "text-black" : "text-gray-300"} transition-colors`} />
                                                    <input
                                                        required
                                                        id="fullName"
                                                        value={formData.fullName}
                                                        onChange={handleInputChange}
                                                        onFocus={() => setIsFocused("fullName")}
                                                        onBlur={() => setIsFocused(null)}
                                                        type="text"
                                                        placeholder="Alexander Pierce"
                                                        className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black placeholder:text-gray-200"
                                                    />
                                                </div>
                                            </div>
                                            <div className="relative group">
                                                <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "email" ? "text-yellow-600" : "text-gray-400"}`}>Email</label>
                                                <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "email" ? "border-black" : "border-gray-100"}`}>
                                                    <FileText size={18} className={`${isFocused === "email" ? "text-black" : "text-gray-300"} transition-colors`} />
                                                    <input
                                                        required
                                                        id="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        onFocus={() => setIsFocused("email")}
                                                        onBlur={() => setIsFocused(null)}
                                                        type="email"
                                                        placeholder="alex@example.com"
                                                        className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black placeholder:text-gray-200"
                                                    />
                                                </div>
                                            </div>
                                            <div className="relative group md:col-span-2">
                                                <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "phone" ? "text-yellow-600" : "text-gray-400"}`}>Phone</label>
                                                <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "phone" ? "border-black" : "border-gray-100"}`}>
                                                    <Phone size={18} className={`${isFocused === "phone" ? "text-black" : "text-gray-300"} transition-colors`} />
                                                    <input
                                                        required
                                                        id="phone"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        onFocus={() => setIsFocused("phone")}
                                                        onBlur={() => setIsFocused(null)}
                                                        type="tel"
                                                        placeholder="+91 00000 00000"
                                                        className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black placeholder:text-gray-200"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-10"
                                    >
                                        <div className="mb-16">
                                            <h2 className="text-4xl font-black text-black uppercase tracking-tighter italic mb-4">
                                                Rental Details<span className="text-yellow-500">.</span>
                                            </h2>
                                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">When and where do you need the machine?</p>
                                        </div>

                                        <div className="space-y-10">
                                            <div className="relative group">
                                                <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "location" ? "text-yellow-600" : "text-gray-400"}`}>Pickup Location</label>
                                                <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "location" ? "border-black" : "border-gray-100"}`}>
                                                    <MapPin size={18} className={`${isFocused === "location" ? "text-black" : "text-gray-300"} transition-colors`} />
                                                    <input
                                                        required
                                                        id="location"
                                                        value={formData.location}
                                                        onChange={handleInputChange}
                                                        onFocus={() => setIsFocused("location")}
                                                        onBlur={() => setIsFocused(null)}
                                                        type="text"
                                                        placeholder="e.g. Downtown Airport"
                                                        className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black placeholder:text-gray-200"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                <div className="relative group">
                                                    <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "pickupDate" ? "text-yellow-600" : "text-gray-400"}`}>Pickup Date</label>
                                                    <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "pickupDate" ? "border-black" : "border-gray-100"}`}>
                                                        <Calendar size={18} className={`${isFocused === "pickupDate" ? "text-black" : "text-gray-300"} transition-colors`} />
                                                        <input
                                                            required
                                                            id="pickupDate"
                                                            value={formData.pickupDate}
                                                            onChange={handleInputChange}
                                                            onFocus={() => setIsFocused("pickupDate")}
                                                            onBlur={() => setIsFocused(null)}
                                                            type="date"
                                                            className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="relative group">
                                                    <label className={`absolute left-0 -top-6 text-[8px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${isFocused === "returnDate" ? "text-yellow-600" : "text-gray-400"}`}>Return Date</label>
                                                    <div className={`flex items-center gap-4 border-b-2 py-4 transition-all duration-500 ${isFocused === "returnDate" ? "border-black" : "border-gray-100"}`}>
                                                        <Calendar size={18} className={`${isFocused === "returnDate" ? "text-black" : "text-gray-300"} transition-colors`} />
                                                        <input
                                                            required
                                                            id="returnDate"
                                                            value={formData.returnDate}
                                                            onChange={handleInputChange}
                                                            onFocus={() => setIsFocused("returnDate")}
                                                            onBlur={() => setIsFocused(null)}
                                                            type="date"
                                                            className="w-full bg-transparent outline-none font-black uppercase text-xs tracking-widest text-black"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-10"
                                    >
                                        <div className="mb-16">
                                            <h2 className="text-4xl font-black text-black uppercase tracking-tighter italic mb-4">
                                                Final Review<span className="text-yellow-500">.</span>
                                            </h2>
                                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Check everything before the transaction.</p>
                                        </div>

                                        <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100 space-y-6">
                                            <div className="flex justify-between items-center py-4 border-b border-black/5">
                                                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Driver Mode</span>
                                                <select
                                                    id="driverOption"
                                                    value={formData.driverOption}
                                                    onChange={handleInputChange}
                                                    className="bg-black text-white px-6 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest outline-none"
                                                >
                                                    <option value="Self Drive">Self Drive</option>
                                                    <option value="With Driver">With Driver</option>
                                                </select>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Total to Pay (Advance)</span>
                                                <span className="text-2xl font-black text-black tracking-tighter">₹{(car.pricePerDay * 0.4).toLocaleString('en-IN')}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 p-6 bg-green-50 rounded-3xl border border-green-100">
                                            <ShieldCheck className="text-green-600" size={24} />
                                            <div>
                                                <p className="text-green-900 font-black uppercase text-[9px] tracking-widest">Secure Checkout</p>
                                                <p className="text-green-700 text-[8px] font-bold uppercase">Razorpay Encrypted Payment</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* CTAs */}
                            <div className="pt-10 flex gap-4">
                                {step > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => setStep(step - 1)}
                                        className="px-10 py-6 border-2 border-black/5 rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-gray-50 transition-all"
                                    >
                                        Back
                                    </button>
                                )}
                                <Magnetic>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-1 py-6 bg-black text-white rounded-3xl font-black uppercase tracking-[0.4em] text-[10px] group/submit relative overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] transition-all hover:scale-[1.02] flex items-center justify-center gap-4 disabled:opacity-50"
                                    >
                                        <span className="relative z-10">{isSubmitting ? "Processing..." : step === 3 ? "Complete Booking" : "Next Step"}</span>
                                        <ArrowUpRight size={18} className="relative z-10 text-yellow-500 group-hover/submit:translate-x-1 group-hover/submit:-translate-y-1 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover/submit:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                                    </button>
                                </Magnetic>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
