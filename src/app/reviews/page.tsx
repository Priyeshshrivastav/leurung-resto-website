"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
    { name: "Rohit Sharma", text: "Great place to hang out with friends. Delicious food and great ambience.", rating: 5, date: "2 weeks ago" },
    { name: "Priya Singh", text: "One of the best restaurants in Imphal. Loved the North Indian dishes. The Thali is a must try!", rating: 5, date: "1 month ago" },
    { name: "Anil Kumar", text: "Very premium feel, the interior is beautiful and the Pork Grilled Salad was out of this world. Highly recommend.", rating: 5, date: "3 weeks ago" },
    { name: "Neha Devi", text: "Loved the Chicken Lollipop Sizzler. Perfect place for weekend dinners.", rating: 4, date: "2 months ago" },
    { name: "Vikram Das", text: "The service is excellent and the food is consistently good. Best tandoori items in the city.", rating: 5, date: "1 week ago" },
    { name: "Suman K.", text: "Beautiful garden lighting, perfect for family dinners. Will visit again.", rating: 4, date: "3 months ago" }
];

export default function ReviewsPage() {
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
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">Customer Reviews</h1>
                    <div className="flex flex-col items-center justify-center space-y-2 mt-6">
                        <span className="text-6xl font-serif font-bold text-accent">4.7</span>
                        <div className="flex text-accent space-x-1">
                            {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
                        </div>
                        <span className="text-secondary/70 text-lg">Based on 738 Google Reviews</span>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
                >
                    {reviews.map((review, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            className="bg-[#161616] p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors duration-300 relative"
                        >
                            <Quote size={40} className="text-white/5 absolute top-6 right-6" />
                            <div className="flex text-accent mb-4 space-x-1">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-secondary/80 text-lg leading-relaxed mb-6 block">
                                &quot;{review.text}&quot;
                            </p>
                            <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-auto">
                                <span className="font-serif font-bold text-secondary">{review.name}</span>
                                <span className="text-xs text-secondary/50">{review.date}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
