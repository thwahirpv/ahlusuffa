import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Button from './ui/Button';
import { cn } from '../lib/utils';

// Import local assets
import gallery1 from '../assets/gallery/gallery1.jpeg';
import gallery2 from '../assets/gallery/gallery2.jpeg';
import gallery3 from '../assets/gallery/gallery3.jpeg';
import gallery4 from '../assets/gallery/galley4.jpeg'; // Keeping original filename with typo
import gallery5 from '../assets/gallery/gallery5.mp4';
import gallery6 from '../assets/gallery/gallery6.jpeg';

const galleryItems = [
    {
        id: 1,
        type: 'image',
        src: gallery1,
        category: "Students",
        alt: "Students in classroom"
    },
    {
        id: 2,
        type: 'image',
        src: gallery2,
        category: "Activities",
        alt: "Group activity"
    },
    {
        id: 3,
        type: 'image',
        src: gallery3,
        category: "Campus",
        alt: "Campus grounds"
    },
    {
        id: 4,
        type: 'image',
        src: gallery4, // large vertical often? or horizontal? Assuming standard crop.
        category: "Learning",
        alt: "Student learning"
    },
    {
        id: 5,
        type: 'video',
        src: gallery5,
        category: "Highlights",
        alt: "Academy highlights video"
    },
    {
        id: 6,
        type: 'image',
        src: gallery6,
        category: "Community",
        alt: "Community gathering"
    },
];

const Gallery = () => {
    const [filter, setFilter] = useState('All');

    return (
        <section id="gallery" className="py-24 md:py-32 bg-brand-light">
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
                            {/* Media Render Logic */}
                            {item.type === 'video' ? (
                                <>
                                    <video
                                        src={item.src}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                    />
                                    <div className="absolute top-4 right-4 bg-black/50 p-2 rounded-full backdrop-blur-sm">
                                        <Play size={16} className="text-white fill-white" />
                                    </div>
                                </>
                            ) : (
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <div>
                                    <span className="text-white font-bold text-lg block">{item.category}</span>
                                    <span className="text-slate-200 text-sm">{item.alt}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* <div className="mt-12 text-center">
                    <Button variant="outline" className="border-slate-300 text-slate-600 hover:border-brand-green hover:text-brand-green">
                        View Full Gallery
                    </Button>
                </div> */}
            </div>
        </section>
    );
};

export default Gallery;
