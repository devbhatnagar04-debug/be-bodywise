import React from 'react';
import { BookOpen, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INGREDIENTS_EXPLORER, PRODUCTS } from '../data/products';
import { MascotBubble } from '../components/MascotPip';

export const IngredientsView: React.FC = () => {
  const { navigate, setComparePair } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1557B0]">
          Be Bodywise · Ingredient Explorer
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-1">
          Plain-language cosmetic ingredient guides
        </h1>
        <p className="text-sm text-[#475569] mt-1 max-w-2xl">
          Understand what each active is intended to do on skin, how it pairs with formats, and what precautions to keep in mind.
        </p>
      </div>

      <MascotBubble
        mood="thinking"
        message="Active ingredients are tools—not magic wands. Knowing how to pair and pace them makes your Be Bodywise routine calmer and safer."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INGREDIENTS_EXPLORER.map((item) => {
          const matchingProducts = PRODUCTS.filter((p) =>
            item.foundInProductIds.includes(p.id)
          );
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#1557B0]">{item.category}</p>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0F172A] mt-0.5">
                      {item.name}
                    </h2>
                    <p className="text-xs text-[#64748B]">{item.aka}</p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4 text-[#1557B0]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0F172A]">Intended Cosmetic Purpose</p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.cosmeticPurpose}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0F172A]">Often chosen for</p>
                  <p className="text-xs text-[#475569]">{item.bestFor.join(' · ')}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0F172A]">Format Pairing</p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.texturePairing}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F6F8FB] border border-[#E2E8F0] p-3.5 flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#475569] leading-relaxed">
                    <span className="font-semibold text-[#0F172A]">Precaution:</span>{' '}
                    {item.precautions}
                  </p>
                </div>
              </div>

              {matchingProducts.length > 0 && (
                <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#475569]">
                    Featured in:{' '}
                    <span className="font-semibold text-[#0F172A]">
                      {matchingProducts.map((p) => p.shortName).join(', ')}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setComparePair(matchingProducts.map((p) => p.id));
                      navigate('compare');
                    }}
                    className="text-xs font-semibold text-[#1557B0] hover:underline cursor-pointer"
                  >
                    Compare Products →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
