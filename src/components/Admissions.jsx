import React from 'react';
import { motion } from 'framer-motion';
import { FileDown, ArrowRight } from 'lucide-react';
import Button from './ui/Button';
import admissionForm from '../assets/admissionform.pdf';

const Admissions = () => {
    return (
        <section id="admissions" className="py-24 md:py-32 bg-brand-light relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-green/5 blur-3xl rounded-l-full" />

            <div className="container mx-auto relative z-10">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-3xl shadow-relaxed border border-brand-green/10 p-8 md:p-12 text-center"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-brand-gold/10 text-brand-gold font-bold text-xs tracking-wider uppercase mb-6">
                            Admissions Open
                        </span>

                        <h2 className="text-3xl md:text-5xl font-bold font-heading text-brand-dark mb-6">
                            Join <span className="text-brand-gold">Ahlussuffa </span> Excellency
                        </h2>

                        <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl mx-auto">
                            Ready to embark on a journey of spiritual and academic excellence?
                            Download our admission form below. Please fill it out completely and bring a printed copy
                            when you visit our campus for admission.
                        </p>

                        <div className="flex flex-col  items-center justify-center gap-6">
                            <a
                                href={admissionForm}
                                download="Ahlussuffa_Admission_Form.pdf"
                                className="group relative inline-flex h-14 md:h-12 items-center justify-center overflow-hidden rounded-full bg-brand-green px-8 font-medium text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-lg hover:-translate-y-1"
                            >
                                <span className="mr-2 text-sm md:text-base">Download Admission Form</span>
                                <FileDown size={20} className="group-hover:animate-bounce" />
                            </a>

                            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                <span>Need help?</span>
                                <a href="/contact" className="text-brand-green hover:underline flex items-center gap-1">
                                    Contact Us <ArrowRight size={14} />
                                </a>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                            <div className="bg-slate-50 p-4 rounded-xl">
                                <span className="block text-brand-green font-bold text-xl mb-1">01</span>
                                <h4 className="font-bold text-brand-dark mb-1">Download</h4>
                                <p className="text-sm text-slate-500">Get the offical admission form PDF.</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl">
                                <span className="block text-brand-green font-bold text-xl mb-1">02</span>
                                <h4 className="font-bold text-brand-dark mb-1">Fill Details</h4>
                                <p className="text-sm text-slate-500">Complete all required fields.</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl">
                                <span className="block text-brand-green font-bold text-xl mb-1">03</span>
                                <h4 className="font-bold text-brand-dark mb-1">Visit Us</h4>
                                <p className="text-sm text-slate-500">Submit the form at our office.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Admissions;
