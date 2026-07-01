import { motion, AnimatePresence } from 'motion/react';
import { Pill, Check, ShieldCheck, Truck, Bell, Sparkles, MapPin, Calendar, Camera, Fingerprint, RefreshCw, ShoppingCart } from 'lucide-react';

interface PhoneSimulatorProps {
  screenType: 'home' | 'declutter' | 'portal' | 'adherence' | 'rx-upload' | 'verification-screen' | 'delivery-route';
}

export default function PhoneSimulator({ screenType }: PhoneSimulatorProps) {
  // Renders the correct visual simulation screen based on state
  const renderScreenContent = () => {
    switch (screenType) {
      case 'home':
      default:
        return (
          <motion.div
            key="home-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#0d1317] text-gray-100 p-5 font-sans"
          >
            {/* App Top bar */}
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center border border-teal-500/20 text-teal-400">
                  <Pill className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-tight">RxPortal</h4>
                  <p className="text-[9px] text-gray-400">Invigor Medical</p>
                </div>
              </div>
              <div className="relative">
                <Bell className="w-4 h-4 text-gray-400" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.5)]"></span>
              </div>
            </div>

            {/* Quick Greeting */}
            <div className="mb-4">
              <span className="text-[10px] text-teal-400 bg-teal-400/5 px-2 py-0.5 rounded-full border border-teal-500/10">Active Account</span>
              <h3 className="text-sm font-bold text-white mt-1.5 font-display">Hello, Carter</h3>
              <p className="text-[10px] text-gray-400">All chronic prescriptions are synchronized.</p>
            </div>

            {/* Active Prescription Widget */}
            <div className="bg-[#151c21] rounded-xl p-4 border border-teal-500/20 shadow-lg relative overflow-hidden mb-4">
              <div className="absolute top-0 right-0 py-1 px-2.5 bg-teal-500/10 border-b border-l border-teal-500/20 rounded-bl-xl">
                <span className="text-[8px] font-semibold text-teal-400 uppercase tracking-wider">Refill Due</span>
              </div>
              <p className="text-[9px] text-teal-400 font-mono tracking-widest uppercase">Prescription #73229</p>
              <h4 className="text-xs font-bold text-white mt-1">Atorvastatin Calcium</h4>
              <p className="text-[9px] text-gray-400 mb-3">10mg • Daily Medication</p>

              <div className="flex justify-between items-center bg-[#0d1317]/60 rounded-lg p-2 border border-gray-800">
                <div>
                  <p className="text-[8px] text-gray-400">Scheduled sync date</p>
                  <p className="text-[10px] font-medium text-white">August 20, 2026</p>
                </div>
                <div className="w-6 h-6 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                  <Check className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* Loyalty / adherence progress */}
            <div className="bg-[#151c21] rounded-xl p-3 border border-gray-800 mb-4">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] text-gray-300 font-medium">Medication Adherence</span>
                <span className="text-[11px] text-teal-400 font-bold">98% Perfect</span>
              </div>
              <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full" style={{ width: '98%' }}></div>
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-[9px] text-teal-400/80">
                <Sparkles className="w-3 h-3 animate-pulse" />
                <span>Earned 2,400 Wellness Points</span>
              </div>
            </div>

            {/* Quick Action Button */}
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold text-[11px] shadow-[0_4px_12px_rgba(20,184,166,0.3)] hover:opacity-90 active:scale-95 transition-all mt-auto flex items-center justify-center gap-1.5">
              <RefreshCw className="w-3 h-3 animate-spin-slow" />
              Request Express Refill
            </button>
          </motion.div>
        );

      case 'declutter':
        return (
          <motion.div
            key="declutter-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#0a0f12] text-gray-100 p-5 font-sans"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded-md bg-teal-400/10 flex items-center justify-center text-teal-400">
                <Check className="w-3 h-3" />
              </div>
              <span className="text-[10px] font-bold tracking-wider text-teal-400 uppercase">Interactive Queue</span>
            </div>

            <h3 className="text-xs font-bold text-white mb-1.5">Incoming Digital Queue</h3>
            <p className="text-[10px] text-gray-400 mb-3">Replaces relentless phone calls with structured, instant-inbox requests.</p>

            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {/* Queue Item 1 */}
              <div className="bg-[#12191d] border border-teal-500/20 rounded-lg p-2.5 relative">
                <div className="absolute top-2 right-2 text-[8px] bg-teal-400/10 text-teal-300 font-mono px-1.5 py-0.5 rounded border border-teal-400/20">
                  Ready (Auto)
                </div>
                <h4 className="text-[11px] font-bold text-gray-100">Eleanor Vance</h4>
                <p className="text-[9px] text-gray-400">Lisinopril 20mg • Refill #4/6</p>
                <div className="mt-1.5 flex items-center justify-between text-[8px] text-gray-400 border-t border-gray-800/60 pt-1">
                  <span>Received 12:42 AM</span>
                  <span className="text-teal-400 font-medium">Verify Meds</span>
                </div>
              </div>

              {/* Queue Item 2 */}
              <div className="bg-[#12191d] border border-gray-800 rounded-lg p-2.5 opacity-80">
                <div className="absolute top-2 right-2 text-[8px] bg-amber-400/10 text-amber-300 font-mono px-1.5 py-0.5 rounded border border-amber-400/20">
                  Needs Sign
                </div>
                <h4 className="text-[11px] font-bold text-gray-100">Marcus Sterling</h4>
                <p className="text-[9px] text-gray-400">Metformin 500mg • New Rx</p>
                <div className="mt-1.5 flex items-center justify-between text-[8px] text-gray-400 border-t border-gray-800/60 pt-1">
                  <span>Received 12:59 AM</span>
                  <span className="text-amber-400 font-medium font-mono">Review Copay</span>
                </div>
              </div>

              {/* Queue Item 3 */}
              <div className="bg-[#12191d] border border-gray-800 rounded-lg p-2.5 opacity-60">
                <div className="absolute top-2 right-2 text-[8px] bg-slate-500/10 text-slate-300 font-mono px-1.5 py-0.5 rounded">
                  Queued
                </div>
                <h4 className="text-[11px] font-bold text-gray-100">Aria Montgomery</h4>
                <p className="text-[9px] text-gray-400">Sertraline 50mg • Refill #1</p>
                <div className="mt-1.5 flex items-center justify-between text-[8px] text-gray-400 border-t border-gray-800/60 pt-1">
                  <span>Received 01:15 AM</span>
                  <span>PMS Sycned</span>
                </div>
              </div>
            </div>

            <div className="bg-teal-500/5 border border-teal-500/20 rounded-lg p-2.5 mt-3 text-center">
              <p className="text-[9px] text-teal-400 font-medium">No Phone Tags Required</p>
              <p className="text-[8px] text-gray-400 mt-0.5">Automated workflows bypass 80% of counter friction.</p>
            </div>
          </motion.div>
        );

      case 'portal':
        return (
          <motion.div
            key="portal-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#0a0f12] text-gray-100 p-5 font-sans"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded-md bg-teal-400/10 flex items-center justify-center text-teal-400">
                <Calendar className="w-3 h-3" />
              </div>
              <span className="text-[10px] font-bold tracking-wider text-teal-400 uppercase">24/7 Digital Desk</span>
            </div>

            <h3 className="text-xs font-bold text-white mb-1">Night Submissions</h3>
            <p className="text-[10px] text-gray-400 mb-3">Submit chronic prescription requests anytime. Completely digital, zero hold times.</p>

            {/* Midnight Simulator Widget */}
            <div className="bg-gradient-to-b from-[#151c21] to-[#0a0f12] border border-gray-800 rounded-xl p-3 mb-4 flex-1">
              <div className="flex justify-between items-center border-b border-gray-800/60 pb-2 mb-3">
                <span className="text-[9px] text-gray-400">Current Time Selection</span>
                <span className="text-[10px] text-amber-300 font-mono bg-amber-400/10 border border-amber-300/20 px-1.5 py-0.5 rounded">11:30 PM (Closed)</span>
              </div>

              <div className="space-y-2">
                <div className="p-2 border border-teal-500/20 bg-teal-500/5 rounded-lg">
                  <span className="text-[8px] text-teal-400 font-mono block">MEDICATION ID</span>
                  <span className="text-[10px] font-medium text-white">Omeprazole 20mg</span>
                </div>

                <div className="p-2 border border-gray-800 bg-gray-900/40 rounded-lg">
                  <span className="text-[8px] text-gray-400 font-mono block">DELIVERY / PICKUP METH</span>
                  <span className="text-[10px] font-medium text-white flex items-center gap-1.5 mt-0.5">
                    <Truck className="w-3 h-3 text-teal-400" /> Morning Courier Home Delivery
                  </span>
                </div>

                <div className="bg-[#0f1519] border border-gray-800 rounded-lg p-2 flex items-center justify-between text-gray-300 text-[9px]">
                  <span>System Auto-InTAKE:</span>
                  <span className="text-teal-400 font-bold font-mono">ONLINE</span>
                </div>
              </div>

              {/* Simulated success status popup */}
              <div className="border border-green-500/20 bg-green-500/5 rounded-lg p-2 mt-4 text-center">
                <p className="text-[8px] text-green-400 font-bold">✓ Submission Transferred Securely</p>
                <p className="text-[7px] text-gray-400">Your druggist will prepare this at 8:00 AM.</p>
              </div>
            </div>

            <div className="h-6 w-3/4 mx-auto rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-[9px] text-teal-400 font-semibold shadow-inner">
              Always Open Hub
            </div>
          </motion.div>
        );

      case 'adherence':
        return (
          <motion.div
            key="adherence-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#0a0f12] text-gray-100 p-5 font-sans"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping"></span>
              <span className="text-[10px] font-bold tracking-wider text-teal-400 uppercase">Refill Reminder</span>
            </div>

            <h3 className="text-xs font-bold text-white mb-2">Automated Prompt</h3>

            <div className="border border-teal-500/30 bg-[#12191d] rounded-xl p-3.5 shadow-xl relative overflow-hidden mb-3.5">
              <div className="absolute top-0 left-0 w-1 h-full bg-teal-400" />
              <div className="flex justify-between items-start">
                <div className="bg-teal-500/10 p-1 rounded-lg text-teal-400 border border-teal-500/25">
                  <Pill className="w-3.5 h-3.5" />
                </div>
                <span className="text-[8px] text-gray-400 font-mono">Auto Refill Protocol</span>
              </div>

              <h4 className="text-[11px] font-bold text-white mt-2.5">Medication Refill Cycle Active</h4>
              <p className="text-[9px] text-gray-300 mt-1">Your Lipitor supply runs low in 5 days. Tap to authorize next 30-day automatic delivery.</p>

              <div className="mt-3.5 flex gap-2">
                <button className="flex-1 py-1.5 rounded-lg bg-teal-500 text-black font-extrabold text-[9px] hover:opacity-90 active:scale-95 transition-all">
                  Authorize Deliver
                </button>
                <button className="px-2.5 py-1.5 rounded-lg border border-gray-800 text-gray-400 text-[9px] hover:text-white">
                  Snooze
                </button>
              </div>
            </div>

            {/* Adherence Rate Tracker widget */}
            <div className="bg-[#12191d] border border-gray-800 rounded-xl p-3 flex-1 flex flex-col justify-center">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[9px] text-gray-400 uppercase font-mono">Patient Analytics</span>
                <span className="text-[9px] bg-green-500/10 text-green-300 px-1 rounded font-bold font-mono">✓ Sync Perfect</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 flex items-center justify-center bg-teal-500/5 rounded-full border border-teal-400/20">
                  <span className="text-xs font-bold text-teal-400">96%</span>
                  {/* Styled circular border SVG */}
                  <svg className="absolute top-0 left-0 w-12 h-12 transform -rotate-90">
                    <circle cx="24" cy="24" r="22" stroke="#1f2937" strokeWidth="2.5" fill="transparent" />
                    <circle cx="24" cy="24" r="22" stroke="#14b8a6" strokeWidth="2.5" fill="transparent" strokeDasharray={138} strokeDashoffset={138 * (1 - 0.96)} />
                  </svg>
                </div>
                <div>
                  <h5 className="text-[10px] font-bold text-white">Refill Loop Complete</h5>
                  <p className="text-[8px] text-gray-400">Zero skipped doses in the past 120 days. High customer LTV achieved.</p>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'rx-upload':
        return (
          <motion.div
            key="rx-upload-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#04090c] text-teal-100 p-5 font-sans justify-between relative overflow-hidden"
          >
            {/* Top banner */}
            <div className="flex justify-between items-center pb-2 border-b border-teal-500/20">
              <span className="text-[9px] font-mono tracking-wider text-teal-400 uppercase">Camera Portal Active</span>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></div>
                <span className="text-[8px] text-gray-400">RAW RESOLUTION</span>
              </div>
            </div>

            {/* Image scan viewport */}
            <div className="my-auto h-44 rounded-xl border border-dashed border-teal-500/40 bg-teal-950/20 relative flex flex-col items-center justify-center overflow-hidden">
              {/* Target bracket overlays */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-teal-400"></div>
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-teal-400"></div>
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-teal-400"></div>
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-teal-400"></div>

              {/* Scanning visual sweep line */}
              <motion.div
                initial={{ y: -80 }}
                animate={{ y: 80 }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="absolute left-0 w-full h-[1.5px] bg-[#2dd4bf] shadow-[0_0_12px_rgba(45,212,191,0.8)] z-10"
              />

              {/* Prescription outline draft */}
              <div className="w-3/5 h-24 bg-[#121f24] rounded-md border border-teal-500/25 p-2 shadow-inner opacity-75 transform -rotate-2 flex flex-col justify-between">
                <div>
                  <div className="w-1/2 h-1.5 bg-teal-400/40 rounded mb-1"></div>
                  <div className="w-4/5 h-1.5 bg-teal-400/20 rounded mb-1"></div>
                  <div className="w-2/3 h-1.5 bg-teal-400/20 rounded"></div>
                </div>
                <div className="flex justify-between items-end">
                  <div className="w-1/3 h-2 bg-teal-400/30 rounded"></div>
                  <Check className="w-3.5 h-3.5 text-teal-400 animate-bounce" />
                </div>
              </div>

              <div className="absolute bottom-4 flex items-center justify-center gap-1.5 bg-teal-500/10 border border-teal-500/30 px-2.5 py-1 rounded-full backdrop-blur-md">
                <Camera className="w-3 h-3 text-teal-400" />
                <span className="text-[8px] font-medium text-white tracking-widest uppercase">Auto-Aligning Doctor Rx</span>
              </div>
            </div>

            {/* Dynamic instructions button */}
            <div className="bg-[#101b20] border border-teal-500/20 rounded-xl p-2 text-center shadow-lg">
              <p className="text-[9px] text-teal-300 font-medium">Capture Scan</p>
              <p className="text-[8px] text-gray-400">Clicking triggers OCR. Zero manual typing required.</p>
            </div>
          </motion.div>
        );

      case 'verification-screen':
        return (
          <motion.div
            key="verification-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#0d1317] text-gray-100 p-5 font-sans"
          >
            <div className="flex items-center justify-between border-b border-gray-800 pb-2.5 mb-3">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span className="text-[10px] font-bold text-white uppercase tracking-wider font-display">Druggist Workstation</span>
              </div>
              <span className="text-[8px] text-gray-400 font-mono bg-teal-400/10 px-1 py-0.5 rounded border border-teal-500/20">Secure OAuth Portal</span>
            </div>

            <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
              {/* Prescription verification block */}
              <div className="bg-[#141b21] rounded-xl p-3 border border-gray-800">
                <div className="flex justify-between text-[8px] text-gray-400 mb-1.5">
                  <span>PATIENT: Carter Vance</span>
                  <span className="text-teal-400 font-mono">Verified ID</span>
                </div>
                <h4 className="text-[11px] font-bold text-white font-display">Amoxicillin • 500mg (Tabs)</h4>
                <p className="sub-[9px] text-gray-400 mt-0.5">Dispense qty: 30 tablets • Refills: 3 remaining</p>
              </div>

              {/* Copay & Insurance validation */}
              <div className="bg-[#141b21] rounded-xl p-3 border border-gray-800">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] text-gray-300 font-medium">Insurance Coverage</span>
                  <span className="text-[9px] text-green-400 font-semibold font-mono">92% Covered</span>
                </div>
                <div className="flex justify-between text-[10px] text-white py-1 border-t border-dashed border-gray-800/80 mt-1">
                  <span>Patient Co-pay</span>
                  <span className="text-teal-400 font-extrabold">$4.00</span>
                </div>
              </div>

              {/* Verification checks listing */}
              <div className="bg-[#10161a] rounded-xl p-2.5 border border-teal-500/10 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[8px] text-gray-300">
                  <Check className="w-3 h-3 text-teal-400" />
                  <span>No severe therapeutic drug interactions found</span>
                </div>
                <div className="flex items-center gap-1.5 text-[8px] text-gray-300">
                  <Check className="w-3 h-3 text-teal-400" />
                  <span>Doctor credential DEA #SD75322 active</span>
                </div>
                <div className="flex items-center gap-1.5 text-[8px] text-gray-300">
                  <Check className="w-3 h-3 text-teal-400" />
                  <span>Inventory holds amoxicillin in active stock</span>
                </div>
              </div>
            </div>

            {/* Verification trigger */}
            <button className="w-full bg-[#1bc5a9] text-black font-extrabold py-2 rounded-xl text-[10px] uppercase tracking-wider shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-1 mt-3">
              <Fingerprint className="w-3.5 h-3.5" />
              Authorize & Print Rx Tag
            </button>
          </motion.div>
        );

      case 'delivery-route':
        return (
          <motion.div
            key="delivery-route"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col h-full bg-[#0a0f12] text-gray-100 p-0 font-sans justify-between relative overflow-hidden"
          >
            {/* Embedded interactive delivery status */}
            <div className="p-4 bg-[#0d1317] border-b border-gray-800 z-10">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] bg-teal-400/10 text-teal-400 px-2 py-0.5 rounded-full border border-teal-400/20 uppercase font-mono font-bold">Transit Map</span>
                <span className="text-[10px] text-gray-400 font-mono">Courier Active</span>
              </div>
              <h4 className="text-xs font-bold text-white">Out with Rider #422</h4>
              <p className="text-[9px] text-teal-400">Estimated delivery window: <span className="font-bold">12 mins away</span></p>
            </div>

            {/* Mock Vector Route Map Background */}
            <div className="absolute inset-0 bg-[#121c22] z-0 pt-20">
              {/* Custom SVG Drawing a beautiful blueprint-styled local highway map */}
              <svg className="w-full h-full opacity-40" viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Street grid patterns */}
                <path d="M10 0V300M60 0V300M125 0V300M180 0V300M0 50H200M0 120H200M0 210H200M0 260H200" stroke="#2a3740" strokeWidth="1.5" />
                {/* Highway main route */}
                <path d="M20 280C40 220 150 140 170 30" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" className="opacity-30" />
                {/* Active delivery path */}
                <motion.path
                  d="M20 280C40 220 150 140 170 30"
                  stroke="#2dd4bf"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="300"
                  strokeDashoffset="120"
                />
                
                {/* Pharmacy marker */}
                <circle cx="20" cy="280" r="8" fill="#14b8a6" className="animate-pulse" />
                <circle cx="20" cy="280" r="14" stroke="#14b8a6" strokeWidth="1" strokeDasharray="3 3" />
                
                {/* Patient marker */}
                <circle cx="170" cy="30" r="6" fill="#f43f5e" />
                <circle cx="170" cy="30" r="11" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" />

                {/* Gliding courier icon container */}
                <circle cx="115" cy="180" r="5" fill="#ffffff" stroke="#14b8a6" strokeWidth="2" className="shadow-lg" />
              </svg>

              {/* Overlay location flags */}
              <div className="absolute left-[34px] bottom-[30px] bg-teal-950/80 border border-teal-500/40 rounded px-1.5 py-0.5 backdrop-blur-md">
                <span className="text-[7px] text-teal-300 font-bold tracking-wider">Invigor Medical</span>
              </div>

              <div className="absolute right-[22px] top-[45px] bg-rose-950/80 border border-rose-500/40 rounded px-1.5 py-0.5 backdrop-blur-md">
                <span className="text-[7px] text-rose-300 font-bold tracking-wider">HOME ACC.</span>
              </div>
            </div>

            {/* Small floating bottom card */}
            <div className="p-4 bg-[#0d1317]/95 border-t border-gray-800/80 z-10 m-3 rounded-2xl backdrop-blur-md shadow-2xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 border border-teal-500/30">
                <MapPin className="w-4 h-4 animate-bounce" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-bold text-gray-100">Live Delivery Route</span>
                  <span className="text-[8px] text-teal-400 font-mono font-medium">OTP Required</span>
                </div>
                <p className="text-[8px] text-gray-400 leading-normal">Courier Package contains sealed medication. High-grade security lock active.</p>
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="relative w-[280px] h-[550px] mx-auto select-none pointer-events-auto">
      {/* Absolute external glowing visual outline effect */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-[48px] glow-blur opacity-25 animate-pulse-slow"></div>

      {/* Primary Smartphone Metallic Boundary Chassis */}
      <div className="absolute inset-0 bg-[#070b0d] border-[7px] border-zinc-800 rounded-[44px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-10">
        
        {/* Real metallic corner specular highlights */}
        <div className="absolute top-[3%] left-[1.5%] w-1.5 h-16 bg-gradient-to-b from-white/10 to-transparent rounded"></div>
        <div className="absolute bottom-[3%] right-[1.5%] w-1.5 h-16 bg-gradient-to-t from-white/10 to-transparent rounded"></div>

        {/* Floating notch speaker element with visual camera aperture */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-[#070b0d] rounded-b-[18px] z-50 flex items-center justify-center gap-1.5">
          <div className="w-10 h-1 bg-zinc-800 rounded-full border-t border-black/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-blue-900/60"></div>
          </div>
        </div>

        {/* Interactive App Screen Portlet Area */}
        <div className="flex-grow pt-5 overflow-hidden rounded-[37px] relative">
          <AnimatePresence mode="wait">
            {renderScreenContent()}
          </AnimatePresence>
        </div>

        {/* Floating bottom touch slider gesture indicator */}
        <div className="h-6 bg-transparent w-full flex items-center justify-center z-50">
          <div className="w-28 h-1 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors"></div>
        </div>
      </div>
    </div>
  );
}
