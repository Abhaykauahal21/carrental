"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin, CreditCard, ArrowRight, Download, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { apiFetch, resolveImageUrl } from "@/lib/api";
import { Car } from "@/types";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SummaryContent() {
    const searchParams = useSearchParams();
    const carId = searchParams.get("id");
    const bookingId = searchParams.get("bookingId");
    const status = searchParams.get("status");

    const [car, setCar] = useState<Car | null>(null);
    const [booking, setBooking] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (carId) {
                    const carData = await apiFetch(`/cars/${carId}`);
                    setCar(carData);
                }
                if (bookingId) {
                    // Assuming there's an endpoint to get booking by ID or we use admin fetch if needed
                    // For now, let's assume public can view their own summary if they have the ID
                    const bookingData = await apiFetch(`/bookings/${bookingId}`);
                    setBooking(bookingData);
                }
            } catch (err) {
                console.error("Failed to fetch data for summary", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [carId, bookingId]);

    if (isLoading) return <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center font-black uppercase tracking-widest italic">Preparing Voucher...</div>;
    if (!car) return <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center font-black uppercase tracking-widest italic text-red-500">Booking Reference Not Found</div>;

    const isSuccess = status === "success";
    const isFailed = status === "failed";

    return (
        <main className="min-h-screen bg-[#fcfaf7]">
            <Navbar />

            <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100"
                >
                    {/* Header: Status Message */}
                    <div className={`${isFailed ? 'bg-red-50' : 'bg-green-50'} p-12 text-center border-b ${isFailed ? 'border-red-100' : 'border-green-100'}`}>
                        <div className={`w-20 h-20 ${isFailed ? 'bg-red-500' : 'bg-green-500'} rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl ${isFailed ? 'shadow-red-200' : 'shadow-green-200'}`}>
                            {isFailed ? <ArrowRight className="rotate-45" size={40} /> : <CheckCircle2 size={40} />}
                        </div>
                        <h1 className="text-4xl font-black text-black uppercase tracking-tighter mb-2">
                            {isFailed ? 'Payment Failed' : isSuccess ? 'Booking Confirmed!' : 'Booking Received'}
                        </h1>
                        <p className={`${isFailed ? 'text-red-700' : 'text-green-700'} font-bold uppercase text-xs tracking-widest`}>
                            {bookingId ? `Booking ID: #${bookingId.slice(-6).toUpperCase()}` : 'Processing Transaction...'}
                        </p>
                    </div>

                    <div className="p-8 md:p-12">
                        {/* Car Summary */}
                        <div className="flex flex-col md:flex-row items-center gap-10 mb-12 p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                            <div className="relative w-full md:w-1/3 aspect-video">
                                <img src={resolveImageUrl(car.images[0])} alt={car.name} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <span className="text-yellow-600 font-bold text-xs uppercase tracking-widest">{car.brand}</span>
                                <h2 className="text-3xl font-black text-black uppercase leading-tight mb-2">{car.name}</h2>
                                <p className="text-gray-400 text-sm font-bold uppercase">{car.category} • {car.transmission}</p>
                            </div>
                        </div>

                        {/* Booking Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            <div className="space-y-6">
                                <h3 className="text-lg font-black uppercase tracking-tighter border-b border-gray-100 pb-4">Schedule & Location</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400">
                                            <Calendar size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase">Dates</p>
                                            <p className="text-black font-black">
                                                {booking
                                                    ? `${new Date(booking.pickupDate).toLocaleDateString()} - ${new Date(booking.returnDate).toLocaleDateString()}`
                                                    : 'Dates Pending'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase">Pickup & Drop</p>
                                            <p className="text-black font-black">{booking?.pickupLocation || 'Elite Terminal Location'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-lg font-black uppercase tracking-tighter border-b border-gray-100 pb-4">Verification Status</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                        <span className="text-sm font-bold text-gray-700">Customer</span>
                                        <span className="text-xs font-black text-black uppercase">{booking?.customer?.name || 'Guest User'}</span>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                        <span className="text-sm font-bold text-gray-700">Driver Mode</span>
                                        <span className="text-xs font-black text-yellow-600 uppercase">{booking?.driverOption || 'Self Drive'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Breakdown */}
                        <div className="bg-black rounded-[2.5rem] p-10 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
                                        <CreditCard size={20} className="text-yellow-400" />
                                        {isSuccess ? 'Transaction Complete' : 'Payment Summary'}
                                    </h3>
                                    <span className={`px-4 py-1.5 ${isSuccess ? 'bg-green-400/20 text-green-400 border-green-400/30' : 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30'} rounded-full text-[10px] font-black uppercase tracking-widest border`}>
                                        {isSuccess ? 'PAID' : isFailed ? 'FAILED' : 'PENDING'}
                                    </span>
                                </div>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-white/60 font-bold uppercase text-xs">
                                        <span>Total Amount</span>
                                        <span>₹{booking?.totalAmount?.toLocaleString('en-IN') || (car.pricePerDay * 2).toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between text-white/60 font-bold uppercase text-xs">
                                        <span>Insurance & Service</span>
                                        <span>Included</span>
                                    </div>
                                    <div className="flex justify-between border-t border-white/10 pt-4 mt-4">
                                        <span className="text-xl font-black uppercase tracking-tighter">
                                            {isSuccess ? 'Paid via Razorpay' : 'Advance to Pay (40%)'}
                                        </span>
                                        <span className="text-3xl font-black text-yellow-400">
                                            ₹{booking?.paidAmount?.toLocaleString('en-IN') || (car.pricePerDay * 0.4).toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                </div>
                                {!isSuccess && !isFailed && (
                                    <Link href={`/booking/${car._id}`}>
                                        <button className="w-full py-5 bg-yellow-400 text-black rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-xl shadow-yellow-400/10">
                                            Restart Booking Process <ArrowRight size={18} />
                                        </button>
                                    </Link>
                                )}
                                {isFailed && (
                                    <Link href={`/booking/${car._id}`}>
                                        <button className="w-full py-5 bg-red-500 text-white rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                                            Try Payment Again <ArrowRight size={18} />
                                        </button>
                                    </Link>
                                )}
                                {isSuccess && (
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                                        <p className="text-white/60 text-[10px] font-bold uppercase">
                                            A confirmation email with the invoice has been sent to your inbox.
                                        </p>
                                    </div>
                                )}
                            </div>
                            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-yellow-400 opacity-10 rounded-full blur-3xl" />
                        </div>

                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => {
                                    if (bookingId) {
                                        window.open(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${bookingId}/invoice`, '_blank');
                                    }
                                }}
                                disabled={!isSuccess}
                                className="flex-1 py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all disabled:opacity-50"
                            >
                                <Download size={16} /> Download Voucher
                            </button>
                            <button
                                onClick={() => window.history.back()}
                                className="flex-1 py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
                            >
                                Edit Booking
                            </button>
                            <Link href="/" className="flex-1">
                                <button className="w-full py-4 border-2 border-black/5 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
                                    Return Home
                                </button>
                            </Link>
                        </div>
                    </div>
                </motion.div>

                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2 text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">
                        <ShieldCheck size={14} className="text-green-500" /> SECURE SSL ENCRYPTED TRANSACTION
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

export default function BookingSummaryPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center font-black uppercase tracking-widest">Generating Summary...</div>}>
            <SummaryContent />
        </Suspense>
    );
}
