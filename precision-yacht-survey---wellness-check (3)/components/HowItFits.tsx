import React from 'react';
import { Anchor, Wrench, ShieldCheck } from 'lucide-react';

export const HowItFits: React.FC = () => {
    return (
        <section id="philosophy" className="py-32 bg-[#E3EFF6]/30 relative overflow-hidden">
             {/* Background Texture - Low Z-Index */}
             <div className="absolute inset-0 opacity-5 pointer-events-none z-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230E2B47' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
             }} />

            {/* Decorative Blobs - strictly z-0 */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-navy/5 rounded-full blur-[80px] z-0 pointer-events-none" />
            <div className="absolute bottom-20 right-10 w-64 h-64 bg-gold/10 rounded-full blur-[80px] z-0 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="font-serif text-4xl md:text-6xl text-navy mb-6 leading-tight tracking-tight">
                        The Winning <span className="italic text-navyLight/60">Triad.</span>
                    </h2>
                    <p className="text-xl text-navy/70 font-light leading-relaxed">
                        We don't replace your crew—we empower them. <br/>
                        A successful yacht program relies on three distinct pillars of support.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    
                    {/* Column 1: Operations (Captain) */}
                    <div className="bg-white/40 backdrop-blur-sm border border-white/50 p-8 rounded-3xl flex flex-col relative z-10">
                        <div className="flex items-center gap-4 mb-6 opacity-60 grayscale">
                            <div className="p-3 bg-navy/10 rounded-xl">
                                <Anchor className="w-6 h-6 text-navy" />
                            </div>
                            <h4 className="font-bold text-navy text-sm uppercase tracking-widest">The Captain</h4>
                        </div>
                        <h5 className="font-serif text-2xl text-navy/60 mb-4">Command & Experience</h5>
                        <p className="text-navy/60 font-light leading-relaxed flex-grow">
                            Focused on the itinerary, guest safety, and the "big picture." They rely on us to provide the <span className="font-medium text-navy/80">technical budget justification</span> that owners respect.
                        </p>
                    </div>

                    {/* Column 2: Execution (Mechanic) */}
                    <div className="bg-white/40 backdrop-blur-sm border border-white/50 p-8 rounded-3xl flex flex-col relative z-10">
                        <div className="flex items-center gap-4 mb-6 opacity-60 grayscale">
                            <div className="p-3 bg-navy/10 rounded-xl">
                                <Wrench className="w-6 h-6 text-navy" />
                            </div>
                            <h4 className="font-bold text-navy text-sm uppercase tracking-widest">The Mechanic</h4>
                        </div>
                        <h5 className="font-serif text-2xl text-navy/60 mb-4">Repair & Response</h5>
                        <p className="text-navy/60 font-light leading-relaxed flex-grow">
                            Focused on keeping systems running. We act as their <span className="font-medium text-navy/80">diagnostic partner</span>, identifying the work early so they can schedule repairs on their terms, not in an emergency.
                        </p>
                    </div>

                    {/* Column 3: Verification (Precision) */}
                    <div className="bg-white shadow-2xl border border-navy/5 p-8 rounded-3xl flex flex-col transform md:-translate-y-4 relative z-20 ring-1 ring-navy/5">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-navy text-white text-[10px] font-bold uppercase tracking-[0.2em] py-1 px-3 rounded-full shadow-lg">
                            The Missing Piece
                        </div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-navy rounded-xl shadow-lg">
                                <ShieldCheck className="w-6 h-6 text-white" />
                            </div>
                            <h4 className="font-bold text-navy text-sm uppercase tracking-widest">Precision Survey</h4>
                        </div>
                        <h5 className="font-serif text-2xl text-navy mb-4">Verification & Advocacy</h5>
                        <p className="text-charcoal/80 font-light leading-relaxed flex-grow">
                            Focused on <span className="font-medium text-navy">Asset Intelligence</span>. We provide the neutral, forensic baseline that proves the program is working and protects the resale value of the vessel.
                        </p>
                        <div className="mt-6 pt-6 border-t border-navy/5">
                            <p className="text-xs text-navy/40 font-bold uppercase tracking-widest mb-2">Why you need us:</p>
                            <p className="text-sm text-navy font-medium italic">
                                "We confirm the system is healthy, so the crew gets the credit."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};