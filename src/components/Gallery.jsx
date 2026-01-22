import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { cn } from '../lib/utils';

const galleryItems = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
        category: "Students",
        size: "large", // spans 2 rows
        alt: "Students studying together"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800",
        category: "Activities",
        size: "small",
        alt: "Reading session"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1596706788544-77e43685cb6e?auto=format&fit=crop&q=80&w=800",
        category: "Campus",
        size: "small",
        alt: "Library collection"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&q=80&w=800",
        category: "Islamic Studies",
        size: "medium", // spans 2 cols
        alt: "Holy Quran study"
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800",
        category: "Events",
        size: "small",
        alt: "Student gathering"
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
        category: "Community",
        size: "small",
        alt: "Community engagement"
    },
];

const Gallery = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'Students', 'Activities', 'Campus'];

    // For now we just show all, but filter logic can be added if needed.
    // To keep the masonry layout intact, strict filtering might break the grid structure 
    // without a masonry library, so we will keep it simple for now or just filter visibility.

    return (
        <section id="gallery" className="py-24 bg-brand-light">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-brand-green font-semibold tracking-wider uppercase text-sm"
                    >
                        Life at Baithar
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold font-heading text-brand-dark mt-2"
                    >
                        Moments of <span className="text-brand-gold">Excellence</span>
                    </motion.h2>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group overflow-hidden rounded-2xl shadow-relaxed aspect-[4/3] cursor-pointer"
                        >
                            <img
                                src={item.src}
                                alt={item.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <div>
                                    <span className="text-white font-bold text-lg block">{item.category}</span>
                                    <span className="text-slate-200 text-sm">{item.alt}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Button variant="outline" className="border-slate-300 text-slate-600 hover:border-brand-green hover:text-brand-green">
                        View Full Gallery
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
