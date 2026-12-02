import React, { useMemo, useState } from 'react';
import { BarChart3, Check, Copy, Edit3, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { MascotBubble, MascotPip } from '../components/MascotPip';

export const ProfileView: React.FC = () => {
  const { state, navigate, resetDemoData, showToast } = useApp();
  const [copiedRecap, setCopiedRecap] = useState(false);

  const totalCheckins = useMemo(
    () => state.registeredProducts.reduce((sum, r) => sum + r.checkins.length, 0),
    [state.registeredProducts]
  );

  const pollVotesCount = Object.keys(state.userPollVotes).length;
  const feedbackAndReviewsCount =
    state.feedbackSubmissions.length +
    state.reviews.filter((r) => !r.isSampleDemo).length +
    state.testingApplications.length;

  const routineConsistencyLabel =
    totalCheckins >= 4
      ? 'Steady Explorer'
      : totalCheckins >= 2
      ? 'Building Momentum'
      : 'Getting Started';

  const wrappedSummaryText = `My Be Bodywise Routine Recap: Tracking ${state.registeredProducts.length} product(s), ${totalCheckins} check-ins logged (${routineConsistencyLabel}), ${pollVotesCount} Lab poll(s) voted, and ${state.points} demo Be Bodywise points earned. Beyond the purchase. Your skin. Your journey.`;

  const handleCopyRecap = async () => {
    try {
      await navigator.clipboard.writeText(wrappedSummaryText);
      setCopiedRecap(true);
      showToast('Shareable Be Bodywise routine recap copied!');
      setTimeout(() => setCopiedRecap(false), 2500);
    } catch {
      showToast('Recap card ready to screenshot or share.', 'info');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1557B0]">
            Be Bodywise · My Profile &amp; Routine Recap
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] mt-1">
            Your Personal-Care Profile &amp; Recap
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate('insights')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0F172A] hover:bg-[#F6F8FB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#1557B0]" />
            Internal Insights Demo
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] text-xs font-medium text-[#B91C1C] hover:bg-[#FEE2E2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>
      </div>

      <MascotBubble
        mood="happy"
        message="Here is everything you have saved so far—your Be Bodywise preferences, your Routine Recap, and a one-click reset whenever you want to demo the journey again."
      />

      {/* Saved Personal Care Profile */}
      <section className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#0F172A]">
              Saved Personal Care Profile
            </h2>
            <p className="text-xs text-[#64748B]">
              Stored locally in your browser so your recommendations stay personalised.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('discover')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1557B0] text-xs font-semibold text-[#1557B0] hover:bg-[#1557B0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {state.profile ? 'Edit Discovery Answers' : 'Complete Discovery Quiz'}
          </button>
        </div>

        {!state.profile ? (
          <div className="py-6 text-center space-y-3">
            <p className="text-sm text-[#475569]">
              You haven&apos;t saved a Personal Care Profile yet. Take the 6-step conversation with Pip to save your skin type, concerns, and format preferences.
            </p>
            <button
              type="button"
              onClick={() => navigate('discover')}
              className="px-5 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
            >
              Start Guided Discovery
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
            <div>
              <p className="text-xs text-[#64748B]">Focus Concerns</p>
              <p className="font-semibold text-[#0F172A] mt-1">
                {state.profile.concerns.join(', ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Skin Type</p>
              <p className="font-semibold text-[#0F172A] mt-1">{state.profile.skinType}</p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Format &amp; Fragrance Preference</p>
              <p className="font-semibold text-[#0F172A] mt-1">
                {state.profile.texturePreference}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Routine Simplicity</p>
              <p className="font-semibold text-[#0F172A] mt-1">
                {state.profile.routineSimplicity}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Budget Preference</p>
              <p className="font-semibold text-[#0F172A] mt-1 tabular-nums">
                {state.profile.budgetPreference}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Past Experience</p>
              <p className="font-semibold text-[#0F172A] mt-1">
                {state.profile.pastExperience}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Be Bodywise Routine Recap */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0E2F5C] via-[#1557B0] to-[#1D4ED8] text-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MascotPip mood="celebrating" size="sm" />
            <div>
              <p className="text-xs text-[#C4B5FD] flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                Be Bodywise · Shareable Routine Recap
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold mt-0.5">
                Your Routine Journey at a Glance
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyRecap}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0E2F5C] text-xs font-semibold hover:bg-[#EAF2FF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedRecap ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedRecap ? 'Recap Copied!' : 'Copy Shareable Recap'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="rounded-xl bg-white/12 border border-white/15 p-4">
            <p className="text-xs text-[#DBEAFE]">Products Tracked</p>
            <p className="font-editorial text-3xl font-semibold tabular-nums mt-1">
              {state.registeredProducts.length}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/15 p-4">
            <p className="text-xs text-[#DBEAFE]">Check-ins Logged</p>
            <p className="font-editorial text-3xl font-semibold tabular-nums mt-1">
              {totalCheckins}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/15 p-4">
            <p className="text-xs text-[#DBEAFE]">Consistency Stage</p>
            <p className="text-base font-semibold mt-2">{routineConsistencyLabel}</p>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/15 p-4">
            <p className="text-xs text-[#DBEAFE]">Feedback &amp; Lab</p>
            <p className="font-editorial text-3xl font-semibold tabular-nums mt-1">
              {pollVotesCount + feedbackAndReviewsCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/15 p-4">
            <p className="text-xs text-[#DBEAFE]">Demo Points</p>
            <p className="font-editorial text-3xl font-semibold tabular-nums mt-1">
              {state.points}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#091F3E]/55 border border-white/10 p-4 text-xs sm:text-sm text-[#EAF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            Active products:{' '}
            {state.registeredProducts
              .map((r) => PRODUCTS.find((p) => p.id === r.productId)?.shortName)
              .filter(Boolean)
              .join(', ') || 'None yet'}
          </span>
          <span className="font-mono text-xs text-[#C4B5FD]">
            Be Bodywise · Beyond the purchase.
          </span>
        </div>
      </section>
    </div>
  );
};
