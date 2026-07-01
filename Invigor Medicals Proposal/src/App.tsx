import { Pill, Columns4, RotateCcw, TrendingUp, Sparkles, Phone, ShieldCheck } from 'lucide-react';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Workflow from './components/Workflow';
import RevenueEngine from './components/RevenueEngine';

export default function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070b0d] text-gray-100 font-sans selection:bg-teal-500 selection:text-black antialiased">
      
      {/* Premium Glassmorphism Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#070b0d]/70 backdrop-blur-md border-b border-gray-800/60">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          
          {/* Main Proposal Branding */}
          <div className="flex items-center gap-2 sm:gap-2.5 hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-400 flex items-center justify-center text-black font-black shadow-[0_0_15px_rgba(45,212,191,0.3)] shrink-0">
              <Pill className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-[10px] sm:text-sm font-extrabold text-white uppercase tracking-wider font-display truncate max-w-[130px] sm:max-w-none">Invigor Medical Ltd.</h2>
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping shrink-0"></span>
              </div>
              <p className="text-[8px] sm:text-[10px] text-gray-400 tracking-tight">Interactive Stakeholder Briefing</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-gray-400">
            <button
              onClick={() => scrollToSection('benefits-section')}
              className="hover:text-teal-400 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Columns4 className="w-3.5 h-3.5 text-teal-400" />
              Strategic Benefits
            </button>
            <button
              onClick={() => scrollToSection('workflow-section')}
              className="hover:text-teal-400 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 text-teal-400" />
              Digital Workflow
            </button>
            <button
              onClick={() => scrollToSection('revenue-section')}
              className="hover:text-teal-400 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
              ROI Revenue Engine
            </button>
          </nav>

          {/* Contact / Call-to-Action */}
          <div>
            <button
              onClick={() => scrollToSection('revenue-section')}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 font-extrabold text-[10px] sm:text-xs uppercase tracking-wider hover:bg-teal-500/20 active:scale-95 transition-all cursor-pointer shadow-inner shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
              Run ROI Engine
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Sections */}
      <main>
        
        {/* Cinematic Hero Entrance Layout */}
        <Hero
          onScrollToBenefits={() => scrollToSection('benefits-section')}
          onScrollToRevenue={() => scrollToSection('revenue-section')}
        />

        {/* Benefits Comparison Layout */}
        <Benefits />

        {/* Dynamic Dispatch Walkthrough */}
        <Workflow />

        {/* ROI Profit Calculator */}
        <RevenueEngine />

      </main>

      {/* Stakeholder Deep Briefing Footer */}
      <footer className="bg-[#050709] border-t border-gray-800 py-16 text-left relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-teal-500/5 glow-blur"></div>
        
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/30">
                  <Pill className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-display">Invigor Medical Ltd.</h3>
              </div>
              <p className="text-xs text-gray-400 leading-normal max-w-xs font-light">
                Securing chronic medication loops using patient-centric digital access, visual checkouts, and fully secure automated compliance sync.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-teal-400 font-mono font-medium">
                <ShieldCheck className="w-4 h-4" /> Confidential Executive Proposal
              </div>
            </div>

            <div className="md:col-span-4 space-y-3 font-light text-xs text-gray-500">
              <h4 className="text-[10px] font-bold font-mono tracking-widest text-gray-400 uppercase">Strategic Assumptions</h4>
              <p className="leading-relaxed">
                Adherence statistics originate from standard national medication adherence research. Custom app integration features do not conflict with active, standard pharmacy management systems (PMS).
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 text-xs md:text-right">
              <h4 className="text-[10px] font-bold font-mono tracking-widest text-gray-400 uppercase md:text-right">Project Scope</h4>
              <p className="text-gray-500">AISTUDIO-Prototype Version 1.4.0</p>
              <p className="text-[#2dd4bf] font-medium font-mono">Status: Ready to Deploy</p>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
            <span>© 2026 Invigor Medical Ltd. All rights reserved. Secure Cloud Environment.</span>
            <div className="flex items-center gap-4">
              <span className="hover:text-teal-400 cursor-pointer transition-colors">Workspace Terms</span>
              <span className="hover:text-teal-400 cursor-pointer transition-colors">Privacy Shield</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
