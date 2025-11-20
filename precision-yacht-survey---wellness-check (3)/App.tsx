import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhoItsFor } from './components/WhoItsFor';
import { WhyManagement } from './components/WhyManagement';
import { WhatWeExamine } from './components/WhatWeExamine';
import { WhatYouReceive } from './components/WhatYouReceive';
import { OptionalUpgrades } from './components/OptionalUpgrades';
import { Pricing } from './components/Pricing';
import { HowItFits } from './components/HowItFits';
import { ScopeAndContact } from './components/ScopeAndContact';

const App: React.FC = () => {
    return (
        <main className="bg-bone min-h-screen text-charcoal font-sans selection:bg-navy selection:text-gold overflow-x-hidden">
            <Navbar />
            <Hero />
            <WhoItsFor />
            <WhyManagement />
            <WhatYouReceive />
            <WhatWeExamine />
            <OptionalUpgrades />
            <Pricing />
            <HowItFits />
            <ScopeAndContact />
        </main>
    );
};

export default App;