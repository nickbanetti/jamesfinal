import React, { useState } from 'react';
import { Mail, Phone, ArrowRight, Anchor } from 'lucide-react';

export const ScopeAndContact: React.FC = () => {
    return (
        <>
            {/* Footer / Contact */}
            <footer id="contact" className="bg-navy text-white py-20 md:py-32 px-6 relative overflow-hidden">
                 {/* Background Graphic */}
                 <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-navyLight/20 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/4 pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                        <div>
                            <h2 className="font-serif text-5xl md:text-7xl font-medium mb-8 leading-[1.1] tracking-tight">
                                Ready when <br/>
                                <span className="text-gold italic">your slip is.</span>
                            </h2>
                            
                            <div className="space-y-8 mb-12">
                                <p className="text-xl text-white/70 font-light max-w-md leading-relaxed">
                                    Tell us about your vessel(s) and location. We’ll follow up with availability and a tailored plan.
                                </p>
                                
                                <div className="space-y-2">
                                    <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase mb-4">Nationwide Concierge</p>
                                    <div className="flex flex-col gap-4">
                                        <a href="tel:8009224863" className="flex items-center gap-4 text-2xl font-serif hover:text-gold transition-colors group">
                                            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all">
                                                <Phone className="w-4 h-4" />
                                            </span>
                                            (800) YACHT-MD
                                        </a>
                                        <a href="mailto:info@precisionyachtsurvey.com" className="flex items-center gap-4 text-xl font-light hover:text-gold transition-colors group">
                                             <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all">
                                                <Mail className="w-4 h-4" />
                                            </span>
                                            info@precisionyachtsurvey.com
                                        </a>
                                    </div>
                                </div>
                            </div>

                             <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm">
                                <h3 className="font-serif text-xl mb-4 text-white/90">Scope in plain language</h3>
                                <ul className="space-y-3">
                                    <li className="flex gap-3 text-white/60 font-light text-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                                        Dockside visual checks under normal access
                                    </li>
                                    <li className="flex gap-3 text-white/60 font-light text-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                                        No haul-out or disassembly included
                                    </li>
                                    <li className="flex gap-3 text-white/60 font-light text-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                                        ABYC & USCG guided observations
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact Form / Card */}
                        <div className="bg-white text-navy p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                             {/* Subtle inner glow */}
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-navy to-gold opacity-20" />
                            
                            <div className="flex items-center gap-2 mb-8">
                                <Anchor className="w-6 h-6 text-navy" />
                                <span className="font-serif font-bold text-xl tracking-wide">PRECISION</span>
                            </div>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-navy/40">First Name</label>
                                        <input type="text" className="w-full bg-bone/50 border-b border-navy/10 p-3 focus:outline-none focus:border-navy transition-colors text-lg" placeholder="Captain / Owner" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-navy/40">Last Name</label>
                                        <input type="text" className="w-full bg-bone/50 border-b border-navy/10 p-3 focus:outline-none focus:border-navy transition-colors text-lg" placeholder="Name" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-navy/40">Email Address</label>
                                    <input type="email" className="w-full bg-bone/50 border-b border-navy/10 p-3 focus:outline-none focus:border-navy transition-colors text-lg" placeholder="email@vessel.com" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-navy/40">Vessel Details</label>
                                    <input type="text" className="w-full bg-bone/50 border-b border-navy/10 p-3 focus:outline-none focus:border-navy transition-colors text-lg" placeholder="Year, Make, Model, LOA" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-navy/40">Message</label>
                                    <textarea className="w-full bg-bone/50 border-b border-navy/10 p-3 focus:outline-none focus:border-navy transition-colors text-lg resize-none h-32" placeholder="Tell us about your location and needs..."></textarea>
                                </div>

                                <button className="w-full py-5 bg-navy text-white rounded-full font-semibold text-lg hover:bg-navyLight transition-all flex items-center justify-center gap-3 group mt-4 shadow-xl">
                                    Check Availability
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>

                                <p className="text-center text-xs text-navy/40 mt-4">
                                    Limited slots available for the upcoming season.
                                </p>
                            </form>
                        </div>
                    </div>

                    <div className="border-t border-white/10 mt-24 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-xs text-white/30 font-light">
                            © {new Date().getFullYear()} Precision Yacht Survey. All rights reserved.
                        </p>
                         <div className="flex gap-6">
                            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">Terms of Service</a>
                         </div>
                    </div>
                </div>
            </footer>
        </>
    );
};