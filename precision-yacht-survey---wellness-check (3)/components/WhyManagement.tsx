import React from 'react';
import { Section } from './ui/Section';
import { MANAGEMENT_FEATURES } from '../constants';
import { ShieldCheck, Award, Wrench } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
    ShieldCheck,
    Award,
    Wrench
};

export const WhyManagement: React.FC = () => {
    return (
        <section id="management" className="relative py-32 overflow-hidden">
            {/* Parallax Background Image */}
            <div className="absolute inset-0 z-0">
                 <img 
                    src="https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=2940&auto=format&fit=crop" 
                    alt="Yacht Crew Management" 
                    className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-navy/80 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/20" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
                <div className="mb-20 text-center max-w-3xl mx-auto">
                    <span className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-gold text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md mb-6 inline-block">
                        Asset Stewardship
                    </span>
                    <h2 className="font-serif text-4xl md:text-6xl text-white mb-6 tracking-tight">
                        Trust, but <br/>
                        <span className="italic text-gold">verify.</span>
                    </h2>
                    <p className="text-xl text-white/70 font-light leading-relaxed">
                        We don't replace your team—we equip them. We provide the standardized technical baseline that proves your asset is being managed to the highest standard.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {MANAGEMENT_FEATURES.map((feature, idx) => {
                        const Icon = iconMap[feature.icon];
                        return (
                            <div 
                                key={idx}
                                className="group bg-navy/40 backdrop-blur-xl p-10 rounded-[2rem] border border-white/10 hover:border-gold/50 hover:bg-navy/60 transition-all duration-500 shadow-2xl"
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                                    <Icon className="w-6 h-6 text-gold" />
                                </div>
                                <h3 className="font-serif text-2xl text-white font-medium mb-4 tracking-wide">{feature.title}</h3>
                                <p className="text-white/60 leading-relaxed text-lg font-light">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};