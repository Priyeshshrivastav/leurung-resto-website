"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail, Send } from "lucide-react";

export default function ContactPage() {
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
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-4">Contact Us</h1>
                    <p className="text-secondary/70 text-lg max-w-2xl mx-auto">
                        Have a question or want to book a table? Fill out the form below or contact us directly.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                        }}
                        className="space-y-12"
                    >
                        {/* Contact Information Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <motion.div variants={fadeInUp} className="bg-[#161616] p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-accent/30 transition-colors">
                                <MapPin className="text-accent mb-4" size={32} />
                                <h3 className="text-xl font-serif font-bold text-secondary mb-2">Location</h3>
                                <p className="text-secondary/60 text-sm">Leikai, Sangaiprou Mamang, Airport Road, Opp. ISKCON Temple, Imphal, Manipur</p>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="bg-[#161616] p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-accent/30 transition-colors">
                                <Phone className="text-accent mb-4" size={32} />
                                <h3 className="text-xl font-serif font-bold text-secondary mb-2">Phone</h3>
                                <p className="text-secondary/60 text-sm">+91 76660 88667<br />For orders and reservations</p>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="bg-[#161616] p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-accent/30 transition-colors">
                                <Clock className="text-accent mb-4" size={32} />
                                <h3 className="text-xl font-serif font-bold text-secondary mb-2">Hours</h3>
                                <p className="text-secondary/60 text-sm">Monday – Sunday<br />11:00 AM – 10:30 PM</p>
                            </motion.div>

                            <motion.div variants={fadeInUp} className="bg-[#161616] p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center hover:border-accent/30 transition-colors">
                                <Mail className="text-accent mb-4" size={32} />
                                <h3 className="text-xl font-serif font-bold text-secondary mb-2">Email</h3>
                                <p className="text-secondary/60 text-sm">hello@leirungresto.com<br />For partnerships & events</p>
                            </motion.div>
                        </div>

                        {/* Map */}
                        <motion.div variants={fadeInUp} className="rounded-2xl overflow-hidden h-64 relative bg-[#161616] border border-white/5">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1148.9196307775558!2d93.92135671239556!3d24.79374026601614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37492723aa6bd4bb%3A0xcda997e0b57e75cb!2sISKCON%20Temple!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                            ></iframe>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="bg-[#161616] p-10 rounded-2xl border border-white/5"
                    >
                        <h2 className="text-3xl font-serif font-bold text-secondary mb-8">Send a Message</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-sans text-secondary/70">First Name</label>
                                    <input type="text" className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-secondary focus:outline-none focus:border-accent transition-colors" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-sans text-secondary/70">Last Name</label>
                                    <input type="text" className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-secondary focus:outline-none focus:border-accent transition-colors" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-sans text-secondary/70">Email Address</label>
                                <input type="email" className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-secondary focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-sans text-secondary/70">Phone Number</label>
                                <input type="tel" className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-secondary focus:outline-none focus:border-accent transition-colors" placeholder="+91 00000 00000" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-sans text-secondary/70">Message</label>
                                <textarea rows={5} className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-secondary focus:outline-none focus:border-accent transition-colors" placeholder="How can we help you?"></textarea>
                            </div>

                            <button className="w-full bg-accent text-primary font-bold text-lg py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-colors">
                                Send Message <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
