"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Check, ArrowLeft, CheckCircle2 } from "lucide-react";
import { AdminFormSection, AdminInput, AdminSelect, AdminTextarea } from "@/components/admin/AdminForms";
import ImageUpload from "@/components/admin/ImageUpload";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { adminApiFetch } from "@/lib/api";

export default function AddCarPage() {
    const router = useRouter();
    const [images, setImages] = useState<File[]>([]);
    const [isAvailable, setIsAvailable] = useState(true);
    const [features, setFeatures] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Form states
    const [formData, setFormData] = useState({
        name: "",
        brand: "BMW",
        category: "SUV",
        pricePerDay: "",
        fuelType: "Petrol",
        transmission: "Automatic",
        seats: "4",
        description: ""
    });

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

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
        if (images.length === 0) {
            alert("Please upload at least one image");
            return;
        }

        setIsSubmitting(true);

        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('brand', formData.brand);
            data.append('category', formData.category);
            data.append('pricePerDay', formData.pricePerDay);
            data.append('fuelType', formData.fuelType);
            data.append('transmission', formData.transmission);
            data.append('seats', formData.seats);
            data.append('description', formData.description);
            data.append('availability', isAvailable.toString());
            data.append('features', JSON.stringify(features));

            images.forEach((file) => {
                data.append('images', file);
            });

            // Using fetch directly because adminApiFetch is for JSON
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: data
            });

            if (!response.ok) throw new Error('Failed to add car');

            setIsSubmitting(false);
            setShowSuccess(true);

            setTimeout(() => {
                router.push("/admin/cars");
            }, 3000);
        } catch (error) {
            console.error('Add car failed:', error);
            alert('Failed to add car. Please check your inputs.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-10">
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
                        type="button"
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

            <form onSubmit={handleSubmit} className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-black/5 border border-gray-100">
                <div className="space-y-12">
                    <AdminFormSection title="Basic Information" description="Core details of the vehicle">
                        <AdminInput
                            label="Car Name"
                            placeholder="e.g. 911 GT3"
                            required
                            value={formData.name}
                            onChange={(e) => updateField('name', e.target.value)}
                        />
                        <AdminSelect
                            label="Brand"
                            options={brands}
                            required
                            value={formData.brand}
                            onChange={(e) => updateField('brand', e.target.value)}
                        />
                        <AdminSelect
                            label="Category"
                            options={categories}
                            required
                            value={formData.category}
                            onChange={(e) => updateField('category', e.target.value)}
                        />
                        <AdminInput
                            label="Price Per Day (₹)"
                            type="number"
                            placeholder="e.g. 50000"
                            required
                            value={formData.pricePerDay}
                            onChange={(e) => updateField('pricePerDay', e.target.value)}
                        />
                    </AdminFormSection>

                    <AdminFormSection title="Specifications" description="Technical details and capacity">
                        <AdminSelect
                            label="Fuel Type"
                            options={fuelTypes}
                            required
                            value={formData.fuelType}
                            onChange={(e) => updateField('fuelType', e.target.value)}
                        />
                        <AdminSelect
                            label="Transmission"
                            options={transmissions}
                            required
                            value={formData.transmission}
                            onChange={(e) => updateField('transmission', e.target.value)}
                        />
                        <AdminInput
                            label="Total Seats"
                            type="number"
                            placeholder="e.g. 2"
                            required
                            value={formData.seats}
                            onChange={(e) => updateField('seats', e.target.value)}
                        />
                        <div className="hidden md:block" />
                        <AdminTextarea
                            label="Car Description"
                            placeholder="Describe the vehicle's unique selling points..."
                            required
                            value={formData.description}
                            onChange={(e) => updateField('description', e.target.value)}
                        />
                    </AdminFormSection>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-black text-black uppercase tracking-tighter">Premium Features</h3>
                            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Select all that apply</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {allFeatures.map((feature) => (
                                <button
                                    key={feature}
                                    type="button"
                                    onClick={() => toggleFeature(feature)}
                                    className={`
                                        p-6 rounded-[2rem] border transition-all flex items-center justify-between group
                                        ${features.includes(feature) ? "border-black bg-black text-white" : "border-gray-100 bg-gray-50 text-gray-500"}
                                    `}
                                >
                                    <span className="font-bold uppercase text-[10px] tracking-widest">{feature}</span>
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${features.includes(feature) ? "bg-white text-black" : "bg-white text-transparent"}`}>
                                        <Check size={14} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <ImageUpload images={images} setImages={setImages} />

                    <div className="pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-3 text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                            <CheckCircle2 size={16} className="text-green-500" /> All fields are required
                        </div>
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="px-10 py-5 rounded-2xl font-black uppercase text-xs text-gray-400 hover:text-black transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 sm:flex-none px-12 py-5 bg-black text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-all disabled:opacity-70 flex items-center justify-center gap-3"
                            >
                                {isSubmitting ? "Processing..." : <>Add Vehicle <Plus size={18} /></>}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
