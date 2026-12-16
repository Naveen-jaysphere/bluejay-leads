import React from 'react';
import { ArrowRight, ShieldCheck, Clock, Zap, Check, Scale } from 'lucide-react';

interface HeroProps {
  onGetLeadsClick: () => void;
  onViewVerticals?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetLeadsClick, onViewVerticals }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EBF3FC] via-[#F4F8FD] to-white text-slate-800 pt-16 pb-24 border-b border-blue-100">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header Container */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Executive Sub-badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#0052FF] text-xs font-semibold shadow-xs">
            <Scale className="w-3.5 h-3.5" />
            <span>Legal Intake Infrastructure • Exclusively for US Law Firms</span>
          </div>

          {/* Exact Primary Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#0A1938] leading-[1.08]">
            Connecting Law Firms with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] via-[#0043D6] to-sky-600">
              Qualified Opportunities.
            </span>
          </h1>



          <div className="text-xs sm:text-sm text-slate-500 font-medium flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
              <Check className="w-4 h-4 text-[#0052FF]" /> Zero Agency Retainers
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
              <Check className="w-4 h-4 text-[#0052FF]" /> 100% Exclusive 1:1 Routing
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
              <Check className="w-4 h-4 text-[#0052FF]" /> FCC & TCPA Compliant
            </span>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              onClick={onGetLeadsClick}
              className="w-full sm:w-auto bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {onViewVerticals && (
              <button
                onClick={onViewVerticals}
                className="w-full sm:w-auto bg-white hover:bg-blue-50/70 border border-blue-200 text-[#0A1938] font-bold text-base px-7 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Browse Practice Areas (50+)</span>
              </button>
            )}
          </div>
        </div>

        {/* Legal CRM Integration Compatibility Ribbon */}
        <div className="mt-14 pt-8 border-t border-blue-200/50 text-center">
          <p className="text-xs font-medium text-slate-500 mb-3">
            Integrates with your CRM via API & Webhooks
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-slate-600">
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Lead Docket</span>
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Filevine</span>
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Clio</span>
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Litify</span>
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Lawmatics</span>
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Salesforce</span>
            <span className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs">Email & Webhook</span>
          </div>
        </div>

        {/* The 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {/* Card 1 */}
          <div className="bg-white border border-blue-100 rounded-2xl p-7 shadow-[0_8px_25px_-5px_rgba(2,82,255,0.05)] hover:border-blue-300 hover:shadow-xl transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#0052FF] font-bold tracking-wider">01</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052FF]">
                <Zap className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#0A1938] mb-2 group-hover:text-[#0052FF] transition-colors">
              Retainable Cases On Demand
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Receive pre-screened claimant inquiries with verified injury timelines, clear liability indication, and confirmed unrepresented status directly into your intake queue.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-blue-100 rounded-2xl p-7 shadow-[0_8px_25px_-5px_rgba(2,82,255,0.05)] hover:border-blue-300 hover:shadow-xl transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#0052FF] font-bold tracking-wider">02</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052FF]">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#0A1938] mb-2 group-hover:text-[#0052FF] transition-colors">
              We Fund 100% of Media Spend
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We absorb all high-CPC legal ad expenses across Google Search, Meta, and YouTube. Your firm only pays for claimants who meet your explicit criteria checklist.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-blue-100 rounded-2xl p-7 shadow-[0_8px_25px_-5px_rgba(2,82,255,0.05)] hover:border-blue-300 hover:shadow-xl transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#0052FF] font-bold tracking-wider">03</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0052FF]">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#0A1938] mb-2 group-hover:text-[#0052FF] transition-colors">
              Intake Delivery Under 24 Hours
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Define your practice areas, state bar jurisdictions, and daily caseload capacity. Start receiving screened claimants and signing retainers within 24 to 48 hours.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
