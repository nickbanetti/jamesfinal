import React from 'react';
import { Section } from './ui/Section';
import { Check } from 'lucide-react';

export const WhoItsFor: React.FC = () => {
    const list = [
        "High-utilization charter & private programs",
        "Owners demanding uncompromised uptime",
        "Teams requiring defensible operational history"
    ];

    return (
        <Section id="who-its-for" className="py-0 px-0 max-w-none">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
                {/* Image Side */}
                <div className="relative h-[50vh] lg:h-auto w-full overflow-hidden order-2 lg:order-1">
                    <img 
                        src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=2662" 
                        alt="Yacht Captain on Deck" 
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
                </div>

                {/* Content Side */}
                <div className="bg-bone flex flex-col justify-center p-12 lg:p-24 order-1 lg:order-2">
                    <div className="max-w-lg">
                        <h2 className="font-serif text-4xl md:text-5xl text-navy mb-12 tracking-tight">
                            Built for the <br/>
                            <span className="italic text-gold">professional</span> mindset.
                        </h2>
                        
                        <ul className="space-y-8 mb-12">
                            {list.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-6 group">
                                    <div className="mt-1 w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                                        <Check className="w-4 h-4 text-navy group-hover:text-gold transition-colors" />
                                    </div>
                                    <span className="text-xl md:text-2xl text-charcoal font-light leading-tight">{item}</span>
                                </li>
                            ))}
                        </ul>
                        
                        <div className="inline-block border-t border-navy/10 pt-6">
                            <p className="text-sm text-charcoal/60 font-medium tracking-wide">
                                CADENCE: QUARTERLY FOR CHARTER • BIANNUAL FOR PRIVATE
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};