"use client";

import { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ImageUploadProps {
    images: File[];
    setImages: React.Dispatch<React.SetStateAction<File[]>>;
    maxImages?: number;
}

export default function ImageUpload({ images, setImages, maxImages = 5 }: ImageUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previews, setPreviews] = useState<string[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        addImages(files);
    };

    const addImages = (files: File[]) => {
        const remainingSlots = maxImages - images.length;
        const filesToAdd = files.slice(0, remainingSlots);

        setImages(prev => [...prev, ...filesToAdd].slice(0, maxImages));

        filesToAdd.forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result;
                if (typeof result === "string") {
                    setPreviews((prev) => [...prev, result].slice(0, maxImages));
                }
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
        setPreviews(previews.filter((_, i) => i !== index));
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        addImages(files);
    };

    return (
        <div className="space-y-6 md:col-span-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                Car Gallery ({images.length}/{maxImages})
            </label>

            <div
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`
                    relative h-64 border-2 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden
                    ${isDragging ? "border-black bg-black/5 scale-[0.99]" : "border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200"}
                `}
            >
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />

                <div className="bg-white w-16 h-16 rounded-full shadow-sm flex items-center justify-center text-gray-400 mb-4">
                    <Upload size={24} />
                </div>
                <p className="text-sm font-black uppercase tracking-tighter text-black">Drag & Drop or Click to Upload</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">Maximum {maxImages} high-quality images</p>
            </div>

            {/* Previews */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                <AnimatePresence>
                    {previews.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 group shadow-sm bg-gray-50"
                        >
                            <Image src={img} alt={`Preview ${i}`} fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeImage(i);
                                    }}
                                    className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-90 transition-transform"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
