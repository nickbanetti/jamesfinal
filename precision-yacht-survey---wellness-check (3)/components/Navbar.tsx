import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { Anchor, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        setMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled || mobileMenuOpen ? 'bg-bone/90 backdrop-blur-md shadow-sm border-b border-navy/5' : 'bg-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
                {/* Logo Area */}
                <div 
                    className="flex items-center gap-2 cursor-pointer" 
                    onClick={() => scrollToSection('overview')}
                >
                    <Anchor className={`w-6 h-6 ${isScrolled || mobileMenuOpen ? 'text-navy' : 'text-white/90 drop-shadow-md'}`} />
                    <span className={`font-serif font-bold text-lg tracking-wide ${isScrolled || mobileMenuOpen ? 'text-navy' : 'text-white/90 drop-shadow-md'}`}>
                        PRECISION
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`text-sm font-medium transition-colors ${isScrolled ? 'text-charcoal/80 hover:text-navy' : 'text-white/80 hover:text-white drop-shadow-sm'}`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button 
                        onClick={() => scrollToSection('contact')}
                        className={`px-5 py-2 text-sm font-medium rounded-full transition-all ${
                            isScrolled 
                                ? 'bg-navy text-bone hover:bg-navyLight' 
                                : 'bg-white text-navy hover:bg-bone shadow-lg'
                        }`}
                    >
                        Concierge
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={isScrolled || mobileMenuOpen ? 'text-navy' : 'text-white'}>
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-bone border-b border-navy/10 py-6 px-6 flex flex-col gap-4 shadow-lg">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className="text-left text-lg font-serif text-navy py-2 border-b border-navy/5"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
};