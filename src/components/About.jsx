import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 bg-white">
            <div className="container mx-auto">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-5xl font-bold font-heading text-brand-dark mb-8"
                    >
                        A Historic New Chapter at <br /><span className="text-brand-green">Baithar Juma Masjid</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="prose prose-lg mx-auto text-slate-600 leading-relaxed"
                    >
                        <p className="mb-6">
                            For over 11 years, our institution has been a beacon of Islamic and modern education.
                            After four successful years in various locations, we have embarked on a transformative journey
                            at the historic <strong>Baithar Muhyuddeen Kendra Juma Masjid</strong> in Harekala, Mangalore.
                        </p>
                        <p>
                            We remain committed to fostering an environment where spiritual values and academic excellence
                            go hand-in-hand, inspiring a new generation of learners to carry forward the light of knowledge.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
