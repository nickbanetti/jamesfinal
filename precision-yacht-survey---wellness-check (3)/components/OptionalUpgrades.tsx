import React from 'react';
import { Section } from './ui/Section';
import { ADD_ONS } from '../constants';
import { Zap, Activity, Anchor } from 'lucide-react';

const iconMap: Record<number, React.ElementType> = {
    0: Activity, // Oil
    1: Zap, // Thermal
    2: Anchor // Haul out
};

export const OptionalUpgrades: React.FC = () => {
    return (
        <Section id="upgrades" className="bg-charcoal py-24 md:py-32 relative overflow-hidden">
             {/* Abstract Dark Background */}
             <div className="absolute inset-0 bg-navy/20" />
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-navyLight/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <h3 className="font-serif text-3xl md:text-5xl text-white mb-6 tracking-tight">Diagnostic Upgrades</h3>
                        <p className="text-white/60 text-lg font-light leading-relaxed">
                            Available when you need a deeper look into specific systems. <br/>
                            Often added for high-hour vessels or pre-season prep.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {ADD_ONS.map((addon, idx) => {
                        const Icon = iconMap[idx] || Zap;
                        return (
                            <div key={idx} className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold/30 transition-all duration-300 flex flex-col justify-between min-h-[280px]">
                                <div>
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/5 text-white">
                                        <Icon className="w-5 h-5 text-gold" />
                                    </div>
                                    <h4 className="font-sans text-xl text-white font-medium mb-3 tracking-wide">{addon.title}</h4>
                                    <p className="text-base text-white/60 leading-relaxed font-light">{addon.description}</p>
                                </div>
                                <div className="mt-8 flex items-center text-gold text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                    Add to scope
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
};