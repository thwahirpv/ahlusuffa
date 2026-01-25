import React from 'react';
import { motion } from 'framer-motion';
import shafeeqImg from '../assets/shafeek_usthad.jpeg';
import arshadImg from "../assets/arshad_usthad.jpeg"
import APUsthadImg from "../assets/AP_usthad.jpg"


const leaders = [
    {
        name: "Sultanul Ulama Kanthapuram",
        role: "Patron",
        title: "Grand Mufti of India",
        image: APUsthadImg,
        placeholder: true
    },
    {
        name: "Ustad Muhammad Arshad Noorani Kamil Saqafi",
        role: "Founder",
        title: "Noorani Kamil Saqafi",
        image: arshadImg,
        placeholder: true
    },
    {
        name: "Ustad Muhammad Shafeeq Saqafi",
        role: "Director",
        title: "Al-Manzari Al-Azhari Al-As'adi",
        image: shafeeqImg,
        placeholder: false
    }
];

const Leadership = () => {
    return (
        <section id="leadership" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-brand-green font-semibold tracking-wider uppercase text-sm"
                    >
                        Our Guiding Lights
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold font-heading text-brand-dark mt-2"
                    >
                        Visionary <span className="text-brand-gold">Leadership</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                    {leaders.map((leader, index) => (
                        <motion.div
                            key={leader.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative overflow-hidden rounded-2xl shadow-relaxed bg-white mb-6 aspect-[3/4]">
                                <img
                                    src={leader.image}
                                    alt={leader.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <span className="text-white font-medium">{leader.title}</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-brand-dark mb-1">{leader.name}</h3>
                                <p className="text-brand-green font-medium">{leader.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Leadership;
