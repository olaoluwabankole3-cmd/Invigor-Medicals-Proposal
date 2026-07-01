import { motion } from 'motion/react';
import { Sparkles, ArrowDown, Activity, PhoneOff, Calendar, TrendingUp } from 'lucide-react';
import PhoneSimulator from './PhoneSimulator';

interface HeroProps {
  onScrollToBenefits: () => void;
  onScrollToRevenue: () => void;
}

export default function Hero({ onScrollToBenefits, onScrollToRevenue }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#070b0d]">
      
      {/* Cinematic ambient background glow meshes */}
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-teal-500/10 glow-blur animate-pulse-slow"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/10 glow-blur animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-[30vw] h-[30vw] rounded-full bg-teal-400/5 glow-blur"></div>

      {/* Structured blueprint vector grid for high-tech aesthetic */}
      <div className="absolute inset-0 bg-[radial-gradient(#1a2b2e_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Column: Descriptive Strategic Pitch */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Glowing Tagline Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-teal-950/60 border border-teal-500/30 px-3.5 py-1.5 rounded-full backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-teal-400 animate-spin-slow" />
              <span className="text-xs font-semibold tracking-wider text-teal-300 uppercase font-mono">
                Stakeholder Strategic Proposal
              </span>
            </motion.div>

            {/* Main Punchy Medical-Tech Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight font-display tracking-tight"
            >
              Frictionless <br />
              <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
                Telehealth Onboarding.
              </span>
            </motion.h1>

            {/* Strategic vision subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-xl"
            >
              Reduce drop-off rates in multi-step consultation funnels to maximize conversion. Streamline Longevity (NAD+) and Weight Loss (Semaglutide) programs to maximize lifetime subscriber value.
            </motion.p>

            {/* Hoverable quick metric cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4"
            >
              <div className="bg-dark-900/60 border border-teal-500/10 p-4 rounded-xl backdrop-blur-md hover:border-teal-400/30 transition-all group">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2.5 group-hover:bg-teal-500/20">
                  <PhoneOff className="w-4 h-4" />
                </div>
                <h4 className="text-white font-semibold text-sm font-display">No Phone Triage</h4>
                <p className="text-xs text-gray-400 mt-1">Free pharmacists up from continuous phone checks.</p>
              </div>

              <div className="bg-dark-900/60 border border-teal-500/10 p-4 rounded-xl backdrop-blur-md hover:border-teal-400/30 transition-all group">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2.5 group-hover:bg-teal-500/20">
                  <Calendar className="w-4 h-4" />
                </div>
                <h4 className="text-white font-semibold text-sm font-display">24-Hour Desk</h4>
                <p className="text-xs text-gray-400 mt-1">Accept chronic prescriptions safely at any time.</p>
              </div>

              <div className="bg-dark-900/60 border border-teal-500/10 p-4 rounded-xl backdrop-blur-md hover:border-teal-400/30 transition-all group">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2.5 group-hover:bg-teal-500/20">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h4 className="text-white font-semibold text-sm font-display">+20% Bottom Line</h4>
                <p className="text-xs text-gray-400 mt-1">Optimize treatment adherence and retention loops.</p>
              </div>
            </motion.div>

            {/* Interactive Navigation Calls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                onClick={onScrollToBenefits}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-black font-extrabold rounded-xl shadow-[0_8px_24px_rgba(20,184,166,0.3)] hover:shadow-[0_12px_28px_rgba(20,184,166,0.4)] transition-all cursor-pointer transform hover:-translate-y-0.5 text-center"
              >
                Explore Solution Benefits
              </button>
              <button
                onClick={onScrollToRevenue}
                className="px-6 py-4 bg-dark-900 hover:bg-dark-800 text-gray-200 hover:text-white font-semibold rounded-xl border border-gray-800 hover:border-teal-500/40 transition-all cursor-pointer text-center"
              >
                Open ROI Calculator
              </button>
            </motion.div>

          </div>

          {/* Hero Right Column: Floating 3D phone mockup */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-8">
            
            {/* Visual background circular radar widget */}
            <div className="absolute w-[360px] h-[360px] rounded-full border border-teal-500/5 flex items-center justify-center z-0">
              <div className="absolute w-[280px] h-[280px] rounded-full border border-teal-500/10 border-dashed animate-spin-slow"></div>
              <div className="absolute w-[180px] h-[180px] rounded-full border border-teal-500/10"></div>
            </div>

            {/* Floating text tags with interactive micro-animations */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute top-[12%] -left-[15%] hidden sm:flex items-center gap-2 bg-dark-900/90 border border-teal-500/30 px-3.5 py-2 rounded-xl backdrop-blur-md shadow-2xl z-20"
            >
              <Activity className="w-4 h-4 text-teal-400 animate-pulse" />
              <div>
                <p className="text-[10px] text-gray-400 font-mono">ADHERENCE INCREMENT</p>
                <p className="text-xs font-bold text-white">+20% Recurring LTV</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-[18%] -right-[10%] hidden sm:flex items-center gap-2 bg-dark-900/90 border border-teal-500/30 px-3.5 py-2 rounded-xl backdrop-blur-md shadow-2xl z-20"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-ping"></span>
              <div>
                <p className="text-[10px] text-gray-400 font-mono">DIGITAL COUNTER</p>
                <p className="text-xs font-bold text-white">Always-On Intake</p>
              </div>
            </motion.div>

            {/* The actual floating phone chassis */}
            <div className="animate-float z-10 relative scale-80 sm:scale-100 transform origin-center">
              <PhoneSimulator screenType="home" />
            </div>

            {/* Subtle shadow glow at bottom */}
            <div className="absolute bottom-[-15px] w-[220px] h-[25px] bg-teal-500/10 blur-xl rounded-full z-0"></div>

          </div>

        </div>

        {/* Scroll indicator banner */}
        <div className="flex flex-col items-center justify-center mt-12 animate-bounce cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={onScrollToBenefits}>
          <span className="text-xs text-gray-400 font-mono tracking-widest uppercase mb-1.5">Scroll to Inspect Benefits</span>
          <ArrowDown className="w-4 h-4 text-teal-400" />
        </div>

      </div>
    </section>
  );
}
