import React from 'react';
import { motion } from 'framer-motion';

const alumni = [
    {
        quote: "The integrated curriculum allowed me to pursue my passion in engineering without compromising my religious studies.",
        name: "Abdullah",
        title: "Hafiz & Software Engineer"
    },
    {
        quote: "Baithar Academy provided the foundation I needed to become a scholar and a successful entrepreneur.",
        name: "Muhammad",
        title: "Islamic Scholar & Businessman"
    },
    {
        quote: "A truly transformative experience that shaped my character and career.",
        name: "Ibrahim",
        title: "Teacher & Hafiz"
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 md:py-32 bg-brand-light">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold font-heading text-brand-dark"
                    >
                        Alumni Success <span className="text-brand-gold">Stories</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {alumni.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-relaxed border border-slate-100"
                        >
                            <div className="mb-6 text-brand-gold">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                                </svg>
                            </div>
                            <p className="text-slate-600 mb-6 italic text-lg leading-relaxed">"{item.quote}"</p>
                            <div>
                                <h4 className="font-bold text-brand-dark">{item.name}</h4>
                                <p className="text-sm text-brand-green font-medium">{item.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
