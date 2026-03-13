"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

const menuData = [
    {
        category: "Special Pork Items",
        items: [
            { name: "Pork Fried Rice", price: "₹200", description: "Classic fried rice with seasoned pork.", image: "/images/indian_thali.png" },
            { name: "Pork Chowmein", price: "₹200", description: "Stir-fried noodles with pork and vegetables.", image: "/images/indian_thali.png" },
            { name: "Oriental Pork Chilli", price: "₹300", description: "Pork tossed in oriental chilli sauce.", image: "/images/indian_thali.png" },
            { name: "Spicy Pork with Bambooshoot", price: "₹350", description: "Traditional spicy pork curry with authentic bamboo shoot.", image: "/images/indian_thali.png" },
            { name: "Pork Hawaizar", price: "₹350", description: "Local delicacy pork cooked with fermented soybeans.", image: "/images/hero.png" },
            { name: "Pork Grilled Salad", price: "₹350", description: "Fresh salad tossed with grilled pork slices.", image: "/images/hero.png" },
        ]
    },
    {
        category: "Special Thali",
        items: [
            { name: "Chicken Thali", price: "₹300", description: "Complete meal with rice, chicken curry, and fresh sides.", image: "/images/indian_thali.png" },
            { name: "Fish Thali", price: "₹300", description: "Complete meal with rice, fish curry, and fresh sides.", image: "/images/indian_thali.png" },
            { name: "Veg Thali", price: "₹300", description: "Complete vegetable meal with diverse curries.", image: "/images/indian_thali.png" },
        ]
    },
    {
        category: "Choice of Kids",
        items: [
            { name: "Chicken Lollipop Sizzler (3 pcs)", price: "₹180", description: "Kid-friendly sizzler with chicken lollipops.", image: "/images/tandoori.png" },
            { name: "Chicken Wings Sizzler (3 pcs)", price: "₹180", description: "Sizzling chicken wings perfectly spiced.", image: "/images/tandoori.png" },
            { name: "Ice Cream Sizzler", price: "₹180", description: "Decadent ice cream served on a hot sizzler plate.", image: "/images/blue_mojito.png" },
            { name: "Kid Chicken Chowmein", price: "₹150", description: "Mildly spiced chowmein for kids.", image: "/images/hero.png" },
            { name: "Kid Chicken Manchow Soup", price: "₹120", description: "Comforting manchow soup.", image: "/images/hero.png" },
        ]
    },
    {
        category: "Salads & Sides",
        items: [
            { name: "Leirung BBQ Chicken Salad", price: "₹250", description: "Signature salad with BBQ chicken.", image: "/images/cheese_burger.png" },
            { name: "Special BBQ Pork Salad", price: "₹330", description: "Premium salad with BBQ pork.", image: "/images/cheese_burger.png" },
            { name: "Green Salad", price: "₹120", description: "All-time favorite garden fresh salad.", image: "/images/cheese_burger.png" },
            { name: "Masala Papad", price: "₹80", description: "Crispy papad topped with spices and onions.", image: "/images/cheese_burger.png" },
            { name: "Plain Curd / Raita", price: "₹50", description: "Fresh cooling yoghurt sides.", image: "/images/cheese_burger.png" },
        ]
    },
    {
        category: "Desserts",
        items: [
            { name: "Gulab Jamun", price: "₹80", description: "Classic sweet dumplings in syrup.", image: "/images/blue_mojito.png" },
            { name: "Fruit Salad with Ice Cream", price: "₹150", description: "Fresh fruits combined with sweet ice cream.", image: "/images/blue_mojito.png" },
            { name: "Black Kheer", price: "Party Order", description: "Special black kheer for party orders.", image: "/images/blue_mojito.png" },
        ]
    }
];

export default function MenuPage() {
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
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">Our Menu</h1>
                    <p className="text-secondary/70 text-lg max-w-2xl mx-auto">
                        Explore our authentic dishes, from our signature Special Pork Items to our renowned Thalis.
                    </p>
                </motion.div>

                {menuData.map((section, idx) => (
                    <div key={idx} className="mb-20">
                        <h2 className="text-3xl font-serif font-bold text-accent mb-8 border-b border-white/10 pb-4 inline-block">{section.category}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                            {section.items.map((item, itemIdx) => (
                                <motion.div
                                    key={itemIdx}
                                    variants={fadeInUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="flex bg-[#161616] rounded-2xl p-4 gap-6 items-center hover:bg-[#1a1a1a] transition-all duration-300 border border-transparent hover:border-white/5"
                                >
                                    <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-xl overflow-hidden shrink-0">
                                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2 border-b border-dashed border-white/20 pb-2">
                                            <h3 className="font-serif font-bold text-lg md:text-xl text-secondary">{item.name}</h3>
                                            <span className="font-bold text-accent text-lg md:text-xl ml-2">{item.price}</span>
                                        </div>
                                        <p className="text-secondary/60 text-sm mb-4 line-clamp-2">{item.description}</p>
                                        <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary bg-accent px-4 py-2 rounded-full hover:bg-white transition-colors mt-auto">
                                            <ShoppingBag size={14} /> Add to Cart
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
