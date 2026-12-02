import React from 'react';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_INSIGHTS_AGGREGATE } from '../data/sampleData';

export const InsightsView: React.FC = () => {
  const { state, navigate } = useApp();

  const lotionPoll = state.polls[0];
  const lotionPollTotal = lotionPoll.options.reduce((s, o) => s + o.votes, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Banner clearly marking Internal Demo Separation */}
      <div className="rounded-2xl bg-[#EAF2FF] border border-[#BFDBFE] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0E2F5C]">
            Be Bodywise Internal Team View · Aggregated Demonstration Data Only
          </p>
          <p className="text-xs text-[#475569] mt-0.5">
            Separated from ordinary customer navigation. Displays fictional, anonymised trends—no individual customer identities or personal records are exposed.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('profile')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold text-[#0F172A] hover:bg-[#F6F8FB] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Consumer Experience
        </button>
      </div>

      <div>
        <h1 className="font-editorial text-3xl font-semibold text-[#0F172A]">
          Customer Insights &amp; R&amp;D Intelligence (Demo)
        </h1>
        <p className="text-sm text-[#475569] mt-1">
          How aggregated Be Bodywise check-ins, format signals, and Lab polls inform formulation, packaging, and customer care.
        </p>
      </div>

      {/* Top Aggregate KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-5">
          <p className="text-xs text-[#64748B]">Sample Check-ins Logged</p>
          <p className="font-editorial text-3xl font-semibold text-[#0F172A] tabular-nums mt-1">
            {DEMO_INSIGHTS_AGGREGATE.totalCheckinsSample.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-5">
          <p className="text-xs text-[#64748B]">Active Product Trackers</p>
          <p className="font-editorial text-3xl font-semibold text-[#0F172A] tabular-nums mt-1">
            {DEMO_INSIGHTS_AGGREGATE.activeTrackersSample.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-5">
          <p className="text-xs text-[#64748B]">Lab Testing Applicants</p>
          <p className="font-editorial text-3xl font-semibold text-[#0F172A] tabular-nums mt-1">
            {DEMO_INSIGHTS_AGGREGATE.testingApplicantsSample + state.testingApplications.length}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-5">
          <p className="text-xs text-[#64748B]">Live Poll Participation</p>
          <p className="font-editorial text-3xl font-semibold text-[#1557B0] tabular-nums mt-1">
            {lotionPollTotal}
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Concerns */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            Most Commonly Reported Concerns (Demo)
          </h2>
          <div className="space-y-3">
            {DEMO_INSIGHTS_AGGREGATE.topConcerns.map((c) => (
              <div key={c.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#0F172A]">{c.label}</span>
                  <span className="font-mono font-semibold text-[#1557B0] tabular-nums">
                    {c.share}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#EAF2FF] overflow-hidden">
                  <div className="h-full bg-[#1557B0]" style={{ width: `${c.share}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Format Preferences */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            Aggregated Format Preferences (Demo)
          </h2>
          <div className="space-y-3">
            {DEMO_INSIGHTS_AGGREGATE.texturePreferences.map((t) => (
              <div key={t.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#0F172A]">{t.label}</span>
                  <span className="font-mono font-semibold text-[#5B4BA6] tabular-nums">
                    {t.share}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#F2EFFA] overflow-hidden">
                  <div className="h-full bg-[#5B4BA6]" style={{ width: `${t.share}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Trend */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            Self-Reported Experience Score Trend (Demo)
          </h2>
          <p className="text-xs text-[#64748B]">
            Average comfort score across check-in milestones (1–5 scale, sample dataset).
          </p>
          <div className="grid grid-cols-5 gap-3 items-end h-40 pt-4">
            {DEMO_INSIGHTS_AGGREGATE.satisfactionTrend.map((point) => (
              <div key={point.period} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="font-mono text-xs font-semibold text-[#1557B0] tabular-nums">
                  {point.score}
                </span>
                <div
                  className="w-full max-w-[48px] rounded-t-lg bg-[#3B7DDD]"
                  style={{ height: `${(point.score / 5) * 100}%` }}
                />
                <span className="text-[11px] text-[#475569]">{point.period}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Poll Snapshot */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            Live Lab Poll Results: Next Body Lotion
          </h2>
          <div className="space-y-3">
            {lotionPoll.options.map((opt) => {
              const pct =
                lotionPollTotal > 0 ? Math.round((opt.votes / lotionPollTotal) * 100) : 0;
              return (
                <div key={opt.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#0F172A]">{opt.label}</span>
                    <span className="font-mono text-[#1557B0] tabular-nums">
                      {pct}% ({opt.votes} votes)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#EAF2FF] overflow-hidden">
                    <div className="h-full bg-[#0E2F5C]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Irritation Signals & Feedback Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#B45309]" />
            <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
              Reported Irritation &amp; Discomfort Signals (Demo)
            </h2>
          </div>
          <p className="text-xs text-[#64748B]">
            Helps CX and formulation teams clarify on-pack precautions (e.g., post-shave wait times).
          </p>
          <div className="divide-y divide-[#E2E8F0] text-sm">
            {DEMO_INSIGHTS_AGGREGATE.irritationSignals.map((sig) => (
              <div key={sig.product} className="py-3 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#0F172A]">{sig.product}</p>
                  <p className="text-xs text-[#475569] mt-0.5">{sig.commonNote}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#B45309] tabular-nums shrink-0">
                  {sig.rate}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            Feedback Categories (Demo)
          </h2>
          <div className="divide-y divide-[#E2E8F0] text-sm">
            {DEMO_INSIGHTS_AGGREGATE.feedbackCategories.map((cat) => (
              <div key={cat.category} className="py-3 flex items-center justify-between gap-4">
                <span className="text-[#0F172A] font-medium">{cat.category}</span>
                <span className="font-mono text-xs font-semibold text-[#1557B0] tabular-nums">
                  {cat.count} notes
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
