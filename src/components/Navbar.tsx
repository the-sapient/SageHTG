import React, { useState } from 'react';
import { Sparkles, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { ViewId } from '../types';
import { MMCExactLogoSVG } from './MMCLogo';

interface NavbarProps {
  currentView?: ViewId;
  onSwitchView?: (view: ViewId) => void;
  onOpenJoinModal: () => void;
  onOpenCheckout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal, onOpenCheckout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handlePrimaryCTA = () => {
    if (onOpenCheckout) {
      onOpenCheckout();
    } else {
      handleScrollToSection('pricing');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-obsidian/95 backdrop-blur-lg border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Title */}
          <button 
            onClick={() => handleScrollToSection('hero')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-lg shadow-embergold/10 group-hover:scale-105 transition-transform shrink-0">
              <MMCExactLogoSVG className="w-full h-full" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black tracking-tight text-white font-sans block leading-none group-hover:text-embergold transition-colors">
                Honest to God
              </span>
              <span className="text-[10px] uppercase tracking-widest text-embergold font-bold block mt-0.5 font-mono">
                Client Acquisition
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => handleScrollToSection('problem')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              The Problem
            </button>
            <button
              onClick={() => handleScrollToSection('shift')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              HTG Shift
            </button>
            <button
              onClick={() => handleScrollToSection('proof')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              Results &amp; Proof
            </button>
            <button
              onClick={() => handleScrollToSection('roadmap')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              Roadmap
            </button>
            <button
              onClick={() => handleScrollToSection('bonuses')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              🎁 5 Bonuses
            </button>
            <button
              onClick={() => handleScrollToSection('pricing')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              Guarantee &amp; Price
            </button>
            <button
              onClick={() => handleScrollToSection('faq')}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* Prominent CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handlePrimaryCTA}
              className="relative group px-5 py-2.5 rounded-xl font-black text-xs bg-embergold hover:bg-embergold/90 text-obsidian shadow-lg shadow-embergold/15 active:scale-[0.99] transition-all duration-150 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 fill-obsidian animate-pulse" />
              Get HTG Strategy • ₦35,000
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-slate-300 hover:text-white hover:bg-slate-900 rounded-xl transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => handleScrollToSection('problem')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            The Problem
          </button>
          <button
            onClick={() => handleScrollToSection('shift')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            The HTG Shift
          </button>
          <button
            onClick={() => handleScrollToSection('proof')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Proof &amp; Testimonials
          </button>
          <button
            onClick={() => handleScrollToSection('roadmap')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            3-Month Weekly Roadmap
          </button>
          <button
            onClick={() => handleScrollToSection('bonuses')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            🎁 5 Exclusive Bonuses
          </button>
          <button
            onClick={() => handleScrollToSection('pricing')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Pricing &amp; Payment Options
          </button>
          <button
            onClick={() => handleScrollToSection('faq')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Acquisition FAQ
          </button>

          <div className="pt-3 border-t border-slate-800">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handlePrimaryCTA();
              }}
              className="w-full py-3.5 px-4 font-black text-center bg-embergold text-obsidian rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm"
            >
              <Sparkles className="w-4 h-4 fill-obsidian" />
              Get HTG Strategy • ₦35,000 NGN
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
