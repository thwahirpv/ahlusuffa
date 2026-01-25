import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';
import { IoBookOutline } from "react-icons/io5";


import kitabsImage from '../assets/kitabs.jpg';
import academicBooksImage from '../assets/academic_books.jpg';

const Curriculum = () => {
    return (
        <section id="curriculum" className="pt-12 md:pt-16 pb-24 md:pb-32 bg-white">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-brand-green font-semibold tracking-wider uppercase text-sm"
                    >
                        Integrated Education
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold font-heading text-brand-dark mt-2"
                    >
                        The <span className="text-brand-gold">Dual-Wield</span> Curriculum
                    </motion.h2>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                        Preparing students to succeed in both religion and the modern world.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap- md:gap-0 relative rounded-3xl overflow-hidden shadow-2xl">
                    {/* Islamic Studies */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-brand-green text-white p-12 md:p-16 flex flex-col justify-center items-center text-center group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-brand-green opacity-90 group-hover:opacity-100 transition-opacity" />

                        {/* Pattern overlay */}
                        <div
                            className="absolute inset-0 opacity-20 mix-blend-overlay"
                            style={{
                                backgroundImage: `url(${kitabsImage})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        >
                        </div>

                        <div className="relative z-10">
                            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                                <BookOpen size={32} className="text-brand-gold" />
                            </div>
                            <h3 className="text-3xl font-heading font-bold mb-4">Islamic Studies</h3>
                            <ul className="space-y-3 text-brand-light/90 text-lg">
                                <li>Kitab Studies</li>
                                <li>Quran Memorization (Hifz)</li>
                                <li>Fiqh & Aqeedah</li>
                                <li>Moral Tarbiyah</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Academic Studies */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-slate-900 text-white p-12 md:p-16 flex flex-col justify-center items-center text-center group relative overflow-hidden"
                    >
                        {/* Pattern overlay */}
                        <div
                            className="absolute inset-0 opacity-20 mix-blend-soft-light"
                            style={{
                                backgroundImage: `url(${academicBooksImage})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        ></div>

                        <div className="relative z-10">
                            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                                <GraduationCap size={32} className="text-blue-400" />
                            </div>
                            <h3 className="text-3xl font-heading font-bold mb-4">Academic Excellence</h3>
                            <ul className="space-y-3 text-slate-300 text-lg">
                                <li>State / CBSE Syllabus</li>
                                <li>Science & Mathematics</li>
                                <li>English & Arabic Languages</li>
                                <li>Computer Literacy</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Central Connector Overlay (Optional visual flair) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full hidden md:flex items-center justify-center shadow-lg z-20">
                        <span className="text-brand-dark font-bold text-xl">&</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Curriculum;
