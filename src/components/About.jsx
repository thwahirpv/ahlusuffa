import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="pt-24 md:pt-32 pb-12 md:pb-16 bg-white">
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
                            With the blessings of <strong>Ustad Sultanul Ulama Kanthapuram</strong> and <strong>Ustad Dr. MAH Azhari</strong>, and under the leadership of <strong>Ustad Arshad Nurani Kamil Saqafi</strong>, we are proud to establish a legacy of excellence.
                        </p>
                        <p className="mb-6">
                            Baithar Academy serves as a distinguished off-campus of <a href="https://www.ahlussuffadars.in" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">Ahlusuffa</a>. For over 5 years, we have been a beacon of Islamic and modern education, now continuing our transformative journey at the historic <strong>Baithar Muhyuddeen Kendra Juma Masjid</strong> in Harekala, Mangalore.
                        </p>
                        <p>
                            Our parent institution, Ahlusuffa, has been providing holistic education for over eleven years—originally at Shuhada Makham in Thathoor and now at Parapram Juma Masjid, Kannur. Together, we remain committed to fostering an environment where spiritual values and academic excellence go hand-in-hand, inspiring a new generation of learners to carry forward the light of knowledge.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
