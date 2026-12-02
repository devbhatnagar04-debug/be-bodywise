import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigate, resetDemoData } = useApp();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F6F8FB] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#E2E8F0]">
          <div className="md:col-span-2 space-y-3">
            <p className="font-editorial text-xl font-bold text-[#0E2F5C]">
              Be Bodywise
            </p>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Beyond the purchase. Your skin. Your journey. An interactive companion extending your Be Bodywise routine into personalised discovery, product progress tracking, and community co-creation.
            </p>
            <p className="text-xs text-[#64748B]">
              Interactive Prototype · All check-ins, simulated reminders, rewards, and sample reviews are stored locally in your browser. Not medical advice.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#0E2F5C]">Explore</p>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <button type="button" onClick={() => navigate('discover')} className="hover:text-[#1557B0] cursor-pointer">
                  Discover Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('journey')} className="hover:text-[#1557B0] cursor-pointer">
                  My Journey Tracker
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('compare')} className="hover:text-[#1557B0] cursor-pointer">
                  Compare Products
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('ingredients')} className="hover:text-[#1557B0] cursor-pointer">
                  Ingredient Explorer
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#0E2F5C]">Community &amp; Tools</p>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <button type="button" onClick={() => navigate('reviews')} className="hover:text-[#1557B0] cursor-pointer">
                  Product Experience Hub
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('textures')} className="hover:text-[#1557B0] cursor-pointer">
                  Texture Library
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('profile')} className="hover:text-[#1557B0] cursor-pointer">
                  My Profile &amp; Recap
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('insights')} className="hover:text-[#1557B0] cursor-pointer">
                  Internal Insights Demo
                </button>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1557B0] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo Data
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>Be Bodywise · Interactive Customer Journey Prototype</p>
          <p>Guided by Pip · Local Browser Storage</p>
        </div>
      </div>
    </footer>
  );
};
