import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Check, ShieldCheck, Sparkles, Activity } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data';
import PhoneSimulator from './PhoneSimulator';

export default function Workflow() {
  const [activeStep, setActiveStep] = useState(0);

  const prevStep = () => {
    setActiveStep((prev) => (prev > 0 ? prev - 1 : WORKFLOW_STEPS.length - 1));
  };

  const nextStep = () => {
    setActiveStep((prev) => (prev < WORKFLOW_STEPS.length - 1 ? prev + 1 : 0));
  };

  const currentStep = WORKFLOW_STEPS[activeStep];

  return (
    <section id="workflow-section" className="relative py-24 bg-[#070b0d] overflow-hidden">
      
      {/* Visual background atmospheric elements */}
      <div className="absolute top-[30%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-teal-500/5 glow-blur"></div>
      <div className="absolute bottom-[10%] right-[-15%] w-[45vw] h-[45vw] rounded-full bg-emerald-500/5 glow-blur"></div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-teal-400 bg-teal-400/5 border border-teal-500/20 px-3.5 py-1 rounded-full uppercase">
            Operational Loop
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight">
            Seamless Digital Workflow
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Witness how easily patients book requests, and how rapidly pharmacists cross-verify and dispatch prescriptions under 2 minutes.
          </p>
        </div>

        {/* Big step indicators rail (top roadmap timeline) */}
        <div className="max-w-4xl mx-auto mb-16 relative">
          
          {/* Connector bar background */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-dark-800 -translate-y-1/2 z-0 hidden md:block"></div>
          
          {/* Active filler connector */}
          <div
            className="absolute top-1/2 left-0 h-[2.5px] bg-gradient-to-r from-teal-500 to-emerald-400 -translate-y-1/2 z-0 transition-all duration-500 hidden md:block"
            style={{ width: `${(activeStep / (WORKFLOW_STEPS.length - 1)) * 100}%` }}
          ></div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            {WORKFLOW_STEPS.map((step, idx) => {
              const isPassed = idx < activeStep;
              const isActive = idx === activeStep;

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className="flex items-center gap-4 bg-dark-900/90 border border-gray-800 px-5 py-3 rounded-full hover:border-teal-400/30 transition-all group backdrop-blur-md hover:cursor-pointer"
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-400 to-emerald-400 text-black shadow-[0_0_12px_rgba(45,212,191,0.5)]'
                        : isPassed
                        ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30'
                        : 'bg-dark-800 text-gray-400'
                    }`}
                  >
                    {isPassed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] font-mono block text-gray-500 uppercase">Phase {idx + 1}</span>
                    <span className={`text-[11px] font-semibold tracking-wide uppercase ${isActive ? 'text-teal-400' : 'text-gray-300 group-hover:text-gray-200'}`}>
                      {step.phase.split(': ')[1]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* Content body split section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Rich description slider */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Step indicator header badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-[10px] font-bold uppercase rounded">
                  {currentStep.phase}
                </div>

                <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-tight font-display">
                  {currentStep.title}
                </h3>

                <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
                  {currentStep.description}
                </p>

                {/* Patient adoption metrics pills */}
                <div className="bg-[#12191d]/60 border border-teal-500/15 p-4 rounded-xl flex items-start gap-3 backdrop-blur-md">
                  <Activity className="w-5 h-5 text-teal-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest font-bold">End-User Performance</span>
                    <p className="text-xs text-gray-300 mt-1 font-light leading-relaxed">{currentStep.impactNote}</p>
                  </div>
                </div>

                {/* Submetrics table indicators */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  {currentStep.actionDetails.map((detail, index) => (
                    <div key={index} className="bg-dark-900/50 border border-gray-800 p-3.5 rounded-xl">
                      <span className="text-[9px] font-mono text-gray-500 block uppercase mb-1">{detail.label}</span>
                      <span className="text-sm font-bold text-white font-display uppercase tracking-wide">{detail.value}</span>
                    </div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Slider navigation controllers */}
            <div className="flex items-center gap-4 pt-6">
              <button
                onClick={prevStep}
                className="w-11 h-11 rounded-lg bg-dark-900 hover:bg-dark-800 border border-gray-800 text-gray-400 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:border-teal-500/30"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <span className="text-xs font-mono text-gray-500">
                <strong className="text-teal-400">0{activeStep + 1}</strong> / 0{WORKFLOW_STEPS.length}
              </span>

              <button
                onClick={nextStep}
                className="w-11 h-11 rounded-lg bg-dark-900 hover:bg-dark-800 border border-gray-800 text-gray-400 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:border-teal-500/30"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Right Column: Live Phone Simulator */}
          <div className="lg:col-span-5 flex items-center justify-center py-6">
            <div className="relative">
              {/* Context label */}
              <div className="absolute top-0 -left-[16%] hidden xl:block text-right">
                <span className="text-[9px] font-mono text-gray-500 block">MOCK DISPLAY</span>
                <span className="text-xs font-semibold text-teal-400 font-mono tracking-widest uppercase">
                  {currentStep.mockUp.status}
                </span>
              </div>

              {/* Dynamic screen display bound to the active step */}
              <PhoneSimulator screenType={currentStep.mockUp.graphicType} />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
