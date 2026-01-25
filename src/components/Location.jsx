import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import masjidImg from '../assets/masjidInsideImg.jpeg'

const Location = () => {
    return (
        <section className="relative py-24 md:py-32 bg-slate-900 text-white overflow-hidden">
            {/* Background Parallax Placeholder */}
            <div className="absolute inset-0 z-0 opacity-40">
                <img
                    src={masjidImg}
                    alt="Mosque Architecture"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-slate-300">A Sanctuary for Learning</h2>
                    <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Nestled in the historic grounds of Baithar Muhyuddeen Kendra Juma Masjid, our campus offers a serene environment dedicated to spiritual and intellectual growth.
                    </p>
                    <Button
                        variant="primary"
                        size="md"
                        className="bg-slate-200 text-brand-green hover:bg-slate-100"
                        onClick={() => document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Visit Our Campus
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Location;
