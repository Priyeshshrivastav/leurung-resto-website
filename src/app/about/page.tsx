"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, MapPin, ChefHat, Heart, Star } from "lucide-react";

export default function AboutPage() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    };

    return (
        <div className="pt-24 min-h-screen bg-primary">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/ambience.png"
                        alt="Leirung Resto Interior"
                        fill
                        className="object-cover object-center brightness-50"
                        priority
                    />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-4"
                    >
                        Our Story
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "80px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-1 bg-accent mx-auto w-20"
                    />
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            className="space-y-8"
                        >
                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary text-left leading-tight">
                                A Beloved Dining <span className="text-accent">Destination</span> in Imphal
                            </h2>

                            <p className="text-secondary/70 text-lg leading-relaxed">
                                Leirung Resto is a beloved dining destination in Imphal known for its delicious North Indian cuisine, warm ambience, and friendly service. Located near the ISKCON Temple on Airport Road, the restaurant offers a perfect place to relax with friends and family while enjoying freshly prepared meals and refreshing beverages.
                            </p>

                            <p className="text-secondary/70 text-lg leading-relaxed">
                                We combine traditional flavors with a modern dining experience, maintaining the highest standards of culinary excellence while creating an atmosphere that feels like home. This dedication to quality has made us one of the most popular eateries in the city.
                            </p>

                            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10 mt-6">
                                <div>
                                    <h4 className="text-4xl font-serif font-bold text-accent mb-2">4.7 <Star className="inline-block pb-1" fill="currentColor" size={28} /></h4>
                                    <p className="text-sm font-sans text-secondary/70 uppercase tracking-widest">Google Rating</p>
                                </div>
                                <div>
                                    <h4 className="text-4xl font-serif font-bold text-accent mb-2">10+</h4>
                                    <p className="text-sm font-sans text-secondary/70 uppercase tracking-widest">Years of Excellence</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-2 gap-4 h-full min-h-[500px]"
                        >
                            <div className="space-y-4 pt-12">
                                <div className="relative h-64 rounded-2xl overflow-hidden">
                                    <Image src="/images/exterior.png" alt="Exterior" fill className="object-cover" />
                                </div>
                                <div className="relative h-48 rounded-2xl overflow-hidden">
                                    <Image src="/images/cheese_burger.png" alt="Food" fill className="object-cover" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="relative h-48 rounded-2xl overflow-hidden">
                                    <Image src="/images/indian_thali.png" alt="Food" fill className="object-cover" />
                                </div>
                                <div className="relative h-64 rounded-2xl overflow-hidden">
                                    <Image src="/images/ambience.png" alt="Interior" fill className="object-cover" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-[#161616]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-16">
                    <h3 className="text-sm font-sans font-bold text-accent uppercase tracking-widest mb-4">Why Choose Us</h3>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-16">Our Core Values</h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: ChefHat, title: "Authentic Taste", desc: "Recipes passed down through generations." },
                            { icon: MapPin, title: "Prime Location", desc: "Easily accessible on Airport Road." },
                            { icon: Clock, title: "Always Fresh", desc: "Meals prepared to order with fresh ingredients." },
                            { icon: Heart, title: "Warm Service", desc: "We treat every guest like family." }
                        ].map((val, idx) => (
                            <div key={idx} className="bg-primary p-8 rounded-2xl border border-white/5 hover:border-accent/40 transition-colors duration-300">
                                <val.icon size={48} className="text-accent mx-auto mb-6" />
                                <h4 className="text-xl font-serif font-bold text-secondary mb-3">{val.title}</h4>
                                <p className="text-secondary/60 text-sm leading-relaxed">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
