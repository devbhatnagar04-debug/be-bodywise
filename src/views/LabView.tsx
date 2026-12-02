import React, { useState } from 'react';
import { CheckCircle2, FlaskConical, MessageSquarePlus, Sparkles, Vote } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INITIAL_ROADMAP } from '../data/sampleData';
import { LabFeedback } from '../types';
import { MascotBubble } from '../components/MascotPip';

const TESTING_CANDIDATES = [
  'Lightweight Gel Body Lotion (Prototype)',
  'Fragrance-Free Sensitive Body Wash (Prototype)',
  'Soothing Post-Shave Underarm Mist (Prototype)',
  'Precision Comb-Tip Hair Serum Pack (Prototype)',
];

const FEEDBACK_CATEGORIES: LabFeedback['category'][] = [
  'Product suggestion',
  'Texture preference',
  'Packaging feedback',
  'Fragrance preference',
  'New product idea',
];

export const LabView: React.FC = () => {
  const { state, votePoll, submitTestingApplication, submitLabFeedback } = useApp();

  const [testProduct, setTestProduct] = useState(TESTING_CANDIDATES[0]);
  const [testConcern, setTestConcern] = useState('');
  const [testPrevExp, setTestPrevExp] = useState('');
  const [testMotivation, setTestMotivation] = useState('');
  const [testError, setTestError] = useState<string | null>(null);
  const [testSuccess, setTestSuccess] = useState(false);

  const [fbCategory, setFbCategory] = useState<LabFeedback['category']>('Texture preference');
  const [fbTitle, setFbTitle] = useState('');
  const [fbDetails, setFbDetails] = useState('');
  const [fbError, setFbError] = useState<string | null>(null);

  const handleTestingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTestError(null);
    setTestSuccess(false);
    if (!testConcern.trim() || !testMotivation.trim()) {
      setTestError('Please share your personal-care concern and why you would like to participate.');
      return;
    }
    submitTestingApplication({
      productToTest: testProduct,
      concern: testConcern.trim(),
      previousExperience: testPrevExp.trim() || 'None specified',
      motivation: testMotivation.trim(),
    });
    setTestConcern('');
    setTestPrevExp('');
    setTestMotivation('');
    setTestSuccess(true);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFbError(null);
    if (!fbTitle.trim() || !fbDetails.trim()) {
      setFbError('Please provide both a short title and your suggestion details.');
      return;
    }
    submitLabFeedback({
      category: fbCategory,
      title: fbTitle.trim(),
      details: fbDetails.trim(),
    });
    setFbTitle('');
    setFbDetails('');
  };

  const statusTone = (status: string) => {
    if (status === 'Launched') return 'text-[#1557B0] bg-[#EAF2FF]';
    if (status === 'In development') return 'text-[#5B4BA6] bg-[#F2EFFA]';
    if (status === 'Researching') return 'text-[#0E2F5C] bg-[#E2E8F0]';
    return 'text-[#475569] bg-[#F8FAFC]';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="space-y-4">
        <p className="text-xs font-semibold text-[#1557B0]">Be Bodywise · Bodywise Lab</p>
        <h1
          className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] max-w-3xl"
          style={{ textWrap: 'balance' }}
        >
          You use it. You experience it. You help us build what comes next.
        </h1>
        <MascotBubble
          mood="curious"
          message="Vote on upcoming Be Bodywise textures, apply to test prototypes, and share your packaging or formula feedback."
          subtext="Initial poll numbers and roadmap examples below are labelled demo data for this prototype."
        />
      </div>

      {/* Interactive Product Polls */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Vote className="w-5 h-5 text-[#1557B0]" />
          <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
            Live Product Polls
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {state.polls.map((poll) => {
            const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);
            const userChoice = state.userPollVotes[poll.id];
            return (
              <div
                key={poll.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-5"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[#64748B]">
                    Initial poll results are demo data · {totalVotes} total votes
                  </p>
                  <h3 className="font-editorial text-xl font-bold text-[#0E2F5C]">
                    {poll.question}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {poll.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {poll.options.map((opt) => {
                    const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                    const isVoted = userChoice === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => votePoll(poll.id, opt.id)}
                        className={`relative w-full text-left rounded-xl border p-3.5 overflow-hidden transition-colors cursor-pointer ${
                          isVoted
                            ? 'border-[#1557B0] bg-white'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#1557B0]'
                        }`}
                      >
                        <div
                          className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                            isVoted ? 'bg-[#D6E6FF]' : 'bg-[#EAF2FF]/70'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                        <div className="relative flex items-center justify-between gap-3 text-sm">
                          <span className="font-medium text-[#0F172A] flex items-center gap-2">
                            {isVoted && <CheckCircle2 className="w-4 h-4 text-[#1557B0] shrink-0" />}
                            {opt.label}
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#1557B0] tabular-nums shrink-0">
                            {pct}% ({opt.votes})
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#1557B0]">
                  {userChoice
                    ? 'Vote recorded! Click another option anytime to update.'
                    : 'Click an option to cast your vote (+25 demo pts).'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Testing + Feedback Submissions */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3">
            <FlaskConical className="w-5 h-5 text-[#1557B0] shrink-0 mt-1" />
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
                Apply for Product Testing
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Prototype testing form · Earn +50 demo points when you apply.
              </p>
            </div>
          </div>

          <form onSubmit={handleTestingSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Upcoming prototype to test
              </label>
              <select
                value={testProduct}
                onChange={(e) => setTestProduct(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              >
                {TESTING_CANDIDATES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Your personal-care concern
              </label>
              <input
                type="text"
                value={testConcern}
                onChange={(e) => setTestConcern(e.target.value)}
                placeholder="e.g., Dryness or underarm care"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Previous experience with similar products (optional)
              </label>
              <input
                type="text"
                value={testPrevExp}
                onChange={(e) => setTestPrevExp(e.target.value)}
                placeholder="e.g., Heavy creams felt sticky in humid weather"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Why would you like to participate?
              </label>
              <textarea
                rows={3}
                value={testMotivation}
                onChange={(e) => setTestMotivation(e.target.value)}
                placeholder="Share what kind of feedback you enjoy logging..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>

            {testError && (
              <p className="text-xs font-medium text-[#B91C1C]" role="alert">
                {testError}
              </p>
            )}
            {testSuccess && (
              <p className="text-xs font-medium text-[#1557B0]">
                Demo application saved below!
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
            >
              Submit Testing Application (Demo)
            </button>
          </form>

          {state.testingApplications.length > 0 && (
            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <p className="text-xs font-semibold text-[#64748B]">
                Submitted Applications ({state.testingApplications.length})
              </p>
              {state.testingApplications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-xl bg-[#F6F8FB] border border-[#DCE6F5] p-3 text-xs space-y-0.5"
                >
                  <p className="font-semibold text-[#0E2F5C]">{app.productToTest}</p>
                  <p className="text-[#475569]">
                    Concern: {app.concern} · <span className="font-mono">{app.submittedAt}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3">
            <MessageSquarePlus className="w-5 h-5 text-[#1557B0] shrink-0 mt-1" />
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
                Share Feedback or Ideas
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Packaging, texture, fragrance, or new product ideas (+40 demo pts).
              </p>
            </div>
          </div>

          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Category
              </label>
              <select
                value={fbCategory}
                onChange={(e) => setFbCategory(e.target.value as LabFeedback['category'])}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              >
                {FEEDBACK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Headline
              </label>
              <input
                type="text"
                value={fbTitle}
                onChange={(e) => setFbTitle(e.target.value)}
                placeholder="e.g., Travel-size 10% Urea Body Lotion"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                Details
              </label>
              <textarea
                rows={3}
                value={fbDetails}
                onChange={(e) => setFbDetails(e.target.value)}
                placeholder="Describe what would make your daily routine easier..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
              />
            </div>

            {fbError && (
              <p className="text-xs font-medium text-[#B91C1C]" role="alert">
                {fbError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
            >
              Submit Feedback
            </button>
          </form>

          <div className="pt-4 border-t border-[#E2E8F0] space-y-2.5">
            <p className="text-xs font-semibold text-[#64748B]">
              Recent Submissions ({state.feedbackSubmissions.length})
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {state.feedbackSubmissions.map((fb) => (
                <div
                  key={fb.id}
                  className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs space-y-1"
                >
                  <p className="text-[#1557B0] font-semibold">
                    {fb.category} · <span className="font-mono">{fb.submittedAt}</span>
                  </p>
                  <p className="font-semibold text-[#0F172A]">{fb.title}</p>
                  <p className="text-[#475569]">{fb.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* You Asked. We Made It. */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1557B0]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
              You Asked. We Made It.
            </h2>
          </div>
          <p className="text-xs text-[#64748B]">
            Illustrative Demo Roadmap — sample examples
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {INITIAL_ROADMAP.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B]">{item.category}</span>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusTone(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#0E2F5C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.customerRequestSummary}
                </p>
              </div>
              <p className="font-mono text-xs text-[#1557B0] tabular-nums">
                {item.votesCount} community requests (demo)
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
