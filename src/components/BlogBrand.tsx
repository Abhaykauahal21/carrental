"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const blogs = [
    {
        title: "Best cars for Indian road trips",
        date: "March 15, 2024",
        img: "https://images.unsplash.com/photo-1549924231-f129b911e442"
    },
    {
        title: "SUV vs Sedan for Indian highways",
        date: "March 10, 2024",
        img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70"
    },
    {
        title: "Electric cars growing in India",
        date: "March 5, 2024",
        img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d"
    }
];

const brands = [
    "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/1/1b/Tesla_logo.png",
    "https://upload.wikimedia.org/wikipedia/commons/3/3e/Toyota_logo.png",
    "https://upload.wikimedia.org/wikipedia/commons/7/7e/Audi_logo.svg"
];

export default function BlogBrand() {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">

            {/* BLOG SECTION */}
            <div className="mb-28">

                <h2 className="text-4xl md:text-5xl font-black uppercase mb-14">
                    Latest From Our Blog
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {blogs.map((blog, i) => (

                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >

                            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl">

                                <Image
                                    src={blog.img}
                                    alt={blog.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                            </div>

                            <p className="text-gray-400 text-xs uppercase mt-4 tracking-widest">
                                {blog.date}
                            </p>

                            <h3 className="text-xl font-bold mt-2 group-hover:text-yellow-500 transition">
                                {blog.title}
                            </h3>

                        </motion.div>

                    ))}

                </div>

            </div>


            {/* BRAND LOGO CAROUSEL */}
            <div className="py-20 border-y border-gray-100 mb-28 overflow-hidden relative">

                <div className="flex w-max animate-brand-scroll gap-20 items-center">

                    {[...brands, ...brands].map((logo, i) => (

                        <div
                            key={i}
                            className="relative w-36 h-14 opacity-50 hover:opacity-100 transition"
                        >

                            <Image
                                src={logo}
                                alt="brand"
                                fill
                                className="object-contain"
                            />

                        </div>

                    ))}

                </div>

            </div>


            {/* APP DOWNLOAD CTA */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative bg-black rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between text-white overflow-hidden"
            >

                <div className="max-w-xl space-y-6 z-10">

                    <h2 className="text-4xl md:text-6xl font-black leading-tight">
                        Download Our <br /> Mobile App
                    </h2>

                    <p className="text-white/60">
                        Book cars instantly, manage your rentals and get exclusive
                        offers directly on your phone.
                    </p>

                    <div className="flex gap-4">

                        <button className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
                            App Store
                        </button>

                        <button className="border border-white/30 px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition">
                            Google Play
                        </button>

                    </div>

                </div>


                {/* Phone Mockup */}
                <div className="relative w-[260px] h-[460px] mt-12 md:mt-0">

                    <Image
                        src="https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb"
                        alt="mobile"
                        fill
                        className="object-cover rounded-3xl"
                    />

                </div>


                {/* Glow */}
                <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-yellow-500/30 blur-[160px]" />

            </motion.div>


            {/* BRAND SCROLL ANIMATION */}
            <style jsx global>{`
        @keyframes brandScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-brand-scroll {
          animation: brandScroll 20s linear infinite;
        }
      `}</style>

        </section>
    );
}