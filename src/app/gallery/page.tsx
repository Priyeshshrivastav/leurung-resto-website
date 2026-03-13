"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryImages = [
    { src: "/images/hero.png", alt: "Food Dishes", style: "row-span-2 col-span-2" },
    { src: "/images/ambience.png", alt: "Restaurant Ambience", style: "row-span-1 col-span-1" },
    { src: "/images/exterior.png", alt: "Restaurant Exterior", style: "row-span-2 col-span-1" },
    { src: "/images/indian_thali.png", alt: "North Indian Thali", style: "row-span-1 col-span-1" },
    { src: "/images/cheese_burger.png", alt: "Cheese Burger", style: "row-span-1 col-span-1" },
    { src: "/images/blue_mojito.png", alt: "Beverages", style: "row-span-1 col-span-2" },
    { src: "/images/tandoori.png", alt: "Tandoori Specials", style: "row-span-2 col-span-1" },
];

export default function GalleryPage() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-primary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">Our Gallery</h1>
                    <p className="text-secondary/70 text-lg max-w-2xl mx-auto">
                        Take a visual journey through our restaurant&apos;s cozy ambience, beautiful exteriors, and mouth-watering dishes.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                    }}
                    className="grid grid-cols-2 md:grid-cols-4 grid-rows-[repeat(4,200px)] gap-4"
                >
                    {galleryImages.map((img, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            className={`relative rounded-2xl overflow-hidden group ${img.style}`}
                        >
                            <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <span className="text-white text-lg font-serif font-bold drop-shadow-lg">{img.alt}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
