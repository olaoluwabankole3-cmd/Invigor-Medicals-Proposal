import { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp, Users, ShoppingBag, ArrowRight, ShieldCheck, PieChart, Sparkles, Download } from 'lucide-react';
import { REVENUE_DEFAULTS, TESTIMONIALS } from '../data';
import { jsPDF } from 'jspdf';

export default function RevenueEngine() {
  // Setup reactive slider states
  const [patients, setPatients] = useState(REVENUE_DEFAULTS.defaultPatients);
  const [basketValue, setBasketValue] = useState(REVENUE_DEFAULTS.defaultValue);

  // Core financial calculations based on industry benchmarks in data.ts
  const baselineMonthly = patients * basketValue;
  const baselineAnnual = baselineMonthly * 12;

  // 1. Refill Compliance Adherence Lift (20% increase)
  const adherenceGainMonthly = baselineMonthly * REVENUE_DEFAULTS.adherenceLift;
  const adherenceGainAnnual = adherenceGainMonthly * 12;

  // 2. New Patient Acquisition (15% expansion due to digital convenience)
  const acquisitionGainMonthly = (patients * REVENUE_DEFAULTS.acquisitionLift) * basketValue;
  const acquisitionGainAnnual = acquisitionGainMonthly * 12;

  // 3. Wellness OTC Upsell (12% attach rate at average $18 cart value)
  // calculated on the total active base (current + newly acquired)
  const totalPostPatients = patients * (1 + REVENUE_DEFAULTS.acquisitionLift);
  const otcGainMonthly = totalPostPatients * REVENUE_DEFAULTS.otcLift * REVENUE_DEFAULTS.otcAverageValue;
  const otcGainAnnual = otcGainMonthly * 12;

  // Totals
  const totalGainMonthly = adherenceGainMonthly + acquisitionGainMonthly + otcGainMonthly;
  const totalGainAnnual = totalGainMonthly * 12;
  const totalFutureAnnual = baselineAnnual + totalGainAnnual;
  const growthPercentage = (totalGainAnnual / baselineAnnual) * 100;

  // Format currency helpers
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleExportPDF = () => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      // Frame / border
      doc.setDrawColor(20, 30, 45);
      doc.setLineWidth(0.6);
      doc.rect(8, 8, 194, 281);

      // Header banner background
      doc.setFillColor(11, 15, 25);
      doc.rect(8, 8, 194, 42, "F");

      // Header title & branding
      doc.setTextColor(0, 242, 254);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(21);
      doc.text("INVIGOR MEDICAL LTD.", 16, 22);

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11);
      doc.setFont("Helvetica", "normal");
      doc.text("Interactive Pharmacy Enterprise Proposal — Executive Forecast", 16, 29);

      doc.setTextColor(150, 150, 150);
      doc.setFontSize(8.5);
      doc.text(`Generated: ${new Date().toLocaleDateString()} | Confidential Briefing`, 16, 36);

      // Dynamic Badge "ROI FORECAST"
      doc.setFillColor(5, 242, 199);
      doc.rect(148, 16, 42, 8, "F");
      doc.setTextColor(11, 15, 25);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(8.5);
      doc.text("FORECAST REPORT", 152, 21.5);

      // Section 1: Active Patient Parameters
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(13);
      doc.setFont("Helvetica", "bold");
      doc.text("1. Operational Parameters & Baseline Run Rate", 16, 62);

      // Divider line
      doc.setDrawColor(220, 225, 230);
      doc.setLineWidth(0.3);
      doc.line(16, 65, 190, 65);

      // Inputs Cards/Metrics
      doc.setFillColor(242, 246, 249);
      doc.rect(16, 70, 83, 26, "F");
      doc.rect(107, 70, 83, 26, "F");

      doc.setTextColor(100, 110, 120);
      doc.setFontSize(7.5);
      doc.setFont("Helvetica", "bold");
      doc.text("ACTIVE PROTOCOL SUBSCRIBERS", 21, 75);
      doc.text("AVG MONTHLY PROTOCOL VALUE", 112, 75);

      doc.setTextColor(11, 15, 25);
      doc.setFontSize(13);
      doc.setFont("Helvetica", "bold");
      doc.text(`${Math.round(patients).toLocaleString()} Subscribers`, 21, 84);
      doc.text(`${formatCurrency(basketValue)} / mo`, 112, 84);

      doc.setTextColor(130, 135, 140);
      doc.setFontSize(7.5);
      doc.setFont("Helvetica", "italic");
      doc.text("Operational baseline volume parameter", 21, 91);
      doc.text("Average patient chronic protocol monthly value", 112, 91);

      // Baseline Run Rate
      doc.setFillColor(246, 248, 250);
      doc.rect(16, 101, 174, 10, "F");
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(9.5);
      doc.setFont("Helvetica", "bold");
      doc.text("BASELINE ANNUAL RUN RATE (CURRENT):", 21, 107.5);
      doc.setTextColor(200, 50, 50); // Red legacy baseline Comparison
      doc.text(`${formatCurrency(baselineAnnual)} / yr`, 145, 107.5);

      // Section 2: Projections
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(13);
      doc.setFont("Helvetica", "bold");
      doc.text("2. Itemized Annual Bottom-Line Expansions", 16, 124);
      doc.line(16, 127, 190, 127);

      // Pillar 1 Card
      doc.setFillColor(242, 246, 249);
      doc.rect(16, 132, 174, 17, "F");
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(9);
      doc.setFont("Helvetica", "bold");
      doc.text("Refill Adherence Sync (+20% Compliance Boost)", 21, 138);
      doc.setTextColor(0, 160, 130);
      doc.text(`+${formatCurrency(adherenceGainAnnual)} / yr`, 145, 138);
      doc.setTextColor(90, 100, 110);
      doc.setFontSize(7.5);
      doc.setFont("Helvetica", "normal");
      doc.text("Automated compliance alerts, medication synchronization, and refill calendar tracking.", 21, 144);

      // Pillar 2 Card
      doc.setFillColor(242, 246, 249);
      doc.rect(16, 153, 174, 17, "F");
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(9);
      doc.setFont("Helvetica", "bold");
      doc.text("Patient Acquisition Grab (+15% Convenience Expansion)", 21, 159);
      doc.setTextColor(0, 160, 130);
      doc.text(`+${formatCurrency(acquisitionGainAnnual)} / yr`, 145, 159);
      doc.setTextColor(90, 100, 110);
      doc.setFontSize(7.5);
      doc.setFont("Helvetica", "normal");
      doc.text("App-driven local digital prescription onboarding and fast companion delivery pathways.", 21, 165);

      // Pillar 3 Card
      doc.setFillColor(242, 246, 249);
      doc.rect(16, 174, 174, 17, "F");
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(9);
      doc.setFont("Helvetica", "bold");
      doc.text("Ecosystem OTC Upsell (12% Wellness Attachment Rate)", 21, 180);
      doc.setTextColor(0, 160, 130);
      doc.text(`+${formatCurrency(otcGainAnnual)} / yr`, 145, 180);
      doc.setTextColor(90, 100, 110);
      doc.setFontSize(7.5);
      doc.setFont("Helvetica", "normal");
      doc.text("Promotes wellness, compounding additions, and OTC attachments dynamically at checkout.", 21, 186);

      // Section 3: Summary Projections
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(13);
      doc.setFont("Helvetica", "bold");
      doc.text("3. Financial ROI Forecast Executive Summary", 16, 203);
      doc.line(16, 206, 190, 206);

      // Grand Summary Box
      doc.setFillColor(11, 15, 25);
      doc.rect(16, 211, 174, 45, "F");

      doc.setTextColor(5, 242, 199);
      doc.setFontSize(7.5);
      doc.setFont("Helvetica", "bold");
      doc.text("PROJECTED ADDITIONAL REVENUE (ANNUAL LIFT)", 22, 220);

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont("Helvetica", "bold");
      doc.text(`+${formatCurrency(totalGainAnnual)} / yr`, 22, 232);

      doc.setTextColor(170, 180, 190);
      doc.setFontSize(8.5);
      doc.setFont("Helvetica", "normal");
      doc.text(`Legacy Run Rate: ${formatCurrency(baselineAnnual)}   |   Expanded Annual Portfolio: ${formatCurrency(totalFutureAnnual)}`, 22, 241);
      doc.text(`Calculated growth factor: +${Math.round(growthPercentage)}% Net Income Increase`, 22, 246);

      // Percentage Badge
      doc.setFillColor(0, 242, 254);
      doc.rect(144, 219, 38, 20, "F");
      doc.setTextColor(11, 15, 25);
      doc.setFontSize(10.5);
      doc.setFont("Helvetica", "bold");
      doc.text(`+${Math.round(growthPercentage)}% GAIN`, 148, 229);
      doc.setFontSize(6.5);
      doc.setFont("Helvetica", "normal");
      doc.text("Compound LTV Lift", 148, 235);

      // Footer / Compliance Note
      doc.setTextColor(120, 125, 130);
      doc.setFontSize(7);
      doc.setFont("Helvetica", "normal");
      doc.text("Confidential Strategic Advisory Document. Calculations are simulated based on industry standard compounding & compliance lift rates.", 16, 267);
      doc.text("Seamless integration over PMS (McKesson, PioneerRx, Liberty systems) with zero operational risk, downtime, or business impact.", 16, 271);
      doc.text("Proposed system deployment roadmap: 45 - 60 Days absolute completion. Designed for Invigor Medical Ltd stakeholders.", 16, 275);

      doc.save("Invigor_Medical_ROI_Forecast.pdf");
    } catch (e) {
      console.error("PDF generation failed:", e);
    }
  };

  return (
    <section id="revenue-section" className="relative py-24 bg-[#0a0f12] overflow-hidden">
      
      {/* Visual glowing layout overlays */}
      <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-teal-500/5 glow-blur"></div>
      <div className="absolute bottom-[20%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-emerald-500/5 glow-blur"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-[#2dd4bf] bg-teal-500/5 border border-teal-500/20 px-3.5 py-1 rounded-full uppercase">
            Financial Impact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight">
            The Pharmacy Revenue Engine
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Adjust the sliders to model your current patient base and witness the statistical financial returns of launching a custom digital app infrastructure.
          </p>
        </div>

        {/* Core ROI Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Panel (8 Cols on Larger): Sliders + Itemized Lift Breakdown */}
          <div className="lg:col-span-7 bg-dark-900/60 border border-gray-800 rounded-3xl p-6 md:p-8 backdrop-blur-md flex flex-col justify-between">
            
            <div className="space-y-8">
              <h3 className="text-xl font-bold font-display text-white border-b border-gray-800 pb-4">
                Interactive ROI Modeler
              </h3>

              {/* Slider 1: Chronic Patient Base */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs md:text-sm">
                  <label className="text-gray-300 font-semibold flex items-center gap-2">
                    <Users className="w-4 h-4 text-teal-400" />
                    Active Protocol Subscribers
                  </label>
                  <span className="font-mono text-teal-400 font-bold text-lg bg-teal-500/10 border border-teal-500/20 px-2.5 py-0.5 rounded">
                    {patients.toLocaleString()} subscribers
                  </span>
                </div>
                <input
                  type="range"
                  min={REVENUE_DEFAULTS.minPatients}
                  max={REVENUE_DEFAULTS.maxPatients}
                  step={500}
                  value={patients}
                  onChange={(e) => setPatients(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>{REVENUE_DEFAULTS.minPatients.toLocaleString()}</span>
                  <span>Average Subscribers (5,000)</span>
                  <span>{REVENUE_DEFAULTS.maxPatients.toLocaleString()}</span>
                </div>
              </div>

              {/* Slider 2: Average Monthly Basket Value */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs md:text-sm">
                  <label className="text-gray-300 font-semibold flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    Avg Protocol Value / Month
                  </label>
                  <span className="font-mono text-teal-400 font-bold text-lg bg-teal-500/10 border border-teal-500/20 px-2.5 py-0.5 rounded">
                    {formatCurrency(basketValue)} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min={REVENUE_DEFAULTS.minValue}
                  max={REVENUE_DEFAULTS.maxValue}
                  step={10}
                  value={basketValue}
                  onChange={(e) => setBasketValue(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>{formatCurrency(REVENUE_DEFAULTS.minValue)}</span>
                  <span>Average Protocol Value ($150)</span>
                  <span>{formatCurrency(REVENUE_DEFAULTS.maxValue)}</span>
                </div>
              </div>

              {/* Itemized Lift Pathways */}
              <div className="pt-4 border-t border-gray-800 space-y-4">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Itemized Annual Bottom-Line Expansions</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Pathway 1 */}
                  <div className="bg-dark-950 border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="w-7 h-7 rounded bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2">
                        <TrendingUp className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono uppercase block">Adherence Sync</span>
                      <h5 className="text-[11px] font-bold text-white mt-0.5">20% Compliance Boost</h5>
                    </div>
                    <span className="text-sm font-bold text-[#2dd4bf] mt-3 font-mono">
                      +{formatCurrency(adherenceGainAnnual)}/yr
                    </span>
                  </div>

                  {/* Pathway 2 */}
                  <div className="bg-dark-950 border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="w-7 h-7 rounded bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono uppercase block">Convenience Grab</span>
                      <h5 className="text-[11px] font-bold text-white mt-0.5">15% Brand Expansion</h5>
                    </div>
                    <span className="text-sm font-bold text-[#2dd4bf] mt-3 font-mono">
                      +{formatCurrency(acquisitionGainAnnual)}/yr
                    </span>
                  </div>

                  {/* Pathway 3 */}
                  <div className="bg-dark-950 border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="w-7 h-7 rounded bg-teal-500/10 flex items-center justify-center text-teal-400 mb-2">
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono uppercase block">Ecosystem Upsell</span>
                      <h5 className="text-[11px] font-bold text-white mt-0.5">12% OTC Attachment</h5>
                    </div>
                    <span className="text-sm font-bold text-[#2dd4bf] mt-3 font-mono">
                      +{formatCurrency(otcGainAnnual)}/yr
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* Quick deployment guarantee banner */}
            <div className="mt-8 pt-4 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-4">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                No PMS system interruptions (Wraps over legacy architectures seamlessly)
              </span>
              <span className="font-mono text-gray-500">Launch Timeline: 45-60 Days</span>
            </div>

          </div>

          {/* Right Panel (5 Cols): Bottom Line Consolidation Summary */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#141d24] to-[#0d1317] border border-teal-500/25 rounded-3xl p-6 md:p-8 shadow-[0_15px_40px_rgba(20,184,166,0.1)] flex flex-col justify-between relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 glow-blur z-0"></div>

            <div className="relative z-10 space-y-6">
              
              <div className="inline-flex items-center gap-1 bg-teal-400/10 text-teal-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded border border-teal-400/20 uppercase">
                <Sparkles className="w-2.5 h-2.5" /> Profit Forecast
              </div>

              <div>
                <span className="text-[10px] text-gray-400 tracking-widest uppercase block font-mono">Legacy Annual Run Rate</span>
                <span className="text-2xl font-bold font-mono text-gray-400 line-through">
                  {formatCurrency(baselineAnnual)}
                </span>
              </div>

              <div>
                <span className="text-xs text-teal-400 tracking-widest uppercase block font-mono font-semibold">Total Revenue Increase</span>
                <span className="text-4xl md:text-5xl font-black font-mono text-white tracking-tight leading-none bg-gradient-to-r from-[#2dd4bf] to-emerald-400 bg-clip-text text-transparent">
                  +{formatCurrency(totalGainAnnual)}
                </span>
                <div className="flex items-center gap-1 mt-1 text-green-400 text-xs font-bold bg-green-500/5 border border-green-500/10 px-2 py-0.5 rounded-full w-fit">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Adds +{growthPercentage.toFixed(0)}% growth per year</span>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6 space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Recurring Monthly Increase</span>
                  <span className="font-mono text-white font-bold">{formatCurrency(totalGainMonthly)} / mo</span>
                </div>
                
                {/* Visual comparative percentage fills */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>Expanded Annual Portfolio</span>
                    <span>{formatCurrency(totalFutureAnnual)}</span>
                  </div>
                  <div className="w-full bg-gray-900 border border-gray-800 h-2.5 rounded-full overflow-hidden flex">
                    <div className="bg-gray-700 h-full" style={{ width: `${(baselineAnnual / totalFutureAnnual) * 100}%` }}></div>
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full animate-pulse" style={{ width: `${(totalGainAnnual / totalFutureAnnual) * 100}%` }}></div>
                  </div>
                  <div className="flex justify-between text-[8px] text-gray-500 font-mono">
                    <span>Primary Base</span>
                    <span className="text-teal-400 font-bold">Additional Expansion (+{growthPercentage.toFixed(0)}%)</span>
                  </div>
                </div>
              </div>

              {/* Premium PDF Report Export CTA */}
              <button
                onClick={handleExportPDF}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-500/10 via-[#05f2c7]/5 to-transparent border border-teal-500/30 hover:border-teal-400/60 text-white hover:text-teal-300 hover:shadow-[0_0_25px_rgba(45,212,191,0.15)] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 font-display font-extrabold text-xs uppercase tracking-wider cursor-pointer group mb-2"
              >
                <Download className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform" />
                <span>Export PDF Estimate</span>
              </button>

            </div>

            {/* Testimonial slider / blockquote section */}
            <div className="mt-8 pt-6 border-t border-gray-800 relative z-10 bg-dark-900/30 p-4 rounded-2xl border border-teal-500/10">
              <p className="text-[11px] text-gray-300 italic leading-relaxed">
                "{TESTIMONIALS[0].quote}"
              </p>
              <div className="mt-2.5 flex justify-between items-center">
                <div>
                  <h6 className="text-[10px] font-bold text-white font-display uppercase tracking-wider">{TESTIMONIALS[0].author}</h6>
                  <p className="text-[8px] text-teal-400">{TESTIMONIALS[0].role}</p>
                </div>
                <span className="text-[9px] font-mono text-gray-500 uppercase">{TESTIMONIALS[0].pharmacy.split(' ')[0]} Healthcare</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
