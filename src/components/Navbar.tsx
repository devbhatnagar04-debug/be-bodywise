import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppView } from '../types';

export const Navbar: React.FC = () => {
  const { activeView, navigate } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { label: string; view: AppView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Discover Products', view: 'discover' },
    { label: 'My Journey', view: 'journey' },
    { label: 'Bodywise Lab', view: 'lab' },
    { label: 'Rewards', view: 'rewards' },
  ];

  const handleNav = (view: AppView) => {
    navigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-editorial text-xl font-bold tracking-tight text-[#0E2F5C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557B0]"
        >
          Be Bodywise
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((link) => {
            const isActive =
              activeView === link.view ||
              (link.view === 'discover' &&
                (activeView === 'compare' ||
                  activeView === 'textures' ||
                  activeView === 'ingredients')) ||
              (link.view === 'journey' && activeView === 'reviews');
            const isJourney = link.view === 'journey';
            return (
              <button
                key={link.view}
                type="button"
                onClick={() => handleNav(link.view)}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557B0] ${
                  isActive
                    ? 'font-semibold text-[#1557B0]'
                    : isJourney
                    ? 'font-semibold text-[#0E2F5C] hover:text-[#1557B0]'
                    : 'font-medium text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1557B0] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('profile')}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557B0] ${
              activeView === 'profile' || activeView === 'insights'
                ? 'bg-[#0E2F5C] text-white'
                : 'bg-[#1557B0] text-white hover:bg-[#0E2F5C]'
            }`}
          >
            My Profile
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0F172A] hover:bg-[#F6F8FB] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E2E8F0] px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.view}
              type="button"
              onClick={() => handleNav(link.view)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                activeView === link.view
                  ? 'bg-[#EAF2FF] text-[#1557B0]'
                  : 'text-[#0F172A] hover:bg-[#F6F8FB]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('profile')}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
              activeView === 'profile'
                ? 'bg-[#0E2F5C] text-white'
                : 'bg-[#F6F8FB] text-[#1557B0]'
            }`}
          >
            My Profile
          </button>
        </div>
      )}
    </header>
  );
};
