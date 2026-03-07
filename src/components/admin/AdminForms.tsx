"use client";

import { motion } from "framer-motion";

export function AdminFormSection({ title, children, description }: { title: string; children: React.ReactNode; description?: string }) {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-xl font-black text-black uppercase tracking-tighter">{title}</h3>
                {description && <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">{description}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {children}
            </div>
        </div>
    );
}

export function AdminInput({ label, error, required, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                {...props}
                className={`w-full px-6 py-4 bg-gray-50 border rounded-2xl outline-none transition-all font-medium text-sm
                    ${error ? "border-red-500 bg-red-50/30" : "border-gray-100 focus:border-black focus:bg-white"}
                `}
            />
            {error && <p className="text-[10px] font-bold text-red-500 ml-1">{error}</p>}
        </div>
    );
}

export function AdminSelect({ label, options, error, required, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: { label: string; value: string }[]; error?: string }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
                <select
                    {...props}
                    className={`w-full px-6 py-4 bg-gray-50 border rounded-2xl outline-none transition-all font-medium text-sm appearance-none
                        ${error ? "border-red-500 bg-red-50/30" : "border-gray-100 focus:border-black focus:bg-white"}
                    `}
                >
                    <option value="" disabled>{label}</option>
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
            </div>
            {error && <p className="text-[10px] font-bold text-red-500 ml-1">{error}</p>}
        </div>
    );
}

export function AdminTextarea({ label, error, required, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string }) {
    return (
        <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <textarea
                {...props}
                rows={4}
                className={`w-full px-6 py-4 bg-gray-50 border rounded-2xl outline-none transition-all font-medium text-sm resize-none
                    ${error ? "border-red-500 bg-red-50/30" : "border-gray-100 focus:border-black focus:bg-white"}
                `}
            />
            {error && <p className="text-[10px] font-bold text-red-500 ml-1">{error}</p>}
        </div>
    );
}
