import React, { useEffect, useMemo, useState } from 'react';
import { MessageSquareQuote, Plus, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { ProductReview } from '../types';
import { MascotBubble } from '../components/MascotPip';

export const ReviewsView: React.FC = () => {
  const { state, focusedProductId, setFocusedProductId, submitReview } = useApp();

  const [filterProduct, setFilterProduct] = useState<string>(focusedProductId || 'all');
  const [filterSentiment, setFilterSentiment] = useState<string>('all');
  const [filterDuration, setFilterDuration] = useState<string>('all');
  const [filterTexture, setFilterTexture] = useState<string>('all');
  const [filterConcern, setFilterConcern] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const [productId, setProductId] = useState(focusedProductId || PRODUCTS[0].id);
  const [concern, setConcern] = useState('Acne and breakouts');
  const [durationOfUse, setDurationOfUse] =
    useState<ProductReview['durationOfUse']>('2–4 weeks');
  const [skinOrHairType, setSkinOrHairType] = useState('Combination skin');
  const [textureExperience, setTextureExperience] = useState('');
  const [applicationExperience, setApplicationExperience] = useState('');
  const [outcomeSummary, setOutcomeSummary] = useState('');
  const [sentiment, setSentiment] = useState<ProductReview['sentiment']>('Positive');
  const [wouldPurchaseAgain, setWouldPurchaseAgain] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (focusedProductId) {
      setFilterProduct(focusedProductId);
      setProductId(focusedProductId);
      setFocusedProductId(null);
    }
  }, [focusedProductId, setFocusedProductId]);

  const filteredReviews = useMemo(() => {
    return state.reviews.filter((rev) => {
      if (filterProduct !== 'all' && rev.productId !== filterProduct) return false;
      if (filterSentiment !== 'all' && rev.sentiment !== filterSentiment) return false;
      if (filterDuration !== 'all' && rev.durationOfUse !== filterDuration) return false;
      if (
        filterConcern !== 'all' &&
        !rev.concern.toLowerCase().includes(filterConcern.toLowerCase())
      ) {
        return false;
      }
      if (filterTexture !== 'all') {
        const prod = PRODUCTS.find((p) => p.id === rev.productId);
        if (prod?.textureCategory !== filterTexture) return false;
      }
      return true;
    });
  }, [
    state.reviews,
    filterProduct,
    filterSentiment,
    filterDuration,
    filterTexture,
    filterConcern,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!textureExperience.trim() || !outcomeSummary.trim()) {
      setError('Please share your texture experience and self-reported outcome.');
      return;
    }
    submitReview({
      productId,
      concern: concern.trim() || 'General care',
      durationOfUse,
      skinOrHairType: skinOrHairType.trim() || 'Not specified',
      textureExperience: textureExperience.trim(),
      applicationExperience: applicationExperience.trim() || 'Applied as directed.',
      outcomeSummary: outcomeSummary.trim(),
      sentiment,
      wouldPurchaseAgain,
    });
    setTextureExperience('');
    setApplicationExperience('');
    setOutcomeSummary('');
    setShowForm(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1557B0]">Be Bodywise · Product Experience Hub</p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] mt-1">
            Structured reviews by concern, format &amp; duration
          </h1>
          <p className="text-sm text-[#475569] mt-1 max-w-2xl">
            See how other users experienced texture, application, and results over time. Sample entries are clearly labelled as Sample Demo Reviews.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {showForm ? 'Close Form' : 'Write Structured Review'}
        </button>
      </div>

      <MascotBubble
        mood="happy"
        message="Structured experiences show skin type, texture feel, and how long someone used a product—giving much clearer context than a star alone."
      />

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
            Share Your Be Bodywise Experience (+45 demo pts)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">Product</label>
              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Main Concern
              </label>
              <input
                type="text"
                value={concern}
                onChange={(e) => setConcern(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Duration of Use
              </label>
              <select
                value={durationOfUse}
                onChange={(e) =>
                  setDurationOfUse(e.target.value as ProductReview['durationOfUse'])
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              >
                <option value="Less than 2 weeks">Less than 2 weeks</option>
                <option value="2–4 weeks">2–4 weeks</option>
                <option value="1–2 months">1–2 months</option>
                <option value="3+ months">3+ months</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Skin / Hair Type
              </label>
              <input
                type="text"
                value={skinOrHairType}
                onChange={(e) => setSkinOrHairType(e.target.value)}
                placeholder="e.g., Sensitive, Oily scalp"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Texture Experience
              </label>
              <textarea
                rows={2}
                value={textureExperience}
                onChange={(e) => setTextureExperience(e.target.value)}
                placeholder="How did it feel or absorb?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Application Experience
              </label>
              <textarea
                rows={2}
                value={applicationExperience}
                onChange={(e) => setApplicationExperience(e.target.value)}
                placeholder="Any pairing or usage tips?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
              Self-Reported Outcome
            </label>
            <textarea
              rows={2}
              value={outcomeSummary}
              onChange={(e) => setOutcomeSummary(e.target.value)}
              placeholder="What changed—or stayed the same—over your routine?"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-[#0E2F5C]">Experience:</span>
                {(['Positive', 'Mixed', 'Negative'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSentiment(s)}
                    className={`px-3 py-1.5 rounded-lg border font-medium cursor-pointer ${
                      sentiment === s
                        ? 'bg-[#1557B0] border-[#1557B0] text-white'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0F172A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={wouldPurchaseAgain}
                  onChange={(e) => setWouldPurchaseAgain(e.target.checked)}
                  className="rounded border-[#CBD5E1] accent-[#1557B0]"
                />
                Would purchase again
              </label>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
            >
              Publish Review
            </button>
          </div>
          {error && <p className="text-xs font-medium text-[#B91C1C]">{error}</p>}
        </form>
      )}

      {/* Filters Bar */}
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <select
          aria-label="Filter by product"
          value={filterProduct}
          onChange={(e) => setFilterProduct(e.target.value)}
          className="px-3 py-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium"
        >
          <option value="all">All Products</option>
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.shortName}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by concern"
          value={filterConcern}
          onChange={(e) => setFilterConcern(e.target.value)}
          className="px-3 py-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium"
        >
          <option value="all">All Concerns</option>
          <option value="acne">Acne &amp; breakouts</option>
          <option value="dryness">Dryness</option>
          <option value="odour">Body odour</option>
          <option value="hair">Hair fall</option>
        </select>

        <select
          aria-label="Filter by format"
          value={filterTexture}
          onChange={(e) => setFilterTexture(e.target.value)}
          className="px-3 py-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium"
        >
          <option value="all">All Formats</option>
          <option value="Gel-based">Gel-based</option>
          <option value="Cream-based">Cream-based</option>
          <option value="Roll-on">Roll-on / Stick</option>
          <option value="Gummy">Gummy</option>
        </select>

        <select
          aria-label="Filter by duration"
          value={filterDuration}
          onChange={(e) => setFilterDuration(e.target.value)}
          className="px-3 py-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium"
        >
          <option value="all">Any Duration</option>
          <option value="Less than 2 weeks">Less than 2 weeks</option>
          <option value="2–4 weeks">2–4 weeks</option>
          <option value="1–2 months">1–2 months</option>
          <option value="3+ months">3+ months</option>
        </select>

        <select
          aria-label="Filter by sentiment"
          value={filterSentiment}
          onChange={(e) => setFilterSentiment(e.target.value)}
          className="px-3 py-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-medium"
        >
          <option value="all">All Experiences</option>
          <option value="Positive">Positive</option>
          <option value="Mixed">Mixed</option>
          <option value="Negative">Negative</option>
        </select>
      </div>

      {filteredReviews.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-10 text-center space-y-3">
          <MessageSquareQuote className="w-7 h-7 text-[#1557B0] mx-auto" />
          <p className="font-editorial text-xl font-bold text-[#0E2F5C]">
            No reviews match those filters yet
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterProduct('all');
              setFilterSentiment('all');
              setFilterDuration('all');
              setFilterTexture('all');
              setFilterConcern('all');
            }}
            className="px-4 py-2 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#0E2F5C] cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => {
            const prod = PRODUCTS.find((p) => p.id === rev.productId);
            return (
              <div
                key={rev.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                  <div>
                    <p className="text-xs text-[#64748B]">
                      {rev.authorLabel} · <span className="font-mono">{rev.createdAt}</span>
                    </p>
                    <h3 className="font-editorial text-lg font-bold text-[#0E2F5C] mt-0.5">
                      {prod?.name ?? rev.productId}
                    </h3>
                    <p className="text-xs text-[#1557B0] mt-0.5">
                      Concern: {rev.concern} · Used {rev.durationOfUse} · {rev.skinOrHairType}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 ${
                      rev.sentiment === 'Positive'
                        ? 'bg-[#EAF2FF] text-[#1557B0]'
                        : rev.sentiment === 'Mixed'
                        ? 'bg-[#F2EFFA] text-[#5B4BA6]'
                        : 'bg-[#FEF2F2] text-[#B91C1C]'
                    }`}
                  >
                    {rev.sentiment}
                  </span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <p>
                    <span className="font-semibold text-[#0F172A]">Texture:</span>{' '}
                    {rev.textureExperience}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F172A]">Application:</span>{' '}
                    {rev.applicationExperience}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F172A]">Self-reported outcome:</span>{' '}
                    {rev.outcomeSummary}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[#0F172A]">
                  {rev.wouldPurchaseAgain ? (
                    <>
                      <ThumbsUp className="w-3.5 h-3.5 text-[#1557B0]" />
                      <span>Would purchase again</span>
                    </>
                  ) : (
                    <>
                      <ThumbsDown className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>Would explore a different option next time</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
