"use client";

import Image from "next/image";
import { Tag, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cars } from "@/data/cars";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";


export default function FeaturedCars() {

    return (
        <section className="py-28 px-6 bg-[#f6f2eb]">

            <div className="max-w-6xl mx-auto text-center">

                {/* Heading */}
                <h2 className="text-4xl md:text-6xl font-black uppercase mb-16">
                    Pick Your Dream <br /> Car Today
                </h2>

                <Swiper
                    modules={[EffectFade, Pagination]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    speed={900}
                    slidesPerView={1}
                    grabCursor={true}
                    pagination={{
                        clickable: true
                    }}
                >

                    {cars.slice(0, 3).map((car, index) => (

                        <SwiperSlide key={car.id}>

                            <div className="flex flex-col items-center">

                                {/* Car Image */}
                                <div className="relative w-full max-w-4xl h-[340px] md:h-[420px] mb-12">

                                    <Image
                                        src={car.images[0]}
                                        alt={car.name}
                                        fill
                                        className="object-contain"
                                    />

                                </div>

                                {/* Specs Card */}
                                <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-10">

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 font-semibold text-lg uppercase tracking-tight">

                                        <div className="text-sm border-r border-gray-100 last:border-0">{car.transmission}</div>
                                        <div className="text-sm border-r border-gray-100 last:border-0">{car.fuelType}</div>
                                        <div className="text-sm border-r border-gray-100 last:border-0">{car.seats} Seats</div>
                                        <div className="text-sm last:border-0">{car.category}</div>

                                    </div>

                                    {/* Price */}
                                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">

                                        <div className="flex items-center gap-3">

                                            <Tag />

                                            <div className="flex items-end gap-2">
                                                <span className="text-xl font-bold">$</span>
                                                <span className="text-5xl font-black">{car.pricePerDay}</span>
                                                <span className="text-gray-500">/day</span>
                                            </div>

                                        </div>

                                        <div className="flex gap-4">

                                            <Link href={`/cars/${car.id}`}>
                                                <button className="px-8 py-4 border-2 border-black/5 rounded-xl font-bold hover:bg-black/5 transition text-xs uppercase tracking-widest">
                                                    View Details
                                                </button>
                                            </Link>

                                            <Link href={`/booking/${car.id}`}>
                                                <button className="px-8 py-4 bg-black text-white rounded-xl font-bold hover:scale-105 transition text-xs uppercase tracking-widest shadow-xl shadow-black/10">
                                                    Rent Now
                                                </button>
                                            </Link>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

            {/* Dot Styling */}
            <style jsx global>{`
        .swiper-pagination {
          margin-top: 30px;
          position: relative;
        }

        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #d1d5db;
          opacity: 1;
          margin: 0 6px !important;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background: #000;
          transform: scale(1.2);
        }
      `}</style>

        </section>
    );
}