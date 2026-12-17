import React, { useState } from 'react';
import { ShieldCheck, Target, BarChart3, Users2, ArrowRight, Lock, Scale, Database, Mail, User } from 'lucide-react';
import { Logo } from '../components/Logo';
import { LegalModal, LegalTab } from '../components/LegalModal';

interface AboutPageProps {
  onContactClick: () => void;
}

const CDN_FOUNDER_PHOTO = 'https://assets.cdn.filesafe.space/MCXdJPoZIhoqrTUf6twq/media/6ab5400e3dbd5f2bbbac7283.jpg';
const LOCAL_FOUNDER_PHOTO = '/founder-photo.jpg';

export const AboutPage: React.FC<AboutPageProps> = ({ onContactClick }) => {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>('tcpa');
  const [photoSrc, setPhotoSrc] = useState<string>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('founder_photo') : null;
    return saved && (saved.startsWith('data:') || saved.startsWith('http')) ? saved : LOCAL_FOUNDER_PHOTO;
  });

  const openLegal = (tab: LegalTab) => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  return (
    <div className="bg-[#F8FAFD] text-slate-800">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-18 sm:py-24 border-b border-blue-100 bg-gradient-to-b from-[#EBF3FC] via-[#F4F8FD] to-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0052FF] text-xs font-semibold mb-6">
            <Scale className="w-3.5 h-3.5" />
            <span>About Blue Jay Leads</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0A1938] max-w-4xl mx-auto leading-tight">
            You Only Pay for Cases That Fit What You Want.
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            No monthly agency fees, no wasted ad money, and no leads that got sold to five other firms. You only pay for real people who match what you take on.
          </p>
        </div>
      </section>

      {/* Mission & Background Story */}
      <section className="py-20 border-b border-blue-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-[#0052FF] tracking-wider uppercase">Why We're Different</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1938] tracking-tight mt-2 mb-6">
                Why Paying a Marketing Agency Every Month Doesn't Work
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                <p>
                  Most firms pay an agency $5,000–$25,000+ a month and still lose money when the ads don't work. A lot of the calls they get aren't even real cases.
                </p>
                <p>
                  We do it the other way around. We pay for all the ads and talk to every person before they reach you. You only pay for people who don't have a lawyer yet and who fit what you're looking for.
                </p>
                <p>
                  We only get paid when we send you cases you can sign, so we want to work with you for the long haul.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <div className="text-2xl font-black text-[#0052FF]">$0</div>
                  <div className="text-xs text-slate-600 font-semibold mt-0.5">Monthly Agency Fees</div>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <div className="text-2xl font-black text-[#0052FF]">1:1</div>
                  <div className="text-xs text-slate-600 font-semibold mt-0.5">Leads Only You Get</div>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <div className="text-2xl font-black text-[#0052FF]">100%</div>
                  <div className="text-xs text-slate-600 font-semibold mt-0.5">Follows All Ad & Call Rules</div>
                </div>
              </div>
            </div>

            {/* Founder Card */}
            <div id="about-founder-card" className="bg-gradient-to-br from-[#EBF3FC] to-blue-50/80 p-6 sm:p-8 rounded-2xl border border-blue-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-4">
                <div className="relative shrink-0">
                  <img
                    id="about-founder-headshot"
                    src={photoSrc}
                    alt="Naveen, Founder of Blue Jay Leads"
                    onError={() => {
                      if (photoSrc !== CDN_FOUNDER_PHOTO) {
                        setPhotoSrc(CDN_FOUNDER_PHOTO);
                      }
                    }}
                    className="w-24 h-32 sm:w-28 sm:h-36 object-cover object-top rounded-xl shadow-xs border border-slate-200 bg-slate-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono font-semibold text-[#0052FF] uppercase tracking-wider">About Us</span>
                  <h3 id="about-founder-name" className="text-base font-bold text-[#0A1938] mt-0.5">Naveen</h3>
                  <p id="about-founder-title" className="text-xs font-medium text-slate-500">Founder of Blue Jay Leads</p>
                  <a
                    href="mailto:Naveen@bluejayleads.io"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#0052FF] hover:underline mt-0.5"
                  >
                    <Mail className="w-3 h-3 text-[#0052FF]" />
                    <span>Naveen@bluejayleads.io</span>
                  </a>
                  <p className="text-xs text-slate-700 mt-2 font-medium">
                    "Lots of lead companies promise hundreds of cheap leads. What actually matters is how much you end up paying for each signed case."
                  </p>
                </div>
              </div>
              <div className="space-y-2.5 text-slate-600 text-xs sm:text-[13px] leading-relaxed font-normal">
                <p>
                  "At Blue Jay Leads, we judge ourselves by one number: what it costs you to sign a case. Not clicks, and not how many leads we send."
                </p>
                <p>
                  "We work with your intake team to see which leads actually turn into signed cases. When an ad brings in signed clients, we put more money behind it. When it doesn't, we shut it off right away. Because our ads follow your real results, you keep getting good leads, and more of them over time."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Commitments */}
      <section className="py-20 border-b border-blue-100 bg-[#F8FAFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#0052FF] tracking-wider uppercase">Our Promises</span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A1938] tracking-tight mt-2">
              4 Promises We Make on Every Lead
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0052FF] mb-4">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0A1938] text-base mb-2">Always Fresh</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every lead is a real person who just reached out. We never buy lists or resell old leads.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0052FF] mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0A1938] text-base mb-2">Yours Only</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Each lead goes to one firm, and only one. You won't be racing four other firms to call the same person back.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0052FF] mb-4">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0A1938] text-base mb-2">Clear Rules Up Front</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Before we start, we agree in writing on what counts as a good lead. If one doesn't fit, you get a credit with no back-and-forth.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0052FF] mb-4">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0A1938] text-base mb-2">Sent Straight to Your System</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Leads land right away in the software you already use, like Lead Docket, Filevine, Clio Grow or Litify, so your team can call back fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1938] mb-3">
            Want more cases like these?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-6 max-w-xl mx-auto">
            Tell us what kinds of cases you take, which states you're in, and how many cases you want each month. Or email us at <a href="mailto:Naveen@bluejayleads.io" className="text-[#0052FF] font-semibold hover:underline">Naveen@bluejayleads.io</a>.
          </p>
          <button
            onClick={onContactClick}
            className="bg-[#0052FF] hover:bg-[#0043D6] text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-md shadow-blue-500/25 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Legal Modal */}
      <LegalModal
        isOpen={legalModalOpen}
        activeTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
        onTabChange={setLegalModalTab}
      />
    </div>
  );
};
