"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const categories = [
    { name: "Luxury", slug: "luxury", img: "/images/cat-sedan.png" },
    { name: "SUV", slug: "suv", img: "/images/cat-suv.png" },
    { name: "Vans", slug: "vans", img: "/images/cat-van.png" },
    { name: "Electric", slug: "electric", img: "/images/cat-electric.png" },
];

export default function Categories() {
    const [active, setActive] = useState<number | null>(null);

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto">

            {/* Heading */}
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-center uppercase mb-12">
                Wide Range of <br /> Vehicles
            </h2>


            {/* DESKTOP ACCORDION */}
            <div className="hidden md:flex h-[420px] gap-6">

                {categories.map((cat, i) => {

                    const isActive = active === i;

                    return (
                        <Link
                            href={`/cars?category=${cat.slug}`}
                            key={cat.name}
                            onMouseEnter={() => setActive(i)}
                            onMouseLeave={() => setActive(null)}
                            className={`
              relative
              flex
              items-end
              overflow-hidden
              rounded-[2.5rem]
              cursor-pointer
              transition-all
              duration-500
              ${isActive ? "flex-[2]" : "flex-[1]"}
              `}
                        >

                            <Image
                                src={cat.img}
                                alt={cat.name}
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-between">

                                <h3 className="text-4xl font-black text-white uppercase italic">
                                    {cat.name}
                                </h3>

                                <div className="flex justify-end">
                                    <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white">
                                        <ArrowUpRight size={20} />
                                    </div>
                                </div>

                            </div>

                        </Link>
                    );
                })}
            </div>



            {/* MOBILE PREMIUM SCROLL */}
            <div className="md:hidden flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">

                {categories.map((cat) => (
                    <Link
                        href={`/cars?category=${cat.slug}`}
                        key={cat.name}
                        className="
            relative
            min-w-[260px]
            h-[340px]
            rounded-[2rem]
            overflow-hidden
            snap-center
            shadow-xl
            group
            "
                    >

                        <Image
                            src={cat.img}
                            alt={cat.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-between">

                            <h3 className="text-2xl font-black text-white uppercase italic">
                                {cat.name}
                            </h3>

                            <div className="flex justify-end">
                                <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white">
                                    <ArrowUpRight size={18} />
                                </div>
                            </div>

                        </div>

                    </Link>
                ))}

            </div>

        </section>
    );
}