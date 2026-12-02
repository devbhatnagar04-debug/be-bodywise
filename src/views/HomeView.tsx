import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Droplets, ExternalLink, MessageSquareQuote, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { MascotMood, ProductCategory } from '../types';
import { MascotPip } from '../components/MascotPip';
import { ProductImage } from '../components/ProductImage';

type WelcomeChoiceId =
  | 'find-product'
  | 'understand-skin'
  | 'already-purchased'
  | 'track-progress'
  | 'explore-new';

interface WelcomeChoice {
  id: WelcomeChoiceId;
  label: string;
  mood: MascotMood;
  reply: string;
  primaryLabel: string;
  primaryAction: () => void;
  secondaryLabel?: string;
  secondaryAction?: () => void;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Body care',
  'Underarm care',
  'Hair care',
  'Foot care',
];

export const HomeView: React.FC = () => {
  const { navigate, state, setMascotMood, toggleCompareProduct } = useApp();
  const [selectedChoice, setSelectedChoice] = useState<WelcomeChoiceId | null>(null);
  const [catalogCategory, setCatalogCategory] = useState<'All' | ProductCategory>('All');
  const companionRef = useRef<HTMLDivElement | null>(null);

  const choices: WelcomeChoice[] = [
    {
      id: 'track-progress',
      label: 'I want to track my progress.',
      mood: 'happy',
      reply:
        "Let's track your progress! Record your starting condition and log check-ins anytime to see real charts of how your routine feels over time.",
      primaryLabel: 'Open My Journey',
      primaryAction: () => navigate('journey'),
      secondaryLabel: 'See Product Reviews',
      secondaryAction: () => navigate('reviews'),
    },
    {
      id: 'already-purchased',
      label: 'I have already purchased a product.',
      mood: 'celebrating',
      reply:
        'Great! Whether you bought it from Be Bodywise, Amazon, Nykaa, Blinkit, or a store, register it in My Journey to record your starting baseline.',
      primaryLabel: 'Register My Product',
      primaryAction: () => navigate('journey'),
      secondaryLabel: 'Share a Review',
      secondaryAction: () => navigate('reviews'),
    },
    {
      id: 'find-product',
      label: 'I want to find a product.',
      mood: 'curious',
      reply:
        'Answer a few quick questions about your concern, skin type, and texture preferences—I will match you with the right Be Bodywise products.',
      primaryLabel: 'Discover Products',
      primaryAction: () => navigate('discover'),
      secondaryLabel: 'Compare Products',
      secondaryAction: () => navigate('compare'),
    },
    {
      id: 'understand-skin',
      label: 'I want to understand my skin better.',
      mood: 'thinking',
      reply:
        'Explore plain-language guides on Salicylic Acid, Urea, Niacinamide, AHA/BHA, Rosemary & Redensyl, and how each texture feels.',
      primaryLabel: 'Ingredient Explorer',
      primaryAction: () => navigate('ingredients'),
      secondaryLabel: 'Texture Library',
      secondaryAction: () => navigate('textures'),
    },
    {
      id: 'explore-new',
      label: 'I want to explore something new.',
      mood: 'happy',
      reply:
        'Vote on upcoming Be Bodywise formulas in Bodywise Lab, apply to test prototypes, or check your Rewards progress.',
      primaryLabel: 'Visit Bodywise Lab',
      primaryAction: () => navigate('lab'),
      secondaryLabel: 'View Rewards',
      secondaryAction: () => navigate('rewards'),
    },
  ];

  const activeChoice = choices.find((c) => c.id === selectedChoice) ?? null;

  const filteredProducts = useMemo(() => {
    if (catalogCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === catalogCategory);
  }, [catalogCategory]);

  const experienceCards = [
    {
      num: '01.',
      title: 'MY JOURNEY',
      subtitle: 'Track your product experience.',
      detail: 'Register Be Bodywise products, record your starting condition, and watch charts update as you log check-ins.',
      actionLabel: 'Let’s Track Progress',
      onClick: () => navigate('journey'),
      surface: 'bg-[#EAF2FF] border-[#BFDBFE]',
    },
    {
      num: '02.',
      title: 'DISCOVER PRODUCTS',
      subtitle: 'Find products that fit your needs.',
      detail: 'Guided 6-step product matching across Body care, Underarm care, Hair care, and Foot care.',
      actionLabel: 'Start Discovery',
      onClick: () => navigate('discover'),
      surface: 'bg-white border-[#E2E8F0]',
    },
    {
      num: '03.',
      title: 'BODYWISE LAB',
      subtitle: 'Help create the next product.',
      detail: 'Vote on future lotions and refills, apply for product testing, and share feedback.',
      actionLabel: 'Enter the Lab',
      onClick: () => navigate('lab'),
      surface: 'bg-[#F2EFFA] border-[#DDD6FE]',
    },
    {
      num: '04.',
      title: 'REWARDS',
      subtitle: 'Get recognised for participating.',
      detail: 'Earn demo points whenever you log check-ins, vote in polls, or submit structured reviews.',
      actionLabel: 'View Rewards',
      onClick: () => navigate('rewards'),
      surface: 'bg-[#F6F8FB] border-[#E2E8F0]',
    },
  ];

  return (
    <div className="space-y-16 pb-10">
      {/* Section 1: Be Bodywise Hero + Mascot Welcome */}
      <section className="bg-gradient-to-b from-[#EAF2FF]/70 to-white border-b border-[#E2E8F0] pt-10 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Headline + Prominent My Journey CTA */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#1557B0] tracking-wide">
                  Be Bodywise · Beyond the purchase. Your skin. Your journey.
                </p>
                <h1
                  className="font-editorial text-4xl sm:text-5xl font-bold text-[#0E2F5C] leading-[1.12] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Your personal-care journey doesn&apos;t end at checkout.
                </h1>
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                  Discover Be Bodywise products tailored to your needs, track your progress over time, and help shape what we build next.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('journey')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Track Progress in My Journey
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('discover')}
                    className="px-6 py-3.5 rounded-xl border border-[#CBD5E1] bg-white text-[#0E2F5C] text-sm font-semibold hover:bg-[#F6F8FB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Discover Products
                  </button>
                </div>
              </div>

              {/* Active Member Tracker Snapshot */}
              <div className="rounded-2xl bg-white border border-[#DCE6F5] p-5 flex items-center justify-between gap-4 shadow-xs">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Your Active Tracker</p>
                  <p className="text-sm font-bold text-[#0E2F5C] tabular-nums mt-0.5">
                    {state.registeredProducts.length} product{state.registeredProducts.length === 1 ? '' : 's'} tracked · {state.points} demo pts
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('journey')}
                  className="px-4 py-2 rounded-xl bg-[#EAF2FF] text-xs font-semibold text-[#1557B0] hover:bg-[#D6E6FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open My Journey
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Mascot Welcome Card */}
            <div
              ref={companionRef}
              className="lg:col-span-6 rounded-2xl bg-white border border-[#DCE6F5] shadow-sm p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <MascotPip mood={activeChoice?.mood ?? 'welcoming'} size="md" />

                <div className="space-y-2.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1557B0]">
                      Pip · Your Be Bodywise Guide
                    </span>
                    {selectedChoice && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedChoice(null);
                          setMascotMood('welcoming');
                        }}
                        className="text-xs text-[#64748B] hover:text-[#1557B0] underline cursor-pointer"
                      >
                        Reset chat
                      </button>
                    )}
                  </div>

                  {!activeChoice ? (
                    <div className="space-y-2 text-[#0F172A]">
                      <p className="font-semibold text-base leading-relaxed">
                        &ldquo;Hey there! Welcome to Be Bodywise.&rdquo;
                      </p>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        &ldquo;I&apos;m here to help you find products for your routine, log your starting baseline, and track your real progress over time.&rdquo;
                      </p>
                      <p className="text-sm font-semibold text-[#1557B0] pt-1">
                        What brings you here today?
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-[#64748B]">
                        You selected: <span className="font-semibold text-[#0F172A]">&ldquo;{activeChoice.label}&rdquo;</span>
                      </p>
                      <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed">
                        &ldquo;{activeChoice.reply}&rdquo;
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={activeChoice.primaryAction}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {activeChoice.primaryLabel}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        {activeChoice.secondaryLabel && activeChoice.secondaryAction && (
                          <button
                            type="button"
                            onClick={activeChoice.secondaryAction}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0E2F5C] text-sm font-medium hover:bg-[#EAF2FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {activeChoice.secondaryLabel}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap gap-2">
                {choices.map((choice) => {
                  const isSelected = selectedChoice === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => {
                        setSelectedChoice(choice.id);
                        setMascotMood(choice.mood);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors text-left cursor-pointer ${
                        isSelected
                          ? 'bg-[#1557B0] text-white'
                          : 'bg-[#F6F8FB] text-[#0F172A] border border-[#E2E8F0] hover:border-[#1557B0] hover:bg-[#EAF2FF]'
                      }`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Four Experience Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#1557B0]">One Connected Experience</p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E2F5C] mt-1">
              Explore Be Bodywise beyond the bottle
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {experienceCards.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={card.onClick}
              className={`group text-left rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer ${card.surface}`}
            >
              <div className="space-y-2.5">
                <p className="font-mono text-xs text-[#1557B0]">{card.num}</p>
                <h3 className="text-sm font-bold tracking-wide text-[#0E2F5C]">
                  {card.title}
                </h3>
                <p className="font-editorial text-lg font-semibold text-[#1557B0] leading-snug">
                  {card.subtitle}
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">{card.detail}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1557B0] group-hover:translate-x-0.5 transition-transform">
                {card.actionLabel}
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: Official Be Bodywise Product Catalogue */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div>
            <p className="text-xs font-semibold text-[#1557B0]">Be Bodywise Product Catalogue</p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0E2F5C] mt-1">
              Explore formulas &amp; start tracking
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F1F5F9]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatalogCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  catalogCategory === cat
                    ? 'bg-white text-[#1557B0] shadow-xs'
                    : 'text-[#475569] hover:text-[#0E2F5C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div>
                <div className="aspect-[4/3] bg-[#F7F7F7] border-b border-[#E2E8F0] flex items-center justify-center p-3">
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    title={product.shortName}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#1557B0]">
                    {product.category}
                  </p>
                  <h3 className="font-editorial text-base font-bold text-[#0E2F5C] leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#0F172A] tabular-nums">
                    ₹{product.price} · {product.sizeLabel}
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2 pt-0.5">
                    {product.tagline}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 flex flex-col gap-2">
                <a
                  href={product.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-[#0E2F5C] text-white text-xs font-semibold hover:bg-[#1557B0] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  Buy on Be Bodywise
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => navigate('journey', { productId: product.id })}
                  className="w-full py-2 px-3 rounded-xl bg-[#1557B0] text-white text-xs font-semibold hover:bg-[#0E2F5C] transition-colors cursor-pointer"
                >
                  Track in My Journey
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleCompareProduct(product.id);
                    navigate('compare');
                  }}
                  className="w-full py-2 px-3 rounded-xl border border-[#CBD5E1] text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] transition-colors cursor-pointer"
                >
                  Compare Formula
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Helpful Tools Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#F6F8FB] border border-[#DCE6F5] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => navigate('compare')}
            className="flex items-start gap-3 p-4 rounded-xl bg-white hover:border-[#1557B0] border border-[#E2E8F0] text-left transition-colors cursor-pointer"
          >
            <Scale className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#0E2F5C]">Compare Products</p>
              <p className="text-xs text-[#475569] mt-0.5">Side-by-side active percentages</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('reviews')}
            className="flex items-start gap-3 p-4 rounded-xl bg-white hover:border-[#1557B0] border border-[#E2E8F0] text-left transition-colors cursor-pointer"
          >
            <MessageSquareQuote className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#0E2F5C]">Experience Hub</p>
              <p className="text-xs text-[#475569] mt-0.5">Structured member reviews</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('textures')}
            className="flex items-start gap-3 p-4 rounded-xl bg-white hover:border-[#1557B0] border border-[#E2E8F0] text-left transition-colors cursor-pointer"
          >
            <Droplets className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#0E2F5C]">Texture Library</p>
              <p className="text-xs text-[#475569] mt-0.5">See gels, lotions &amp; roll-ons</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('ingredients')}
            className="flex items-start gap-3 p-4 rounded-xl bg-white hover:border-[#1557B0] border border-[#E2E8F0] text-left transition-colors cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#0E2F5C]">Ingredient Explorer</p>
              <p className="text-xs text-[#475569] mt-0.5">Plain-language active guides</p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
