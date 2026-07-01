import { useState, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Clock, Bell, PhoneOff, Check, X, ShieldAlert, Sparkles } from 'lucide-react';
import { BENEFITS_DATA } from '../data';
import PhoneSimulator from './PhoneSimulator';

// Map dynamic string labels to Lucide icons
const iconMap: Record<string, ComponentType<any>> = {
  Columns4: LayoutGrid,
  Clock: Clock,
  BellRing: Bell,
};

export default function Benefits() {
  const [activeTab, setActiveTab] = useState('declutter');

  const currentBenefit = BENEFITS_DATA.find((b) => b.id === activeTab) || BENEFITS_DATA[0];
  const IconComponent = iconMap[currentBenefit.icon] || LayoutGrid;

  return (
    <section id="benefits-section" className="relative py-24 bg-[#0a0f12] overflow-hidden">
      
      {/* Decorative accent layers */}
      <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-teal-500/5 glow-blur"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-500/5 glow-blur"></div>
      
      {/* Horizontal border separators */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-teal-400 uppercase bg-teal-400/5 border border-teal-500/20 px-3 py-1 rounded-full">
            Strategic Advantages
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight">
            Why Virtualization is Essential
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Local pharmacy workflows are trapped behind phone rings and counter queues. Free your staff and secure repeat medication cycles automatically.
          </p>
        </div>

        {/* Benefits main layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: List selection + detailed cards */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Interactive Selector Tabs */}
            <div className="grid grid-cols-3 md:flex md:flex-row gap-2 md:gap-3">
              {BENEFITS_DATA.map((benefit) => {
                const TabIcon = iconMap[benefit.icon] || LayoutGrid;
                const isActive = activeTab === benefit.id;

                return (
                  <button
                    key={benefit.id}
                    onClick={() => setActiveTab(benefit.id)}
                    className={`flex flex-col sm:flex-row items-center sm:items-start md:items-center text-center sm:text-left gap-2 sm:gap-3 px-2 py-3 sm:px-5 sm:py-4 rounded-xl border transition-all duration-300 flex-1 hover:cursor-pointer ${
                      isActive
                        ? 'bg-[#12191d] border-teal-400/80 shadow-[0_4px_20px_rgba(45,212,191,0.15)] text-white'
                        : 'bg-dark-900/40 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                        isActive ? 'bg-teal-400/10 text-teal-300' : 'bg-gray-800/50 text-gray-400'
                      }`}
                    >
                      <TabIcon className="w-4 sm:w-4.5 h-4 sm:h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[8px] sm:text-[10px] text-gray-500 font-mono block mb-0.5 truncate uppercase tracking-tight">{benefit.badge.split(' ')[0]}</span>
                      <h4 className="text-[9px] sm:text-xs font-bold font-display uppercase tracking-wider truncate">{benefit.title}</h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Benefit Showcase Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Accent Banner Badge */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400">
                    <IconComponent className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-teal-400 tracking-wider font-mono uppercase bg-teal-400/5 px-2.5 py-0.5 rounded border border-teal-500/15">
                      {currentBenefit.badge}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight font-display">
                  {currentBenefit.title}
                </h3>

                <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
                  {currentBenefit.description}
                </p>

                {/* Highly structured Before vs After dashboard widget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  
                  {/* Before card */}
                  <div className="bg-[#120a0d] border border-rose-950/40 p-5 rounded-2xl relative overflow-hidden backdrop-blur-md">
                    <div className="absolute top-0 right-0 py-1 px-3 bg-rose-500/10 border-b border-l border-rose-500/15 rounded-bl-xl flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 text-rose-400" />
                      <span className="text-[9px] font-bold text-rose-300 font-mono uppercase tracking-wider">Before</span>
                    </div>

                    <h5 className="text-xs font-bold text-rose-300 font-display mb-2 uppercase tracking-wide">Legacy Friction</h5>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">
                      {currentBenefit.comparisonBefore}
                    </p>
                  </div>

                  {/* After card */}
                  <div className="bg-[#0a1210] border border-teal-950/40 p-5 rounded-2xl relative overflow-hidden backdrop-blur-md">
                    <div className="absolute top-0 right-0 py-1 px-3 bg-teal-500/10 border-b border-l border-teal-500/15 rounded-bl-xl flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-teal-400" />
                      <span className="text-[9px] font-bold text-teal-300 font-mono uppercase tracking-wider">With App</span>
                    </div>

                    <h5 className="text-xs font-bold text-teal-300 font-display mb-2 uppercase tracking-wide">Optimized Stream</h5>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">
                      {currentBenefit.comparisonAfter}
                    </p>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Right Column: Live synchronized Phone Simulator */}
          <div className="lg:col-span-5 flex items-center justify-center py-6">
            <div className="relative">
              {/* Surrounding ambient tech guidelines */}
              <div className="absolute top-0 -left-[16%] hidden xl:block text-right">
                <span className="text-[9px] font-mono text-gray-500 block">VIEWPORT MODE</span>
                <span className="text-xs font-semibold text-teal-400 font-mono tracking-widest">PATIENT APP</span>
              </div>
              <div className="absolute bottom-4 -right-[22%] hidden xl:block text-left border-l border-gray-800 pl-4">
                <span className="text-[9px] font-mono text-gray-500 block">ENCRYPTION ENGINE</span>
                <span className="text-xs font-semibold text-gray-300 font-mono">AES-256 GCM</span>
              </div>

              {/* Responsive Phone container with transition key based on active benefit screen */}
              <div>
                <PhoneSimulator screenType={currentBenefit.mockScreen} />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
