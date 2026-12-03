import React from 'react';
import { Sparkles, ShieldCheck, ArrowUpRight, MessageSquare, Mail } from 'lucide-react';
import { MMCExactLogoSVG } from './MMCLogo';

interface FooterProps {
  onOpenJoinModal: () => void;
  onOpenCheckout?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenJoinModal, onOpenCheckout }) => {
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-obsidian border-t border-slate-900 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-embergold/10 shrink-0">
                <MMCExactLogoSVG className="w-full h-full" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white block leading-none">
                  Honest to God
                </span>
                <span className="text-[10px] uppercase tracking-widest text-embergold font-bold block mt-0.5 font-mono">
                  Client Acquisition
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              The definitive client acquisition system built for skilled copywriters, designers, developers, and consultants. Consistently attract and close high-paying clients without cold DMs or desperate pitching.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Backed by 100% Payback Guarantee (If you practice weekly &amp; see no results)</span>
            </div>
          </div>

          {/* Quick Section Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Navigation &amp; Roadmap
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleScrollToSection('problem')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  The Cold Pitching Scam
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('shift')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  The "Involve Me" Strategy
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('proof')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  Peter Achusim &amp; Machala Proof
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('roadmap')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  3-Month Friday Classes Roadmap
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('bonuses')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  🎁 5 Exclusive Vault Bonuses
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('pricing')} className="hover:text-embergold transition-colors cursor-pointer text-left text-embergold font-bold">
                  Price Stack (₦35,000 NGN)
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToSection('payment')} className="hover:text-embergold transition-colors cursor-pointer text-left">
                  Payment Method (OPay)
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Channels / Evidence Dispatch */}
          <div className="md:col-span-4 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-1.5 text-embergold text-xs font-semibold uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Verified Payment &amp; WhatsApp Contact
              </div>
              <h5 className="text-white font-bold text-sm mb-1">
                OPay Bank Transfer • ₦35,000 NGN
              </h5>
              <p className="text-xs text-slate-400">
                Make a direct transfer of <span className="text-white font-semibold">₦35,000</span> to OPay (<span className="text-embergold font-mono font-bold">9042447293</span> — Chidiebube Nicholas Divine) and send your payment evidence on WhatsApp.
              </p>
            </div>
            
            <a 
              href="https://wa.link/372zfv" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              Send Proof via WhatsApp
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} Honest to God Client Acquisition (HTG). All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Access</span>
            <span className="hover:text-slate-400 cursor-pointer">Payback Guarantee</span>
            <a href="https://wa.link/372zfv" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1 font-semibold">
              <MessageSquare className="w-3 h-3" />
              WhatsApp Contact
            </a>
            <a href="mailto:mmcsupport123@gmail.com" className="hover:text-slate-400 cursor-pointer flex items-center gap-1">
              <Mail className="w-3 h-3" />
              mmcsupport123@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
