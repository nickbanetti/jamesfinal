import React from 'react';
import { Section } from './ui/Section';
import { CheckCircle2, FileText, Shield, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhatYouReceive: React.FC = () => {
    // Animation variants for the progress ring
    const circumference = 2 * Math.PI * 40; // r=40
    
    return (
        <Section id="deliverables" className="py-24 md:py-32 bg-bone">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-2 text-navy mb-4">
                            <span className="px-3 py-1 rounded-full bg-navy/5 border border-navy/10 text-xs font-bold tracking-widest uppercase text-navy">The Clarity Report™</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-6xl text-navy tracking-tight leading-none">
                            Data, not just <br/> <span className="italic text-gold">documents.</span>
                        </h2>
                    </div>
                    <p className="text-charcoal/60 uppercase tracking-widest text-sm font-bold mt-6 md:mt-0 text-right">
                        Deliverables
                    </p>
                </div>
                
                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Card 1: The Wellness Index (Animated Gauge) */}
                    <div className="md:col-span-5 bg-white p-8 rounded-[2rem] border border-navy/5 shadow-sm flex flex-col justify-between relative overflow-hidden min-h-[320px]">
                        <div>
                            <h3 className="font-serif text-2xl text-navy mb-1">Wellness Index™</h3>
                            <p className="text-charcoal/50 text-sm font-medium">Score & Trend</p>
                        </div>
                        
                        <div className="flex items-center justify-center py-6">
                            <div className="relative w-48 h-48">
                                {/* Background Circle */}
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="50%"
                                        cy="50%"
                                        r="40%"
                                        fill="none"
                                        stroke="#F3F4F6"
                                        strokeWidth="12"
                                    />
                                    {/* Animated Foreground Circle */}
                                    <motion.circle
                                        cx="50%"
                                        cy="50%"
                                        r="40%"
                                        fill="none"
                                        stroke="#0E2B47"
                                        strokeWidth="12"
                                        strokeLinecap="round"
                                        initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
                                        whileInView={{ strokeDashoffset: circumference - (0.86 * circumference) }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <motion.span 
                                        className="text-5xl font-serif text-navy font-bold"
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 1, duration: 0.5 }}
                                    >
                                        86
                                    </motion.span>
                                    <span className="text-xs text-charcoal/40 font-bold uppercase tracking-wide mt-1">/ 100 Wellness</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-charcoal/60 text-center">
                            A quantifiable score to track vessel health season over season.
                        </p>
                    </div>

                    {/* Card 2: Trend Line (Area Chart) */}
                    <div className="md:col-span-7 bg-navy p-8 rounded-[2rem] shadow-xl text-white flex flex-col justify-between relative overflow-hidden min-h-[320px]">
                        <div className="relative z-10">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-serif text-2xl text-white mb-1">Trend View</h3>
                                    <p className="text-white/50 text-sm font-medium">Historical Performance</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-2 rounded-full">
                                    <TrendingUp className="w-5 h-5 text-gold" />
                                </div>
                            </div>
                        </div>

                        {/* Abstract Chart Graphic */}
                        <div className="absolute inset-x-0 bottom-0 h-48 z-0">
                            <svg viewBox="0 0 500 150" className="w-full h-full" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#C6A770" stopOpacity="0.4" />
                                        <stop offset="100%" stopColor="#C6A770" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <motion.path
                                    d="M0,150 L0,120 Q125,130 250,90 T500,30 L500,150 Z"
                                    fill="url(#chartGradient)"
                                    initial={{ opacity: 0, pathLength: 0 }}
                                    whileInView={{ opacity: 1, pathLength: 1 }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                />
                                <motion.path
                                    d="M0,120 Q125,130 250,90 T500,30"
                                    fill="none"
                                    stroke="#C6A770"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                />
                            </svg>
                        </div>

                        <div className="relative z-10 grid grid-cols-3 gap-4 mt-8">
                            <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/5">
                                <p className="text-xs text-white/40 uppercase mb-1">Last Visit</p>
                                <p className="text-lg font-serif">Oct 12</p>
                            </div>
                             <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/5">
                                <p className="text-xs text-white/40 uppercase mb-1">Issues Found</p>
                                <p className="text-lg font-serif text-gold">12</p>
                            </div>
                             <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm border border-white/5">
                                <p className="text-xs text-white/40 uppercase mb-1">Priority A</p>
                                <p className="text-lg font-serif text-white">3</p>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Priority List */}
                    <div className="md:col-span-4 bg-white p-8 rounded-[2rem] border border-navy/5 shadow-sm hover:shadow-xl transition-all duration-300 group">
                         <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-navy group-hover:text-white transition-colors">
                            <CheckCircle2 className="w-6 h-6 text-navy group-hover:text-gold transition-colors" />
                         </div>
                         <h3 className="font-serif text-xl text-navy mb-2">Priority Actions</h3>
                         <p className="text-charcoal/70 text-sm leading-relaxed">
                             Items coded A/B/C by urgency so your team knows exactly what to tackle first.
                         </p>
                    </div>

                     {/* Card 4: Photo Evidence */}
                    <div className="md:col-span-4 bg-white p-8 rounded-[2rem] border border-navy/5 shadow-sm hover:shadow-xl transition-all duration-300 group">
                         <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-navy group-hover:text-white transition-colors">
                            <FileText className="w-6 h-6 text-navy group-hover:text-gold transition-colors" />
                         </div>
                         <h3 className="font-serif text-xl text-navy mb-2">Photo Evidence</h3>
                         <p className="text-charcoal/70 text-sm leading-relaxed">
                             Clear, high-res imagery matched to findings. No guessing what the report means.
                         </p>
                    </div>

                     {/* Card 5: Defensible Record */}
                    <div className="md:col-span-4 bg-white p-8 rounded-[2rem] border border-navy/5 shadow-sm hover:shadow-xl transition-all duration-300 group">
                         <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-navy group-hover:text-white transition-colors">
                            <Shield className="w-6 h-6 text-navy group-hover:text-gold transition-colors" />
                         </div>
                         <h3 className="font-serif text-xl text-navy mb-2">Safety Snapshot</h3>
                         <p className="text-charcoal/70 text-sm leading-relaxed">
                             Immediate view of gear on board, missing items, and expiry dates.
                         </p>
                    </div>

                </div>
            </div>
        </Section>
    );
};