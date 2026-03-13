import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock, Star } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-primary border-t border-white/10 pt-16 pb-8 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-8">
                    {/* Logo & About */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <span className="font-serif text-3xl font-bold text-secondary">
                                Leirung <span className="text-accent">Resto</span>
                            </span>
                        </Link>
                        <p className="text-secondary/70 text-sm leading-relaxed">
                            Experience the taste of authentic North Indian cuisine in Imphal&apos;s most
                            loved dining destination.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-secondary/70 hover:text-accent transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-secondary/70 hover:text-accent transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-secondary/70 hover:text-accent transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                        {/* Google Rating */}
                        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mt-4">
                            <span className="flex space-x-1 text-accent">
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                                <Star size={14} fill="currentColor" />
                            </span>
                            <span className="text-sm font-semibold text-white">4.7 Google Rating</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-serif font-semibold text-secondary">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'Menu', 'Gallery', 'Reviews', 'About', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link href={link === 'Home' ? '/' : `/${link.toLowerCase()}`} className="text-secondary/70 hover:text-accent transition-colors text-sm">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-serif font-semibold text-secondary">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-secondary/70 text-sm">
                                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                                <span>Leikai, Sangaiprou Mamang, Airport Road, Opp. ISKCON Temple, Imphal, Manipur 795001</span>
                            </li>
                            <li className="flex items-center space-x-3 text-secondary/70 text-sm">
                                <Phone size={18} className="text-accent shrink-0" />
                                <span>+91 76660 88667</span>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-serif font-semibold text-secondary">Opening Hours</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3 text-secondary/70 text-sm">
                                <Clock size={18} className="text-accent shrink-0" />
                                <div>
                                    <p className="font-semibold text-secondary">Monday - Sunday</p>
                                    <p>11:00 AM – 10:30 PM</p>
                                </div>
                            </li>
                        </ul>
                        <div className="pt-4">
                            <Link href="/contact" className="inline-block border border-accent text-accent px-6 py-2 rounded-full text-sm font-semibold hover:bg-accent hover:text-primary transition-colors">
                                Book a Table
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-secondary/50 text-xs">
                    <p>&copy; {new Date().getFullYear()} Leirung Resto. All rights reserved.</p>
                    <div className="space-x-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-secondary">Privacy Policy</Link>
                        <Link href="#" className="hover:text-secondary">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
