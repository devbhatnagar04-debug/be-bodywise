import React, { useMemo, useState } from 'react';
import { Droplets, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { MascotBubble } from '../components/MascotPip';

type TextureFilter = 'All' | 'Gel-based' | 'Cream-based' | 'Roll-on' | 'Gummy';

const FILTERS: TextureFilter[] = ['All', 'Gel-based', 'Cream-based', 'Roll-on', 'Gummy'];

export const TexturesView: React.FC = () => {
  const { navigate } = useApp();
  const [filter, setFilter] = useState<TextureFilter>('All');
  const [simulatedSwatchId, setSimulatedSwatchId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (filter === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.textureCategory === filter);
  }, [filter]);

  const swatchVisualStyle = (cat: string) => {
    if (cat === 'Gel-based') {
      return {
        gradient: 'from-[#DCE9FF] via-[#F2F7FF] to-[#E6E0FA]',
        viscosity: 'Refreshing aqueous gel',
        spreadMetric: 'Smooth lather · Rinses clean',
      };
    }
    if (cat === 'Cream-based') {
      return {
        gradient: 'from-[#F1F5F9] via-[#FFFFFF] to-[#E2E8F0]',
        viscosity: 'Nourishing cream emulsion',
        spreadMetric: 'Rich glide · Soft finish',
      };
    }
    if (cat === 'Gummy') {
      return {
        gradient: 'from-[#EDE9FE] via-[#F5F3FF] to-[#DDD6FE]',
        viscosity: 'Daily chewable gummy',
        spreadMetric: 'Oral nutraceutical',
      };
    }
    return {
      gradient: 'from-[#EAF2FF] via-[#FFFFFF] to-[#DBEAFE]',
      viscosity: 'Precision roll-on / stick',
      spreadMetric: 'Mess-free targeted swipe',
    };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1557B0]">Be Bodywise · Texture Library</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] mt-1">
          See how Be Bodywise textures spread &amp; feel
        </h1>
        <p className="text-sm text-[#475569] mt-1 max-w-2xl">
          Filter by product format and tap any swatch card to preview how it glides and settles.
        </p>
      </div>

      <MascotBubble
        mood="curious"
        message="Choosing a format you genuinely enjoy—whether a gel wash, cream tube, roll-on, or daily gummy—makes sticking with your routine much easier."
      />

      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F1F5F9] w-fit">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              filter === item
                ? 'bg-white text-[#1557B0] shadow-xs'
                : 'text-[#475569] hover:text-[#0E2F5C]'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const swatch = swatchVisualStyle(product.textureCategory);
          const isTesting = simulatedSwatchId === product.id;
          return (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() => setSimulatedSwatchId(isTesting ? null : product.id)}
                className={`relative h-40 w-full bg-gradient-to-br ${swatch.gradient} p-5 flex flex-col justify-between text-left transition-all cursor-pointer`}
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[#0E2F5C]">
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-[#1557B0]" />
                    {product.textureCategory}
                  </span>
                  <span className="text-[#1557B0]">
                    {isTesting ? 'Previewed' : 'Tap to preview'}
                  </span>
                </div>

                <div className="flex items-center justify-center">
                  <div
                    className={`rounded-full bg-white/85 border border-[#CBD5E1] transition-all duration-500 ${
                      isTesting ? 'w-36 h-9 opacity-55 scale-110' : 'w-14 h-14 opacity-95'
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#475569]">
                  <span>{swatch.viscosity}</span>
                  <span>{swatch.spreadMetric}</span>
                </div>
              </button>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h2 className="font-editorial text-lg font-bold text-[#0E2F5C]">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    <span className="font-semibold text-[#0F172A]">Application:</span>{' '}
                    {product.spreadability}
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    <span className="font-semibold text-[#0F172A]">Finish:</span>{' '}
                    {product.finishFeel}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#64748B] truncate">{product.sizeLabel}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={product.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E2F5C] hover:text-[#1557B0] whitespace-nowrap"
                    >
                      Buy
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate('journey', { productId: product.id })}
                      className="text-xs font-semibold text-[#1557B0] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Track in Journey →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
