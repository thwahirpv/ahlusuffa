
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import introBg from '../assets/heroImg.jpeg';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
            {/* Background Image / Pattern */}
            <div className="absolute inset-0 z-0">
                <img
                    src={introBg}
                    alt="Students studying"
                    className="w-full h-full object-cover object-top opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
            </div>

            <div className="container mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-brand-green/30 text-[#7bbc3c] font-medium text-sm tracking-wide mb-6">
                            5 Years of Legacy | Integrated Dars & Academic Education
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl text-[#7bbc3c] font-bold font-heading leading-tight mb-8"
                    >
                        Where Spiritual Light Meets <br className="hidden md:block" />
                        <span className="text-brand-green">Modern Excellence.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed text-gray-300"
                    >
                        With the blessings of Sultanul Ulama Kanthapuram, we foster transformative learning experiences to inspire a new generation of learners.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <a href="#admissions">
                            <Button variant="primary" size="md">
                                Get an Admission
                            </Button>
                        </a>
                        {/* <Link to="/contact">
                            <Button variant="outline" size="md">
                                Contact Us
                            </Button>
                        </Link> */}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
