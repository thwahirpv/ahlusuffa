import React from 'react';
import { ACADEMY_INFO, NAV_LINKS } from '../../constants';
import logo from '../../assets/logo.png';

const Footer = () => {
    return (
        <footer id="contact" className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12">
                    {/* Identity */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <img src={logo} alt="Baithar Academy Logo" className="w-10 h-10 object-contain brightness-0 invert" />
                            <span className="text-xl font-bold font-heading text-white">Ahlussuffa Excellency</span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            {ACADEMY_INFO.tagline}
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map(link => (
                                <li key={link.label}>
                                    <a href={link.href} className="hover:text-brand-gold transition-colors text-sm">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-white font-bold mb-6">Contact Us</h4>
                        <div className="space-y-4 text-sm">
                            <p>
                                <span className="block text-slate-500 mb-1">Address</span>
                                {ACADEMY_INFO.location}
                            </p>
                            <p>
                                <span className="block text-slate-500 mb-1">Phone</span>
                                {ACADEMY_INFO.phone}
                            </p>
                            <p>
                                <span className="block text-slate-500 mb-1">Email</span>
                                {ACADEMY_INFO.email}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} {ACADEMY_INFO.name}. All rights reserved.</p>
                    <p>Designed with excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
