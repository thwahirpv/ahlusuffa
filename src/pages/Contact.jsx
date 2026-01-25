import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import { ACADEMY_INFO } from '../constants';
import instagramIcon from '../assets/instagram.png';
import facebookIcon from '../assets/facebook.png';
import youtubeIcon from '../assets/youtube.png';
import whatsappChannelIcon from '../assets/whatsapp_channel.png';

const Contact = () => {
    return (
        <div className="font-sans bg-brand-light min-h-screen flex flex-col overflow-x-hidden">
            <Navbar />

            <main className="flex-grow pt-32 pb-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-brand-green font-semibold tracking-wider uppercase text-sm"
                        >
                            Get in Touch
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-bold font-heading text-brand-dark mt-2"
                        >
                            Connect With <span className="text-brand-gold">Us</span>
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-relaxed border border-slate-100">
                                <h3 className="text-2xl font-bold font-heading text-brand-dark mb-6">Contact Details</h3>

                                <div className="space-y-6">
                                    {/* Address */}
                                    <div className="flex items-start gap-4">
                                        <div className="bg-brand-green/10 p-3 rounded-full text-brand-green mt-1">
                                            <MapPin size={22} />
                                        </div>
                                        <div>
                                            <span className="block text-slate-500 text-sm font-medium uppercase tracking-wide mb-1">Our Location</span>
                                            <p className="text-brand-dark text-base md:text-lg leading-relaxed">{ACADEMY_INFO.location}</p>
                                        </div>
                                    </div>

                                    {/* Phone - WhatsApp Link */}
                                    <a
                                        href={`https://wa.me/${ACADEMY_INFO.phone.replace(/\D/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-start gap-4 group hover:bg-slate-50 p-4 -mx-4 rounded-xl transition-colors cursor-pointer"
                                    >
                                        <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold mt-1 group-hover:scale-110 transition-transform">
                                            <Phone size={22} />
                                        </div>
                                        <div>
                                            <span className="block text-slate-500 text-sm font-medium uppercase tracking-wide mb-1">Phone / WhatsApp</span>
                                            <span className="text-brand-dark text-base md:text-lg font-bold flex items-center gap-2">
                                                {ACADEMY_INFO.phone}
                                                <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-gold" />
                                            </span>
                                            <p className="text-sm text-slate-400 mt-1">Click to chat on WhatsApp</p>
                                        </div>
                                    </a>

                                    {/* Email */}
                                    <a
                                        href={`mailto:${ACADEMY_INFO.email}`}
                                        className="flex items-start gap-4 group hover:bg-slate-50 p-4 -mx-4 rounded-xl transition-colors cursor-pointer"
                                    >
                                        <div className="bg-blue-100 p-3 rounded-full text-blue-600 mt-1 group-hover:scale-110 transition-transform">
                                            <Mail size={22} />
                                        </div>
                                        <div>
                                            <span className="block text-slate-500 text-sm font-medium uppercase tracking-wide mb-1">Email Address</span>
                                            <span className="text-brand-dark text-sm md:text-lg font-bold flex items-center gap-2">
                                                {ACADEMY_INFO.email}
                                                <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                                            </span>
                                            <p className="text-sm text-slate-400 mt-1">Click to send an email</p>
                                        </div>
                                    </a>
                                </div>

                                {/* Social Media */}
                                <div className="mt-10 pt-8 border-t border-slate-100">
                                    <h4 className="font-bold text-brand-dark mb-4">Follow Us</h4>
                                    <div className="flex gap-4">
                                        <a href={ACADEMY_INFO.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="bg-slate-50 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100 group">
                                            <img src={instagramIcon} alt="Instagram" className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300" />
                                        </a>
                                        <a href={ACADEMY_INFO.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="bg-slate-50 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100 group">
                                            <img src={facebookIcon} alt="Facebook" className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300" />
                                        </a>
                                        <a href={ACADEMY_INFO.socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="bg-slate-50 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100 group">
                                            <img src={youtubeIcon} alt="YouTube" className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300" />
                                        </a>
                                        <a href={ACADEMY_INFO.socialLinks.whatsappChannel} target="_blank" rel="noopener noreferrer" className="bg-slate-50 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-100 group">
                                            <img src={whatsappChannelIcon} alt="WhatsApp Channel" className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="h-full min-h-[300px] md:min-h-[500px] rounded-3xl overflow-hidden shadow-relaxed border border-slate-200 relative bg-slate-100"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15556.745499298282!2d74.9080076!3d12.8957444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba3599ee01683d1%3A0xc3f982944b248a39!2sHarekala%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1706030000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Baithar Academy Location"
                                className="absolute inset-0"
                            ></iframe>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Contact;
