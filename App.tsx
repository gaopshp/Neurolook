import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import IntegrationDemo from './components/IntegrationDemo';
import Security from './components/Security';
import Investors from './components/Investors';

const App: React.FC = () => {
  return (
    <div className="bg-[#020617] min-h-screen text-white relative selection:bg-cyan-500/30">
      
      {/* Global Background Effects - Fixed position so they stay while scrolling */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* The Grid */}
        <div className="absolute inset-0 bg-tech-grid opacity-40"></div>
        {/* Ambient Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[-5%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </div>

      <Navbar />
      
      <main className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth relative z-10">
        <section id="start" className="snap-start h-screen w-full flex items-center justify-center relative">
          <Hero />
        </section>

        <section id="features" className="snap-start min-h-screen w-full flex items-center justify-center relative">
           <Features />
        </section>

        <section id="integration" className="snap-start min-h-screen w-full flex items-center justify-center relative">
          <IntegrationDemo />
        </section>

        <section id="security" className="snap-start min-h-screen w-full flex items-center justify-center relative">
          <Security />
        </section>

        <section id="investors" className="snap-start min-h-screen w-full flex items-center justify-center relative">
          <Investors />
        </section>
      </main>
    </div>
  );
};

export default App;