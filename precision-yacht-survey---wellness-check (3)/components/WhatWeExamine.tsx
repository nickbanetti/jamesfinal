import React, { useState } from 'react';
import { Section } from './ui/Section';
import { EXAMINATION_POINTS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Activity } from 'lucide-react';

export const WhatWeExamine: React.FC = () => {
    const [expandedId, setExpandedId] = useState<string | null>('engines'); // Default open one

    const toggle = (id: string) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <div id="scope" className="bg-navy py-24 md:py-32 relative overflow-hidden">
            {/* Abstract Background Graphic */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-navyLight/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-gold mb-4">
                            <Activity className="w-5 h-5" />
                            <span className="text-sm font-bold tracking-widest uppercase">Scope of Work</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-6xl text-white tracking-tight">What we examine.</h2>
                    </div>
                    <p className="text-white/60 max-w-sm text-right md:text-left hidden md:block">
                        A typical visit documents roughly 150–250 observation points, focused on high-impact systems.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Interactive List */}
                    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {EXAMINATION_POINTS.map((point) => (
                            <div
                                key={point.id}
                                onClick={() => toggle(point.id)}
                                className={`
                                    group rounded-2xl transition-all duration-300 cursor-pointer border
                                    ${expandedId === point.id 
                                        ? 'bg-white/10 border-white/20 shadow-lg backdrop-blur-sm' 
                                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'}
                                `}
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className={`font-serif text-xl transition-colors ${expandedId === point.id ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                                            {point.title}
                                        </h3>
                                        <motion.div
                                            animate={{ rotate: expandedId === point.id ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <ChevronDown className={`w-5 h-5 ${expandedId === point.id ? 'text-gold' : 'text-white/30'}`} />
                                        </motion.div>
                                    </div>
                                    
                                    <AnimatePresence>
                                        {expandedId === point.id && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pt-4 border-t border-white/10 mt-4">
                                                    <p className="text-white/90 text-base mb-4 font-light">
                                                        {point.description}
                                                    </p>
                                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                        {point.details.map((detail, idx) => (
                                                            <li key={idx} className="text-white/50 text-sm flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-gold rounded-full" />
                                                                {detail}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};