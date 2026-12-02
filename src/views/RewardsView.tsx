import React, { useMemo } from 'react';
import { Award, CheckCircle2, Gift, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INITIAL_REWARDS } from '../data/sampleData';
import { MascotBubble } from '../components/MascotPip';

export const RewardsView: React.FC = () => {
  const { state, redeemReward, referFriendDemo, navigate } = useApp();

  const nextReward = useMemo(() => {
    const sorted = [...INITIAL_REWARDS].sort((a, b) => a.cost - b.cost);
    return sorted.find((r) => r.cost > state.points) ?? sorted[sorted.length - 1];
  }, [state.points]);

  const progressPct = Math.min(100, Math.round((state.points / nextReward.cost) * 100));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1557B0]">
            Be Bodywise · Simulated Rewards
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] mt-1">
            Rewards for consistent tracking
          </h1>
          <p className="text-sm text-[#475569] mt-1 max-w-2xl">
            Earn demo points when you register products, log check-ins, vote in Bodywise Lab, or write structured reviews.
          </p>
        </div>

        <button
          type="button"
          onClick={referFriendDemo}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1557B0] text-xs font-semibold text-[#1557B0] hover:bg-[#1557B0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          Simulate Friend Referral (+75 pts)
        </button>
      </div>

      <MascotBubble
        mood="celebrating"
        message={`You currently have ${state.points} demo points!`}
        subtext="All points, codes, and redemptions here are simulated locally for demonstration—no real discounts or shipments are processed."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-[#0E2F5C] text-white p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#BFDBFE]">Current Demo Balance</span>
            <Award className="w-5 h-5 text-[#93C5FD]" />
          </div>
          <div>
            <p className="font-editorial text-5xl font-bold tabular-nums">
              {state.points}
            </p>
            <p className="text-xs text-[#BFDBFE] mt-1">Be Bodywise Demo Points</p>
          </div>
          <p className="text-xs text-[#BFDBFE]">
            Simulated prototype points balance
          </p>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#1557B0]">Progress Toward Next Reward</p>
              <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C] mt-0.5">
                {nextReward.title}
              </h2>
            </div>
            <span className="font-mono text-sm font-bold text-[#1557B0] tabular-nums">
              {state.points} / {nextReward.cost} pts
            </span>
          </div>

          <div className="h-3 rounded-full bg-[#F1F5F9] overflow-hidden">
            <div
              className="h-full bg-[#1557B0] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
            <span>
              {state.points >= nextReward.cost
                ? 'Ready to unlock a simulated reward below.'
                : `${nextReward.cost - state.points} more demo points to reach ${nextReward.title}.`}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('journey')}
                className="font-semibold text-[#1557B0] hover:underline cursor-pointer"
              >
                Log a Check-in (+60)
              </button>
              <button
                type="button"
                onClick={() => navigate('lab')}
                className="font-semibold text-[#1557B0] hover:underline cursor-pointer"
              >
                Vote in Lab (+25)
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
            Available Rewards (Simulated)
          </h2>
          <span className="text-xs text-[#64748B]">Simulated prototype perks</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INITIAL_REWARDS.map((reward) => {
            const canAfford = state.points >= reward.cost;
            return (
              <div
                key={reward.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-5 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#1557B0] font-semibold">{reward.category}</span>
                    <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {reward.cost} pts
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[#0E2F5C]">
                    {reward.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {reward.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    redeemReward(
                      reward.id,
                      reward.title,
                      reward.cost,
                      reward.simulatedCodePrefix
                    )
                  }
                  disabled={!canAfford}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    canAfford
                      ? 'bg-[#1557B0] text-white hover:bg-[#0E2F5C]'
                      : 'bg-[#F1F5F9] text-[#64748B] cursor-not-allowed'
                  }`}
                >
                  {canAfford ? 'Redeem (Simulated)' : `Need ${reward.cost - state.points} more pts`}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-[#1557B0]" />
            <h2 className="font-editorial text-xl font-bold text-[#0E2F5C]">
              Redeemed Simulated Codes
            </h2>
          </div>

          {state.redeemedRewards.length === 0 ? (
            <p className="text-sm text-[#475569] py-4">
              No simulated rewards redeemed yet.
            </p>
          ) : (
            <div className="space-y-3">
              {state.redeemedRewards.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#F6F8FB] border border-[#DCE6F5] p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0E2F5C] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1557B0]" />
                      {item.title}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Simulated code · {item.redeemedAt}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-white border border-[#CBD5E1] text-[#1557B0]">
                    {item.code}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
          <h2 className="font-editorial text-xl font-bold text-[#0E2F5C]">
            Points Activity
          </h2>
          <div className="divide-y divide-[#E2E8F0] max-h-72 overflow-y-auto pr-1">
            {state.pointsLedger.map((entry) => (
              <div
                key={entry.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm"
              >
                <div>
                  <p className="text-[#0F172A] font-medium">{entry.action}</p>
                  <p className="font-mono text-xs text-[#64748B]">{entry.date}</p>
                </div>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                    entry.points >= 0 ? 'text-[#1557B0]' : 'text-[#5B4BA6]'
                  }`}
                >
                  {entry.points >= 0 ? `+${entry.points}` : entry.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
