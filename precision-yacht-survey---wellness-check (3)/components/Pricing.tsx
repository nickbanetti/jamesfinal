import React from 'react';
import { Section } from './ui/Section';
import { PRICING_TIERS } from '../constants';
import { Check, Anchor } from 'lucide-react';

export const Pricing: React.FC = () => {
    return (
        <Section id="program" className="py-32 bg-bone relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <h2 className="font-serif text-4xl md:text-6xl text-navy mb-6 tracking-tight">
                        Program <span className="italic text-gold">Cadence</span>
                    </h2>
                    <p className="text-xl text-charcoal/60 font-light">
                        Predictable rotations designed to maintain vessel readiness without disrupting owner usage.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                    
                    {/* Option 1: Private */}
                    <div className="bg-white rounded-[2.5rem] p-12 border border-navy/5 shadow-lg flex flex-col relative overflow-hidden group hover:shadow-2xl transition-all duration-500 z-10">
                        {/* Blob must be z-0 to not block clicks */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-navy/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none z-0" />
                        
                        <div className="mb-8 relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <Anchor className="w-5 h-5 text-navy/40" />
                                <span className="text-xs font-bold tracking-[0.2em] text-navy/40 uppercase">Private Vessels</span>
                            </div>
                            <h3 className="font-serif text-3xl md:text-4xl text-navy">Bi-Annual Rhythm</h3>
                        </div>

                        <div className="flex-grow space-y-6 mb-12 relative z-10">
                            <p className="text-charcoal/70 text-lg font-light leading-relaxed">
                                Ideal for seasonal readiness. Typically scheduled Pre-Season and Pre-Storage/Winterization to ensure the vessel is ready for owner arrival or dormancy.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-navy/70">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                    Seasonal baseline documentation
                                </li>
                                <li className="flex items-center gap-3 text-navy/70">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                                    System verification before heavy use
                                </li>
                            </ul>
                        </div>

                        <div className="pt-8 border-t border-navy/5 relative z-10">
                            <p className="text-sm text-navy/40 font-medium uppercase tracking-wider mb-4">Tiered Access</p>
                            <div className="space-y-3">
                                {PRICING_TIERS.map((tier, idx) => (
                                    <div key={idx} className="flex justify-between items-center">
                                        <span className="text-charcoal/80 font-medium">{tier.size}</span>
                                        <span className="font-serif text-navy text-xl">{tier.price}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Option 2: Charter */}
                    <div className="bg-navy rounded-[2.5rem] p-12 border border-white/10 shadow-2xl flex flex-col relative overflow-hidden group z-10">
                         {/* Decorative Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-navyLight/50 to-navy z-0" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none z-0" />
                        
                        <div className="relative z-10 mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <Anchor className="w-5 h-5 text-gold" />
                                <span className="text-xs font-bold tracking-[0.2em] text-gold uppercase">Charter Fleets</span>
                            </div>
                            <h3 className="font-serif text-3xl md:text-4xl text-white">Quarterly Rotation</h3>
                        </div>

                        <div className="relative z-10 flex-grow space-y-6 mb-12">
                            <p className="text-white/80 text-lg font-light leading-relaxed">
                                High-frequency checks for assets running 20–30+ trips per month. Focuses on wear-and-tear, safety gear compliance, and rapid turnaround.
                            </p>
                             <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-white/70">
                                    <Check className="w-4 h-4 text-gold" />
                                    Priority scheduling window
                                </li>
                                <li className="flex items-center gap-3 text-white/70">
                                    <Check className="w-4 h-4 text-gold" />
                                    Concierge fleet coordination
                                </li>
                                 <li className="flex items-center gap-3 text-white/70">
                                    <Check className="w-4 h-4 text-gold" />
                                    Trend analysis across multiple vessels
                                </li>
                            </ul>
                        </div>

                         <div className="relative z-10 pt-8 border-t border-white/10">
                            <p className="text-sm text-white/40 font-medium uppercase tracking-wider mb-4">Tiered Access</p>
                             <div className="space-y-3">
                                {PRICING_TIERS.map((tier, idx) => (
                                    <div key={idx} className="flex justify-between items-center text-white/90">
                                        <span className="font-medium opacity-80">{tier.size}</span>
                                        <span className="font-serif text-xl">{tier.price}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};