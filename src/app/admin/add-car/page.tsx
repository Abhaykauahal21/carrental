"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Check, Save, ArrowLeft, CheckCircle2 } from "lucide-react";
import { AdminFormSection, AdminInput, AdminSelect, AdminTextarea } from "@/components/admin/AdminForms";
import ImageUpload from "@/components/admin/ImageUpload";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AddCarPage() {
    const router = useRouter();
    const [images, setImages] = useState<string[]>([]);
    const [isAvailable, setIsAvailable] = useState(true);
    const [features, setFeatures] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const brands = [
        { label: "BMW", value: "BMW" },
        { label: "Audi", value: "Audi" },
        { label: "Mercedes", value: "Mercedes" },
        { label: "Toyota", value: "Toyota" },
        { label: "Tesla", value: "Tesla" },
        { label: "Mahindra", value: "Mahindra" },
        { label: "Tata", value: "Tata" },
    ];

    const categories = [
        { label: "SUV", value: "SUV" },
        { label: "Sedan", value: "Sedan" },
        { label: "Electric", value: "Electric" },
        { label: "Hatchback", value: "Hatchback" },
        { label: "Van", value: "Van" },
    ];

    const fuelTypes = [
        { label: "Petrol", value: "Petrol" },
        { label: "Diesel", value: "Diesel" },
        { label: "Electric", value: "Electric" },
        { label: "Hybrid", value: "Hybrid" },
    ];

    const transmissions = [
        { label: "Automatic", value: "Automatic" },
        { label: "Manual", value: "Manual" },
    ];

    const allFeatures = [
        "Air Conditioning", "GPS Navigation", "Bluetooth", "Sunroof", "Rear Camera", "Parking Sensors"
    ];

    const toggleFeature = (feature: string) => {
        setFeatures(prev =>
            prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setShowSuccess(true);

        setTimeout(() => {
            router.push("/admin/cars");
        }, 3000);
    };

    return (
        <div className="space-y-10">
            {/* Success Toast */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: -100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -100 }}
                        className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-black text-white px-8 py-5 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-white/10 backdrop-blur-xl"
                    >
                        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                            <Check size={20} />
                        </div>
                        <div>
                            <p className="font-black uppercase tracking-tighter">Car added successfully</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Redirecting to inventory...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <Link href="/admin/cars" className="inline-flex items-center gap-2 text-gray-400 hover:text-black font-bold uppercase text-[10px] tracking-widest mb-4 transition-colors">
                        <ArrowLeft size={14} /> Back to Inventory
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-black text-black uppercase tracking-tighter">Add New Vehicle</h1>
                    <p className="text-gray-400 font-bold uppercase text-xs tracking-[0.2em] mt-2">Enter the details of the new car for the platform</p>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Status</span>
                    <button
                        onClick={() => setIsAvailable(!isAvailable)}
                        className={`
                            px-6 py-3 rounded-full font-black uppercase text-[10px] tracking-widest transition-all
                            ${isAvailable ? "bg-green-100 text-green-600 border border-green-200" : "bg-red-100 text-red-600 border border-red-200"}
                        `}
                    >
                        {isAvailable ? "Available" : "Not Available"}
                    </button>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-black/5 border border-gray-100">
                <div className="space-y-12">
                    {/* Basic Info */}
                    <AdminFormSection
                        title="Basic Information"
                        description="Core details of the vehicle"
                    >
                        <AdminInput label="Car Name" placeholder="e.g. 911 GT3" required />
                        <AdminSelect label="Brand" options={brands} required />
                        <AdminSelect label="Category" options={categories} required />
                        <AdminInput label="Price Per Day ($)" type="number" placeholder="e.g. 800" required />
                    </AdminFormSection>

                    {/* Specifications */}
                    <AdminFormSection
                        title="Specifications"
                        description="Technical details and capacity"
                    >
                        <AdminSelect label="Fuel Type" options={fuelTypes} required />
                        <AdminSelect label="Transmission" options={transmissions} required />
                        <AdminInput label="Total Seats" type="number" placeholder="e.g. 2" required />
                        <div className="hidden md:block" /> {/* Spacer */}
                        <AdminTextarea label="Car Description" placeholder="Describe the vehicle's unique selling points and experience..." required />
                    </AdminFormSection>

                    {/* Features */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-black text-black uppercase tracking-tighter">Premium Features</h3>
                            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Select all that apply to this vehicle</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {allFeatures.map((feature) => (
                                <button
                                    key={feature}
                                    type="button"
                                    onClick={() => toggleFeature(feature)}
                                    className={`
                                        p-6 rounded-[2rem] border transition-all flex items-center justify-between group
                                        ${features.includes(feature)
                                            ? "border-black bg-black text-white shadow-xl shadow-black/10"
                                            : "border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200 text-gray-500"}
                                    `}
                                >
                                    <span className="font-bold uppercase text-[10px] tracking-widest">{feature}</span>
                                    <div className={`
                                        w-6 h-6 rounded-full flex items-center justify-center transition-colors
                                        ${features.includes(feature) ? "bg-white text-black" : "bg-white text-transparent group-hover:text-gray-100"}
                                    `}>
                                        <Check size={14} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Images */}
                    <ImageUpload images={images} setImages={setImages} />

                    {/* Submit Section */}
                    <div className="pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-3 text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                            <CheckCircle2 size={16} className="text-green-500" /> All fields are required for listing
                        </div>
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="flex-1 sm:flex-none px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest text-gray-400 hover:text-black hover:bg-gray-50 transition-all underline decoration-2 underline-offset-8"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 sm:flex-none px-12 py-5 bg-black text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-black/20 flex items-center justify-center gap-3 disabled:opacity-70"
                            >
                                {isSubmitting ? (
                                    <>Processing...</>
                                ) : (
                                    <>Add Vehicle <Plus size={18} /></>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
