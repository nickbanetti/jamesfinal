import React from 'react';
import { Section } from './ui/Section';
import { Mail, Phone, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
    return (
        <footer id="contact" className="bg-navy text-bone pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                
                {/* About / Credentials */}
                <div className="mb-20 max-w-2xl">
                    <h3 className="font-serif text-2xl text-white mb-4">About the Program</h3>
                    <p className="text-bone/70 mb-6 leading-relaxed">
                        The Boat Wellness Check Program is built and overseen by a marine surveyor with ABYC-style practice and USCG small-vessel guidance in mind.
                    </p>
                    <div className="flex gap-4 text-sm text-bone/50 uppercase tracking-wide">
                        <span>Chapman-Trained</span>
                        <span>•</span>
                        <span>ABYC Advisory Work</span>
                    </div>
                </div>

                {/* Contact Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end border-t border-white/10 pt-12">
                    <div>
                        <h2 className="font-serif text-3xl font-bold mb-2">PRECISION YACHT SURVEY</h2>
                        <p className="text-gold tracking-widest uppercase text-sm mb-8">Clarity & Confidence</p>
                        
                        <div className="flex flex-col gap-3">
                            <a href="tel:7867769118" className="flex items-center gap-3 text-bone/80 hover:text-white transition-colors">
                                <Phone className="w-4 h-4" /> 786-776-9118
                            </a>
                            <a href="mailto:James@precisionyachtsurvey.com" className="flex items-center gap-3 text-bone/80 hover:text-white transition-colors">
                                <Mail className="w-4 h-4" /> James@precisionyachtsurvey.com
                            </a>
                        </div>
                    </div>

                    <div className="md:text-right">
                        <p className="text-bone/60 font-light mb-6">Nationwide | Based in South Florida</p>
                        <a 
                            href="mailto:James@precisionyachtsurvey.com?subject=Sample%20Report%20Request%20-%20Precision%20Yacht%20Survey%20Brochure%20App"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-navy font-semibold rounded-full hover:bg-[#d4b67d] transition-colors shadow-lg hover:shadow-gold/20"
                        >
                            Request sample report
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center md:text-left">
                    <p className="text-xs text-bone/30">
                        © {new Date().getFullYear()} Precision Yacht Survey. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};