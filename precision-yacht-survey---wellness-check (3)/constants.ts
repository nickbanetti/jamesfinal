import { NavItem, FeatureCard, ExaminationPoint, Deliverable, PricingTier, AddOn } from './types';

export const NAV_ITEMS: NavItem[] = [
    { label: 'Overview', id: 'overview' },
    { label: 'The Standard', id: 'who-its-for' },
    { label: 'Asset Intelligence', id: 'management' },
    { label: 'Deliverables', id: 'deliverables' },
    { label: 'Scope', id: 'scope' },
    { label: 'Upgrades', id: 'upgrades' },
    { label: 'Program', id: 'program' },
    { label: 'The Triad', id: 'philosophy' },
    { label: 'Concierge', id: 'contact' },
];

export const MANAGEMENT_FEATURES: FeatureCard[] = [
    {
        icon: 'ShieldCheck',
        title: 'Continuous Asset Intelligence',
        description: 'We provide the neutral, forensic data stream that validates the vessel’s condition. It’s the technical baseline that proves the maintenance investment is delivering results.'
    },
    {
        icon: 'Award',
        title: 'The "Defensible Record"',
        description: 'A gap in history costs money at closing. We build a photo-documented, ABYC-referenced timeline of vessel health that maximizes resale value and protects the management team.'
    },
    {
        icon: 'Wrench',
        title: 'Technical Advocacy',
        description: 'We identify the needs so your Captain doesn’t have to fight for the budget. Our reports provide the impartial technical justification for necessary repairs and upgrades.'
    }
];

export const EXAMINATION_POINTS: (ExaminationPoint & { details: string[] })[] = [
    {
        id: 'shore-power',
        title: 'Shore Power & Electrical',
        description: 'Thermal loading analysis and protection verification.',
        details: ['ELCI & GFCI trip-curve validation', 'Thermal imaging of inlets & cords', 'Voltage drop analysis under load']
    },
    {
        id: 'batteries',
        title: 'Batteries & DC Health',
        description: 'Chemistry verification and charge profile matching.',
        details: ['Chemistry/Charger profile mismatch check', 'Over-current protection (ABYC E-11)', 'Terminal thermal integrity']
    },
    {
        id: 'engines',
        title: 'Propulsion Support (Visual)',
        description: 'Non-invasive inspection of peripheral failure points.',
        details: ['Raw water flow restrictions', 'Hose date code verification (SAE J1527)', 'Mount corrosion & isolation']
    },
    {
        id: 'safety',
        title: 'Compliance & Safety',
        description: 'USCG & Insurance carriage requirement check.',
        details: ['Flare & Extinguisher date registry', 'High-water alarm function tests', 'Ground tackle & windlass load test']
    },
    {
        id: 'bilge',
        title: 'Fluid Control & Through-Hulls',
        description: 'Integrity of the vessel’s watertight envelope.',
        details: ['Seacock operation verification', 'Pump flow & float switch hysteresis', 'Anti-siphon loop geometry']
    },
    {
        id: 'corrosion',
        title: 'Corrosion & Bonding',
        description: 'Electrochemical protection analysis.',
        details: ['Anode depletion percentage', 'Bonding system continuity checks', 'Galvanic isolator function']
    }
];

export const DELIVERABLES: string[] = [
    'Priority-coded action list (Safety vs. Maintenance)',
    'Photo evidence set matched to ABYC standards',
    'Safety readiness snapshot (gear on board, missing, expiring)',
    'Serial & date log for key equipment',
    'Trend view over time (for recurring clients)'
];

export const ADD_ONS: AddOn[] = [
    {
        title: 'Fluids Analysis (Lab)',
        description: 'Spectroscopic analysis of engine/genset oil and coolant to detect internal wear metals.'
    },
    {
        title: 'Thermographic Survey',
        description: 'Full-vessel electrical panel and mechanical IR sweep to visualize invisible heat signatures.'
    },
    {
        title: 'Running Gear (Haul-Out)',
        description: 'Cutless bearing, shaft, and prop inspection during scheduled yard periods.'
    }
];

export const PRICING_TIERS: PricingTier[] = [
    { size: 'Up to 45 ft', price: '$400 / visit' },
    { size: '45–55 ft', price: '$500 / visit' },
    { size: '55–65 ft', price: '$600 / visit' },
];