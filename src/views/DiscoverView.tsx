import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookmarkCheck, Check, ExternalLink, RotateCcw, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import {
  BudgetPreference,
  ConcernOption,
  Product,
  RoutineSimplicity,
  SkinTypeOption,
  TexturePreference,
} from '../types';
import { MascotBubble } from '../components/MascotPip';
import { ProductImage } from '../components/ProductImage';

const CONCERN_OPTIONS: ConcernOption[] = [
  'Acne and breakouts',
  'Strawberry skin / body bumps',
  'Dryness & flaky skin',
  'Uneven skin tone & pigmentation',
  'Underarm concerns',
  'Body odour',
  'Hair fall',
  'Hair thinning & strength',
  'Postpartum hair fall',
  'Dry & cracked heels',
  'General skin and hair maintenance',
  'Something else',
];

const SKIN_TYPE_OPTIONS: SkinTypeOption[] = [
  'Oily',
  'Dry',
  'Combination',
  'Normal',
  'Sensitive',
  'Not sure',
];

const TEXTURE_OPTIONS: TexturePreference[] = [
  'Lightweight and fast-absorbing',
  'Gel-based',
  'Cream-based',
  'Stick / Roll-on convenience',
  'Chewable gummies',
  'No strong preference',
];

const ROUTINE_OPTIONS: RoutineSimplicity[] = [
  'One or two products',
  'A simple morning and evening routine',
  'A complete personal-care routine',
  'I am still exploring',
];

const BUDGET_OPTIONS: BudgetPreference[] = [
  'Under ₹400',
  '₹400 – ₹650',
  '₹650 – ₹1,000',
  'Flexible / Explore all',
];

const PAST_EXPERIENCE_OPTIONS = [
  'Yes, and they worked.',
  'Yes, but I did not notice much difference.',
  'Yes, but they caused discomfort or irritation.',
  'No, this is my first time.',
];

function budgetMatches(price: number, pref: BudgetPreference): boolean {
  if (pref === 'Under ₹400') return price <= 400;
  if (pref === '₹400 – ₹650') return price >= 349 && price <= 650;
  if (pref === '₹650 – ₹1,000') return price >= 600 && price <= 1000;
  return true;
}

export const DiscoverView: React.FC = () => {
  const { state, saveProfile, navigate, setComparePair, setMascotMood } = useApp();

  const existing = state.profile;
  const [step, setStep] = useState<number>(existing ? 7 : 1);
  const [concerns, setConcerns] = useState<ConcernOption[]>(existing?.concerns ?? []);
  const [somethingElseText, setSomethingElseText] = useState('');
  const [skinType, setSkinType] = useState<SkinTypeOption>(existing?.skinType ?? 'Not sure');
  const [texturePreference, setTexturePreference] = useState<TexturePreference>(
    existing?.texturePreference ?? 'No strong preference'
  );
  const [routineSimplicity, setRoutineSimplicity] = useState<RoutineSimplicity>(
    existing?.routineSimplicity ?? 'One or two products'
  );
  const [budgetPreference, setBudgetPreference] = useState<BudgetPreference>(
    existing?.budgetPreference ?? '₹400 – ₹650'
  );
  const [pastExperience, setPastExperience] = useState<string>(
    existing?.pastExperience ?? ''
  );
  const [pastNotes, setPastNotes] = useState<string>(existing?.pastNotes ?? '');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);

  const toggleConcern = (option: ConcernOption) => {
    setValidationError(null);
    setConcerns((prev) =>
      prev.includes(option) ? prev.filter((c) => c !== option) : [...prev, option]
    );
  };

  const mascotPromptByStep: Record<
    number,
    { mood: 'curious' | 'happy' | 'thinking' | 'celebrating' | 'empathetic'; msg: string; sub: string }
  > = {
    1: {
      mood: 'curious',
      msg: 'What are you looking to improve?',
      sub: 'Pick one or more areas across Body care, Underarm care, Hair care, or Foot care.',
    },
    2: {
      mood: 'happy',
      msg: 'Tell us about your skin type.',
      sub: 'Not sure? Simply pick "Not sure"—you are never forced to guess.',
    },
    3: {
      mood: 'thinking',
      msg: 'What kind of product formats do you prefer?',
      sub: 'Whether you love gel washes, creams, mess-free roll-ons, or daily chewable gummies, preference shapes consistency.',
    },
    4: {
      mood: 'happy',
      msg: 'How simple do you want your routine to be?',
      sub: 'Choose the pace that fits your everyday schedule.',
    },
    5: {
      mood: 'curious',
      msg: 'What is your budget preference?',
      sub: 'Pick a comfortable price bracket across the Be Bodywise lineup.',
    },
    6: {
      mood: pastExperience.includes('discomfort') ? 'empathetic' : 'thinking',
      msg: 'Have you tried any products for this concern before?',
      sub: 'Letting us know if past actives caused irritation helps highlight gentler precautions.',
    },
    7: {
      mood: 'celebrating',
      msg: "Thanks! I've got a better idea of what you're looking for.",
      sub: 'These Be Bodywise options reflect your selected concerns and preferences. Individual results vary.',
    },
  };

  const goNext = () => {
    setValidationError(null);
    if (step === 1 && concerns.length === 0) {
      setValidationError('Please select at least one concern to continue.');
      return;
    }
    if (step === 6 && !pastExperience) {
      setValidationError('Please select an option for your past experience.');
      return;
    }
    const next = Math.min(7, step + 1);
    setStep(next);
    setMascotMood(mascotPromptByStep[next].mood);
  };

  const goBack = () => {
    setValidationError(null);
    const prev = Math.max(1, step - 1);
    setStep(prev);
    setMascotMood(mascotPromptByStep[prev].mood);
  };

  const recommendations = useMemo(() => {
    return PRODUCTS.map((product) => {
      let score = 0;
      const reasons: string[] = [];

      const matchedConcerns = product.concerns.filter((c) => concerns.includes(c));
      if (matchedConcerns.length > 0) {
        score += matchedConcerns.length * 40;
        reasons.push(`Matches your selected concern: ${matchedConcerns.join(', ')}`);
      }

      if (product.suitableSkinTypes.includes(skinType)) {
        score += 15;
        if (skinType !== 'Not sure') {
          reasons.push(`Suitable for ${skinType.toLowerCase()} skin preferences`);
        }
      }

      if (texturePreference === 'Gel-based' && product.textureCategory === 'Gel-based') {
        score += 20;
        reasons.push('Gel-based cleanser texture as preferred');
      } else if (
        texturePreference === 'Cream-based' &&
        product.textureCategory === 'Cream-based'
      ) {
        score += 20;
        reasons.push('Cream-based texture matches your preference');
      } else if (
        texturePreference === 'Stick / Roll-on convenience' &&
        product.textureCategory === 'Roll-on'
      ) {
        score += 24;
        reasons.push('Mess-free stick / roll-on format');
      } else if (
        texturePreference === 'Chewable gummies' &&
        product.textureCategory === 'Gummy'
      ) {
        score += 28;
        reasons.push('Daily chewable gummy format');
      } else if (
        texturePreference === 'Lightweight and fast-absorbing' &&
        (product.textureCategory === 'Roll-on' || product.textureCategory === 'Gel-based')
      ) {
        score += 14;
        reasons.push('Lightweight everyday feel');
      }

      if (budgetMatches(product.price, budgetPreference)) {
        score += 12;
        reasons.push(`Within your ${budgetPreference} range`);
      }

      if (
        pastExperience.includes('discomfort or irritation') &&
        (product.id === 'niacinamide-body-wash' ||
          product.id === 'urea-body-lotion' ||
          product.id === 'rollon-4-aha-bha')
      ) {
        score += 10;
        reasons.push('Gentler option; always patch test first');
      }

      return { product, score, reasons };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [concerns, skinType, texturePreference, budgetPreference, pastExperience]);

  const handleSaveProfile = () => {
    saveProfile({
      concerns: concerns.length > 0 ? concerns : ['General skin and hair maintenance'],
      skinType,
      texturePreference,
      routineSimplicity,
      budgetPreference,
      pastExperience: pastExperience || 'No, this is my first time.',
      pastNotes: [somethingElseText, pastNotes].filter(Boolean).join(' · '),
      savedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleCompareRecommendations = (products: Product[]) => {
    setComparePair(products.map((p) => p.id));
    navigate('compare');
  };

  const activeMascot = mascotPromptByStep[step];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1557B0]">Be Bodywise · Guided Discovery</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] mt-1">
            Discover Products
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('compare')}
            className="px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] whitespace-nowrap cursor-pointer"
          >
            Compare Formulas
          </button>
          <button
            type="button"
            onClick={() => navigate('textures')}
            className="px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] whitespace-nowrap cursor-pointer"
          >
            Texture Library
          </button>
          <button
            type="button"
            onClick={() => navigate('ingredients')}
            className="px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] whitespace-nowrap cursor-pointer"
          >
            Ingredients
          </button>
        </div>
      </div>

      {step <= 6 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#475569] tabular-nums">
            <span>Step {step} of 6</span>
            <span>{Math.round((step / 6) * 100)}% complete</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full bg-[#1557B0] transition-all duration-300"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        </div>
      )}

      <MascotBubble
        mood={activeMascot.mood}
        message={activeMascot.msg}
        subtext={activeMascot.sub}
      />

      {step <= 6 ? (
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#64748B]">Select all that apply</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CONCERN_OPTIONS.map((option) => {
                  const active = concerns.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleConcern(option)}
                      className={`flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1557B0] border-[#1557B0] text-white'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {concerns.includes('Something else') && (
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                    Describe what you are looking for (optional)
                  </label>
                  <input
                    type="text"
                    value={somethingElseText}
                    onChange={(e) => setSomethingElseText(e.target.value)}
                    placeholder="e.g., rough elbows, post-workout breakouts..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                  />
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SKIN_TYPE_OPTIONS.map((option) => {
                const active = skinType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSkinType(option)}
                    className={`flex items-center justify-between gap-2 px-4 py-4 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1557B0] border-[#1557B0] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                    }`}
                  >
                    <span>{option}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TEXTURE_OPTIONS.map((option) => {
                const active = texturePreference === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTexturePreference(option)}
                    className={`flex items-center justify-between gap-2 px-4 py-4 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1557B0] border-[#1557B0] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                    }`}
                  >
                    <span>{option}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROUTINE_OPTIONS.map((option) => {
                const active = routineSimplicity === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRoutineSimplicity(option)}
                    className={`flex items-center justify-between gap-2 px-4 py-4 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1557B0] border-[#1557B0] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                    }`}
                  >
                    <span>{option}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 5 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUDGET_OPTIONS.map((option) => {
                const active = budgetPreference === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBudgetPreference(option)}
                    className={`flex items-center justify-between gap-2 px-4 py-4 rounded-xl border text-left text-sm font-medium transition-colors tabular-nums cursor-pointer ${
                      active
                        ? 'bg-[#1557B0] border-[#1557B0] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                    }`}
                  >
                    <span>{option}</span>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAST_EXPERIENCE_OPTIONS.map((option) => {
                  const active = pastExperience === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setPastExperience(option);
                        setValidationError(null);
                      }}
                      className={`flex items-center justify-between gap-2 px-4 py-4 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1557B0] border-[#1557B0] text-white'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:border-[#1557B0]'
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {pastExperience.includes('discomfort or irritation') && (
                <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 text-sm text-[#7F1D1D]">
                  Thanks for sharing that. Always patch test new active formulas on a small area first, and seek professional advice if past irritation was severe.
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  Optional note on preferences or sensitivities
                </label>
                <textarea
                  rows={3}
                  value={pastNotes}
                  onChange={(e) => setPastNotes(e.target.value)}
                  placeholder="e.g., prefer roll-on applicators, avoid strong exfoliants on dry skin..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                />
              </div>
            </div>
          )}

          {validationError && (
            <p className="text-sm font-medium text-[#B91C1C]" role="alert">
              {validationError}
            </p>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] transition-colors cursor-pointer"
            >
              {step === 6 ? 'See My Matches' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Step 7: Personalised Results */
        <div className="space-y-8">
          <div className="rounded-2xl bg-[#F6F8FB] border border-[#DCE6F5] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1557B0]">Your Stated Preferences</p>
              <p className="text-sm text-[#0F172A] leading-relaxed">
                <span className="font-semibold">Concerns:</span>{' '}
                {concerns.length > 0 ? concerns.join(', ') : 'General skin and hair maintenance'}
                {' · '}
                <span className="font-semibold">Skin:</span> {skinType}
                {' · '}
                <span className="font-semibold">Format:</span> {texturePreference}
                {' · '}
                <span className="font-semibold">Budget:</span> {budgetPreference}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setMascotMood('curious');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Adjust Answers
              </button>
              <button
                type="button"
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] whitespace-nowrap cursor-pointer"
              >
                <BookmarkCheck className="w-4 h-4" />
                {state.profile ? 'Update Saved Profile' : 'Save My Personal Care Profile'}
              </button>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
                  Be Bodywise matches for your answers
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Matched using your selections and supplied product information. Individual experiences vary.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCompareRecommendations(recommendations.map((r) => r.product))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#1557B0] text-sm font-semibold text-[#1557B0] hover:bg-[#1557B0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Scale className="w-4 h-4" />
                Compare These Side-by-Side
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendations.map(({ product, reasons }, idx) => {
                const isExpanded = expandedProductId === product.id;
                return (
                  <div
                    key={product.id}
                    className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden flex flex-col justify-between"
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

                      <div className="p-5 space-y-4">
                        <div>
                          <p className="text-xs text-[#1557B0] font-semibold">
                            {idx === 0 ? 'Closest Match' : 'Option'} · {product.category}
                          </p>
                          <h3 className="font-editorial text-xl font-bold text-[#0E2F5C] mt-1">
                            {product.name}
                          </h3>
                          <p className="text-sm font-semibold text-[#0F172A] tabular-nums mt-1">
                            ₹{product.price} · {product.sizeLabel}
                          </p>
                        </div>

                        <p className="text-sm text-[#475569] leading-relaxed">
                          {product.tagline}
                        </p>

                        <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5">
                          <p className="text-xs font-semibold text-[#0E2F5C]">
                            Why it aligns with your choices
                          </p>
                          <ul className="space-y-1 text-xs text-[#475569]">
                            {(reasons.length > 0
                              ? reasons
                              : [`Supports ${product.concerns.slice(0, 2).join(' & ')}`]
                            ).map((r) => (
                              <li key={r} className="leading-relaxed">
                                • {r}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedProductId(isExpanded ? null : product.id)
                          }
                          className="text-xs font-semibold text-[#1557B0] hover:underline cursor-pointer"
                        >
                          {isExpanded
                            ? 'Hide actives, usage & precautions'
                            : 'View actives, usage & precautions'}
                        </button>

                        {isExpanded && (
                          <div className="pt-3 border-t border-[#E2E8F0] space-y-3 text-xs text-[#475569]">
                            <div className="space-y-1.5">
                              <p className="font-semibold text-[#0E2F5C]">Key Actives</p>
                              {product.ingredients.map((ing) => (
                                <div key={ing.name} className="space-y-0.5">
                                  <p className="font-semibold text-[#0F172A]">
                                    {ing.name} ({ing.concentrationLabel})
                                  </p>
                                  <p>{ing.purpose}</p>
                                </div>
                              ))}
                            </div>
                            <div>
                              <p className="font-semibold text-[#0E2F5C]">Usage</p>
                              <p className="mt-0.5 leading-relaxed">{product.usageInstructions}</p>
                            </div>
                            <div>
                              <p className="font-semibold text-[#0E2F5C]">Precautions</p>
                              <p className="mt-0.5 leading-relaxed">{product.precautions}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex flex-col gap-2">
                      <a
                        href={product.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-[#0E2F5C] text-white text-xs font-semibold hover:bg-[#1557B0] transition-colors inline-flex items-center justify-center gap-1.5"
                      >
                        Buy on Be Bodywise
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => navigate('journey', { productId: product.id })}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#1557B0] text-white text-xs font-semibold hover:bg-[#0E2F5C] transition-colors cursor-pointer"
                      >
                        Track in My Journey
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setComparePair(recommendations.map((r) => r.product.id));
                            navigate('compare');
                          }}
                          className="py-2 px-3 rounded-xl border border-[#CBD5E1] text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] cursor-pointer"
                        >
                          Compare
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('reviews', { productId: product.id })}
                          className="py-2 px-3 rounded-xl border border-[#CBD5E1] text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] cursor-pointer"
                        >
                          Reviews
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
