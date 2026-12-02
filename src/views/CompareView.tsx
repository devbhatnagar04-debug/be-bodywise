import React, { useMemo } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { MascotBubble } from '../components/MascotPip';
import { ProductImage } from '../components/ProductImage';

export const CompareView: React.FC = () => {
  const { state, toggleCompareProduct, navigate } = useApp();

  const selectedProducts = useMemo(
    () =>
      state.compareProductIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [state.compareProductIds]
  );

  const pipComparisonSummary = useMemo(() => {
    if (selectedProducts.length < 2) {
      return 'Pick at least two Be Bodywise products above and I will summarise how their active percentages, textures, and routine roles differ.';
    }
    const [a, b] = selectedProducts;
    if (
      (a.id === 'rollon-4-aha-bha' && b.id === 'rollon-6-aha-bha') ||
      (b.id === 'rollon-4-aha-bha' && a.id === 'rollon-6-aha-bha')
    ) {
      return '4% AHA BHA Underarm Roll-On (2% Lactic, 1% Mandelic, 1% Salicylic) is gentler for sensitive underarms, while 6% AHA BHA Underarm Roll-On (4% Lactic, 1% Mandelic, 1% Salicylic) steps up exfoliation in a 75 ml Aqua bottle.';
    }
    if (
      (a.id === 'salicylic-body-wash' && b.id === 'niacinamide-body-wash') ||
      (b.id === 'salicylic-body-wash' && a.id === 'niacinamide-body-wash')
    ) {
      return '1% Salicylic Acid Body Wash targets body acne and bumpy skin, whereas 5% Niacinamide Body Wash focuses on brightening, nourishing, and strengthening the skin barrier.';
    }
    return `${a.shortName} (${a.category}, ₹${a.price}) focuses on ${a.concerns.slice(0, 2).join(' & ')}, while ${b.shortName} (${b.category}, ₹${b.price}) targets ${b.concerns.slice(0, 2).join(' & ')}.`;
  }, [selectedProducts]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1557B0]">Be Bodywise · Side-by-Side Comparison</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] mt-1">
            Which one fits your preferences?
          </h1>
          <p className="text-sm text-[#475569] mt-1 max-w-2xl">
            Select up to 3 Be Bodywise products below to compare active concentrations, formats, sizes, prices, usage, and precautions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('discover')}
          className="px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Back to Discover Products
        </button>
      </div>

      {/* Product Selector Bar */}
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3">
        <p className="text-xs font-semibold text-[#0E2F5C]">
          Choose products to compare (up to 3 · currently {selectedProducts.length} selected)
        </p>
        <div className="flex flex-wrap gap-2">
          {PRODUCTS.map((product) => {
            const active = state.compareProductIds.includes(product.id);
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => toggleCompareProduct(product.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1557B0] border-[#1557B0] text-white'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                }`}
              >
                {active && <Check className="w-3.5 h-3.5" />}
                {product.shortName}
              </button>
            );
          })}
        </div>
      </div>

      <MascotBubble
        mood="curious"
        name="Pip explains the differences"
        message={pipComparisonSummary}
      />

      <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-x-auto">
        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8F0]">
              <th className="w-48 p-5 align-top text-xs font-semibold text-[#64748B]">
                Attribute
              </th>
              {selectedProducts.map((product) => (
                <th key={product.id} className="p-5 align-top border-l border-[#E2E8F0]">
                  <div className="space-y-3">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F7F7F7] border border-[#E2E8F0] p-2 flex items-center justify-center">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        title={product.shortName}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#1557B0]">
                        {product.category}
                      </p>
                      <p className="font-editorial text-lg font-bold text-[#0E2F5C] mt-0.5">
                        {product.name}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={product.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0E2F5C] text-white text-xs font-semibold hover:bg-[#1557B0]"
                      >
                        Buy on Be Bodywise
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => navigate('journey', { productId: product.id })}
                        className="px-3 py-1.5 rounded-lg bg-[#1557B0] text-white text-xs font-semibold hover:bg-[#0E2F5C] cursor-pointer"
                      >
                        Track in My Journey
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('reviews', { productId: product.id })}
                        className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] cursor-pointer"
                      >
                        Reviews
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8F0] text-sm">
            <tr>
              <td className="p-5 font-semibold text-[#0E2F5C] align-top">Price &amp; Size</td>
              {selectedProducts.map((p) => (
                <td key={p.id} className="p-5 border-l border-[#E2E8F0] align-top font-semibold text-[#1557B0] tabular-nums">
                  ₹{p.price} · {p.sizeLabel}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-5 font-semibold text-[#0E2F5C] align-top">Concerns</td>
              {selectedProducts.map((p) => (
                <td key={p.id} className="p-5 border-l border-[#E2E8F0] align-top text-[#475569]">
                  {p.concerns.join(' · ')}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-5 font-semibold text-[#0E2F5C] align-top">
                Key Actives
              </td>
              {selectedProducts.map((p) => (
                <td key={p.id} className="p-5 border-l border-[#E2E8F0] align-top space-y-2">
                  {p.ingredients.map((ing) => (
                    <div key={ing.name} className="text-xs leading-relaxed">
                      <p className="font-semibold text-[#0F172A]">{ing.name}</p>
                      <p className="font-mono text-[#1557B0]">{ing.concentrationLabel}</p>
                      <p className="text-[#475569]">{ing.purpose}</p>
                    </div>
                  ))}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-5 font-semibold text-[#0E2F5C] align-top">Texture &amp; Format</td>
              {selectedProducts.map((p) => (
                <td key={p.id} className="p-5 border-l border-[#E2E8F0] align-top text-xs text-[#475569] space-y-1 leading-relaxed">
                  <p className="font-semibold text-[#0F172A] text-sm">{p.textureCategory}</p>
                  <p>{p.textureSummary}</p>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-5 font-semibold text-[#0E2F5C] align-top">Usage</td>
              {selectedProducts.map((p) => (
                <td key={p.id} className="p-5 border-l border-[#E2E8F0] align-top text-xs text-[#475569] leading-relaxed">
                  {p.usageInstructions}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-5 font-semibold text-[#0E2F5C] align-top">Precautions</td>
              {selectedProducts.map((p) => (
                <td key={p.id} className="p-5 border-l border-[#E2E8F0] align-top text-xs text-[#475569] leading-relaxed">
                  {p.precautions}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
