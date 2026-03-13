"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Utensils, Car, Truck, ChefHat, Star, ArrowRight } from "lucide-react";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Leirung Resto Hero"
            fill
            className="object-cover object-center brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6"
          >
            Experience the Taste of <span className="text-accent">Authentic</span> North Indian Cuisine
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-secondary/90 mb-10 max-w-2xl"
          >
            Welcome to Leirung Resto — Imphal&apos;s favorite place for great food and unforgettable moments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/menu"
              className="bg-accent text-primary px-8 py-4 rounded-full font-sans font-bold text-lg hover:bg-white transition-colors"
            >
              Order Online
            </Link>
            <Link
              href="/menu"
              className="bg-transparent border border-white text-white px-8 py-4 rounded-full font-sans font-bold text-lg hover:bg-white/10 transition-colors"
            >
              View Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Utensils, text: "Dine In" },
              { icon: Car, text: "Drive Through" },
              { icon: Truck, text: "No Contact Delivery" },
              { icon: ChefHat, text: "Freshly Cooked Meals" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-accent">
                  <feature.icon size={32} />
                </div>
                <h3 className="font-serif font-medium text-lg text-secondary">{feature.text}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative h-[500px] rounded-2xl overflow-hidden"
            >
              <Image src="/images/ambience.png" alt="Leirung Resto Ambience" fill className="object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 space-y-6"
            >
              <h2 className="text-sm font-sans font-bold text-accent uppercase tracking-widest">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-secondary leading-tight">
                A perfect place to relax with friends & family.
              </h3>
              <p className="text-secondary/70 text-lg leading-relaxed">
                Leirung Resto is one of Imphal’s most loved restaurants, offering delicious North Indian cuisine in a cozy and vibrant atmosphere. We combine traditional flavors with a modern dining experience.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-accent font-semibold hover:text-white transition-colors"
              >
                <span>Read More</span>
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-sans font-bold text-accent uppercase tracking-widest mb-4">Our Menu</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-secondary">Popular Dishes</h3>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { name: "Chicken Thali", image: "/images/indian_thali.png", price: "₹300" },
              { name: "Pork Fried Rice", image: "/images/tandoori.png", price: "₹200" },
              { name: "Spicy Pork with Bambooshoot", image: "/images/hero.png", price: "₹350" },
              { name: "Special BBQ Pork Salad", image: "/images/cheese_burger.png", price: "₹330" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group relative bg-[#1c1c1c] rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <button className="bg-accent text-primary px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      Add to Cart
                    </button>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h4 className="font-serif font-bold text-xl text-secondary mb-2">{item.name}</h4>
                  <p className="text-accent font-semibold text-lg">{item.price}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-12 text-center">
            <Link href="/menu" className="inline-block border border-accent text-accent px-8 py-3 rounded-full font-sans font-bold text-lg hover:bg-accent hover:text-primary transition-colors">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-[#161616]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-sans font-bold text-accent uppercase tracking-widest mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">What Our Customers Say</h3>
            <div className="flex justify-center items-center space-x-2">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
              </div>
              <span className="text-xl font-bold text-secondary">4.7</span>
              <span className="text-secondary/70">Rating from 700+ Customers</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#222222] p-8 rounded-2xl relative"
            >
              <div className="text-accent mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" className="inline-block" />)}
              </div>
              <p className="text-secondary/90 italic text-lg leading-relaxed mb-6">
                &quot;Great place to hang out with friends. Delicious food and great ambience. The Spicy Pork with Bambooshoot is a must-try!&quot;
              </p>
              <p className="font-serif font-bold text-secondary">- Rohit S.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[#222222] p-8 rounded-2xl relative"
            >
              <div className="text-accent mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" className="inline-block" />)}
              </div>
              <p className="text-secondary/90 italic text-lg leading-relaxed mb-6">
                &quot;One of the best restaurants in Imphal. Loved the Special Pork items. Highly recommend the Pork Fried Rice!&quot;
              </p>
              <p className="font-serif font-bold text-secondary">- Priya K.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-primary">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 px-2">
          {[
            "/images/exterior.png",
            "/images/indian_thali.png",
            "/images/ambience.png",
            "/images/tandoori.png"
          ].map((src, idx) => (
            <div key={idx} className="relative h-64 md:h-80 w-full overflow-hidden group">
              <Image src={src} alt="Gallery image" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer">
                <span className="text-white text-lg font-serif">View</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="CTA Background"
            fill
            className="object-cover object-center brightness-30 grayscale"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-8"
          >
            Reserve Your Table Today
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="bg-accent text-primary px-10 py-4 rounded-full font-sans font-bold text-lg hover:bg-white transition-colors"
            >
              Book Table
            </Link>
            <Link
              href="/menu"
              className="bg-white text-primary px-10 py-4 rounded-full font-sans font-bold text-lg hover:bg-gray-200 transition-colors"
            >
              Order Food
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
