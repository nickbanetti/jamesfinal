import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ChevronDown, Globe, Anchor } from 'lucide-react';

export const Hero: React.FC = () => {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="overview" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=2940" 
                    alt="Luxury Yacht at Anchor" 
                    className="w-full h-full object-cover scale-105"
                />
                {/* Lightened gradient for more 'pop' on the white yacht */}
                <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/20 to-navy/70" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-10"
                >
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-2">
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
                            <Anchor className="w-3 h-3 text-gold" />
                            <span className="text-xs font-bold tracking-[0.2em] text-white uppercase">The Standard</span>
                        </div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-navy/40 backdrop-blur-xl shadow-lg">
                            <Globe className="w-3 h-3 text-white/70" />
                            <span className="text-xs font-semibold tracking-wider text-white/90 uppercase">Nationwide Concierge</span>
                        </div>
                    </div>

                    <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium text-white leading-[1.05] tracking-tight max-w-6xl mx-auto drop-shadow-2xl">
                        The Yacht <br/>
                        <span className="italic text-white/90">Wellness Standard.</span>
                    </h1>

                    <p className="font-sans text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
                        Proactive stewardship for high-activity assets. <br className="hidden md:block"/>
                        Converting technical data into peace of mind.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8">
                        <button 
                            onClick={scrollToContact}
                            className="px-12 py-5 bg-white text-navy rounded-full font-semibold text-lg hover:bg-bone transition-all duration-300 shadow-[0_20px_40px_-15px_rgba(255,255,255,0.3)] hover:shadow-[0_25px_50px_-12px_rgba(255,255,255,0.5)] transform hover:-translate-y-1"
                        >
                            Reserve Service Window
                        </button>
                        <a 
                            href="mailto:James@precisionyachtsurvey.com?subject=Sample%20Report%20Request%20-%20Precision%20Yacht%20Survey%20Brochure%20App"
                            className="px-10 py-5 bg-black/20 backdrop-blur-xl text-white border border-white/10 rounded-full font-medium hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-3 group"
                        >
                            <FileText className="w-5 h-5 text-white/70 group-hover:text-gold transition-colors" />
                            Sample Report
                        </a>
                    </div>
                </motion.div>
            </div>

            <motion.div 
                className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 text-white/30"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
                <ChevronDown className="w-6 h-6" />
            </motion.div>
        </section>
    );
};