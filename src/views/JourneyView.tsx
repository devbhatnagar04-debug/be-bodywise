import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Camera,
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileBadge,
  Plus,
  QrCode,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, QUESTIONNAIRE_TEMPLATES } from '../data/products';
import {
  ChoiceAnswerEntry,
  MetricValueEntry,
  PurchaseChannel,
  RegisteredProduct,
  UsageFrequency,
} from '../types';
import { MascotBubble } from '../components/MascotPip';
import { ProductImage } from '../components/ProductImage';

const CHANNELS: PurchaseChannel[] = [
  'Be Bodywise Website',
  'Amazon',
  'Nykaa',
  'Blinkit',
  'Physical Retail Store',
  'Other Retailer',
];

const FREQUENCIES: UsageFrequency[] = [
  'Once daily',
  'Twice daily',
  '3–4 times a week',
  '1–2 times a week',
];

function computeDaysSince(startDateStr: string): number {
  const start = new Date(startDateStr);
  const now = new Date();
  if (Number.isNaN(start.getTime())) return 0;
  const diff = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function usesPerWeek(freq: UsageFrequency): number {
  if (freq === 'Twice daily') return 14;
  if (freq === 'Once daily') return 7;
  if (freq === '3–4 times a week') return 3.5;
  return 1.5;
}

function defaultMetricValue(min: number, max: number, lowerIsBetter: boolean): number {
  if (max > 10) return Math.round((min + max) * 0.35);
  return lowerIsBetter ? 3 : 2;
}

function resizePhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSide = 480;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const JourneyView: React.FC = () => {
  const {
    state,
    focusedProductId,
    setFocusedProductId,
    registerProduct,
    updateRegisteredProduct,
    deleteRegisteredProduct,
    addCheckin,
    confirmRefill,
    triggerDemoReminder,
    dismissReminder,
    navigate,
    resetDemoData,
  } = useApp();

  const [selectedRegId, setSelectedRegId] = useState<string | null>(
    state.registeredProducts[0]?.id ?? null
  );
  const [subTab, setSubTab] = useState<'tracker' | 'checkin' | 'passport'>('tracker');
  const [showRegisterPanel, setShowRegisterPanel] = useState<boolean>(
    Boolean(focusedProductId) || state.registeredProducts.length === 0
  );

  // Registration form state
  const [regMode, setRegMode] = useState<'manual' | 'qr'>('manual');
  const [qrInput, setQrInput] = useState('');
  const [qrStatus, setQrStatus] = useState<string | null>(null);
  const [regProductId, setRegProductId] = useState<string>(
    focusedProductId || 'salicylic-body-wash'
  );
  const [regChannel, setRegChannel] = useState<PurchaseChannel>('Amazon');
  const [regPurchaseDate, setRegPurchaseDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [regStartDate, setRegStartDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [regConcern, setRegConcern] = useState<string>('Acne and breakouts');
  const [regFrequency, setRegFrequency] = useState<UsageFrequency>('Once daily');
  const [baselineValues, setBaselineValues] = useState<Record<string, number>>({});
  const [baselineNotes, setBaselineNotes] = useState<string>('');
  const [regError, setRegError] = useState<string | null>(null);

  // Edit tracked product details modal/inline state
  const [editingReg, setEditingReg] = useState(false);
  const [editChannel, setEditChannel] = useState<PurchaseChannel>('Amazon');
  const [editStartDate, setEditStartDate] = useState('');
  const [editConcern, setEditConcern] = useState('');
  const [editFrequency, setEditFrequency] = useState<UsageFrequency>('Once daily');
  const [editNotes, setEditNotes] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Check-in form state
  const [checkinMetricValues, setCheckinMetricValues] = useState<Record<string, number>>({});
  const [checkinChoices, setCheckinChoices] = useState<Record<string, ChoiceAnswerEntry>>({});
  const [satisfactionRating, setSatisfactionRating] = useState<number>(4);
  const [checkinNotes, setCheckinNotes] = useState('');
  const [checkinPhoto, setCheckinPhoto] = useState<string | undefined>(undefined);
  const [checkinError, setCheckinError] = useState<string | null>(null);
  const [refillDismissed, setRefillDismissed] = useState(false);

  const selectedRegProductObj = useMemo(
    () => PRODUCTS.find((p) => p.id === regProductId) ?? PRODUCTS[0],
    [regProductId]
  );

  const regTemplate = useMemo(
    () => QUESTIONNAIRE_TEMPLATES[selectedRegProductObj.questionnaireType],
    [selectedRegProductObj]
  );

  // Reset baseline slider defaults whenever product template changes
  useEffect(() => {
    const init: Record<string, number> = {};
    regTemplate.metrics.forEach((m) => {
      init[m.id] = defaultMetricValue(m.min, m.max, m.lowerIsBetter);
    });
    setBaselineValues(init);
  }, [regTemplate]);

  useEffect(() => {
    if (focusedProductId) {
      setRegProductId(focusedProductId);
      const foundProd = PRODUCTS.find((p) => p.id === focusedProductId);
      if (foundProd && foundProd.concerns[0]) {
        setRegConcern(foundProd.concerns[0]);
      }
      setShowRegisterPanel(true);
      setFocusedProductId(null);
    }
  }, [focusedProductId, setFocusedProductId]);

  useEffect(() => {
    if (!selectedRegId || !state.registeredProducts.some((r) => r.id === selectedRegId)) {
      setSelectedRegId(state.registeredProducts[0]?.id ?? null);
    }
  }, [selectedRegId, state.registeredProducts]);

  const activeReg: RegisteredProduct | undefined =
    state.registeredProducts.find((r) => r.id === selectedRegId) ??
    state.registeredProducts[0];

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeReg?.productId) ?? null,
    [activeReg]
  );

  const activeTemplate = useMemo(
    () =>
      activeProduct ? QUESTIONNAIRE_TEMPLATES[activeProduct.questionnaireType] : null,
    [activeProduct]
  );

  // Pre-seed check-in sliders from latest check-in or baseline whenever switching tabs/products
  useEffect(() => {
    if (!activeReg || !activeTemplate) return;
    const latest = activeReg.checkins[activeReg.checkins.length - 1];
    const sourceMetrics = latest?.metrics ?? activeReg.baselineMetrics;
    const map: Record<string, number> = {};
    activeTemplate.metrics.forEach((m) => {
      const existing = sourceMetrics.find((sm) => sm.metricId === m.id);
      map[m.id] = existing ? existing.value : defaultMetricValue(m.min, m.max, m.lowerIsBetter);
    });
    setCheckinMetricValues(map);
  }, [activeReg, activeTemplate, subTab]);

  const activeReminders = state.reminders.filter((r) => !r.dismissed);

  const handleQrLookup = (codeToUse?: string) => {
    const code = (codeToUse ?? qrInput).trim().toUpperCase();
    setQrInput(code);
    const match = PRODUCTS.find((p) => p.qrCodeDemo.toUpperCase() === code);
    if (match) {
      setRegProductId(match.id);
      if (match.concerns[0]) setRegConcern(match.concerns[0]);
      setQrStatus(`Matched demo pack code to ${match.name}.`);
      setRegError(null);
    } else {
      setQrStatus(
        'Code not recognised. Try BB-SA1-700, BB-UREA-200, BB-UA4-50, or BB-RHS-25.'
      );
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);
    if (!regProductId || !regPurchaseDate || !regStartDate || !regConcern.trim()) {
      setRegError('Please select a product, dates, and main concern before registering.');
      return;
    }

    const baselineMetrics: MetricValueEntry[] = regTemplate.metrics.map((m) => ({
      metricId: m.id,
      label: m.shortLabel,
      value: baselineValues[m.id] ?? defaultMetricValue(m.min, m.max, m.lowerIsBetter),
      max: m.max,
      unit: m.unit,
      lowerIsBetter: m.lowerIsBetter,
    }));

    const created = registerProduct({
      productId: regProductId,
      channel: regChannel,
      purchaseDate: regPurchaseDate,
      startDate: regStartDate,
      mainConcern: regConcern.trim(),
      frequency: regFrequency,
      baselineMetrics,
      baselineNotes: baselineNotes.trim(),
    });
    setSelectedRegId(created.id);
    setShowRegisterPanel(false);
    setBaselineNotes('');
    setCheckinChoices({});
    setCheckinNotes('');
    setCheckinPhoto(undefined);
    setSubTab('tracker');
  };

  const startEditingReg = () => {
    if (!activeReg) return;
    setEditChannel(activeReg.channel);
    setEditStartDate(activeReg.startDate);
    setEditConcern(activeReg.mainConcern);
    setEditFrequency(activeReg.frequency);
    setEditNotes(activeReg.baselineNotes);
    setEditingReg(true);
  };

  const saveEditReg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReg) return;
    updateRegisteredProduct(activeReg.id, {
      channel: editChannel,
      startDate: editStartDate,
      mainConcern: editConcern.trim() || activeReg.mainConcern,
      frequency: editFrequency,
      baselineNotes: editNotes.trim(),
    });
    setEditingReg(false);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizePhotoFile(file);
      setCheckinPhoto(dataUrl);
    } catch {
      setCheckinError('Could not load that image file. Please try a JPG or PNG.');
    }
  };

  const nextStageLabel = useMemo(() => {
    if (!activeReg || !activeProduct) return 'Week 1: Check-in';
    const idx = activeReg.checkins.length + 1;
    return activeProduct.checkinTimeline[idx] ?? `Check-in #${idx}`;
  }, [activeReg, activeProduct]);

  const draftHasSafetyFlag = Object.values(checkinChoices).some((c) => c.triggersSafety);

  const handleSubmitCheckin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReg || !activeTemplate) return;
    const missing = activeTemplate.choiceQuestions.filter((q) => !checkinChoices[q.id]);
    if (missing.length > 0) {
      setCheckinError(
        `Please answer all ${activeTemplate.choiceQuestions.length} multiple-choice questions before saving.`
      );
      return;
    }

    const metrics: MetricValueEntry[] = activeTemplate.metrics.map((m) => ({
      metricId: m.id,
      label: m.shortLabel,
      value: checkinMetricValues[m.id] ?? m.min,
      max: m.max,
      unit: m.unit,
      lowerIsBetter: m.lowerIsBetter,
    }));

    const choices = activeTemplate.choiceQuestions.map((q) => checkinChoices[q.id]);
    const irritationMetric = metrics.find((m) => m.metricId === 'irritation');
    const highIrritationSlider = irritationMetric ? irritationMetric.value >= 4 : false;
    const hasSafetyAlert = choices.some((c) => c.triggersSafety) || highIrritationSlider;

    addCheckin(activeReg.id, {
      stage: nextStageLabel,
      date: new Date().toISOString().slice(0, 10),
      metrics,
      choices,
      satisfactionRating,
      notes: checkinNotes.trim(),
      photoDataUrl: checkinPhoto,
      hasSafetyAlert,
    });

    setCheckinChoices({});
    setCheckinNotes('');
    setCheckinPhoto(undefined);
    setCheckinError(null);
    setSubTab('tracker');
  };

  const latestCheckin = activeReg?.checkins[activeReg.checkins.length - 1] ?? null;

  // Dynamic Personalised Next Steps / Observation derived strictly from actual user inputs
  const personalisedObservation = useMemo(() => {
    if (!activeReg) return null;
    if (!latestCheckin) {
      return {
        tone: 'info' as const,
        headline: 'Starting baseline recorded.',
        body: 'Your starting measurements are saved. Log your first progress check-in whenever you notice changes—or simulate a reminder anytime.',
      };
    }

    if (latestCheckin.hasSafetyAlert) {
      return {
        tone: 'safety' as const,
        headline: "You've reported increased irritation or discomfort.",
        body: 'Consider pausing use, reviewing the product precautions, and seeking advice from a qualified healthcare professional if symptoms persist or are severe.',
      };
    }

    const improvedLabels: string[] = [];
    let unchangedCount = 0;

    latestCheckin.metrics.forEach((latestM) => {
      const baseM = activeReg.baselineMetrics.find((b) => b.metricId === latestM.metricId);
      if (!baseM) return;
      const diff = latestM.value - baseM.value;
      const gotBetter = latestM.lowerIsBetter ? diff < 0 : diff > 0;
      if (gotBetter) {
        improvedLabels.push(latestM.label.toLowerCase());
      } else if (diff === 0) {
        unchangedCount += 1;
      }
    });

    const hasPositiveChoice = latestCheckin.choices.some(
      (c) => c.sentiment === 'improved' || c.sentiment === 'slight'
    );

    if (improvedLabels.length > 0 || hasPositiveChoice) {
      return {
        tone: 'positive' as const,
        headline:
          improvedLabels.length > 0
            ? `You've reported a gradual improvement in ${improvedLabels.slice(0, 2).join(' and ')}.`
            : "You've logged positive comfort progress in your latest check-in.",
        body: 'Keep recording your routine at your own pace. Self-reported logs help you observe patterns over time without rushing.',
      };
    }

    if (unchangedCount === latestCheckin.metrics.length) {
      return {
        tone: 'info' as const,
        headline: 'Your latest check-in shows no noticeable change yet.',
        body: 'Keep recording your experience as you continue your routine, or adjust notes if your usage frequency changes.',
      };
    }

    return {
      tone: 'info' as const,
      headline: 'Your latest experience log is saved.',
      body: 'Continue tracking at your comfort level to compare future check-ins with your starting baseline.',
    };
  }, [activeReg, latestCheckin]);

  // Refill calculator
  const refillEstimate = useMemo(() => {
    if (!activeReg || !activeProduct) return null;
    const daysUsed = computeDaysSince(activeReg.startDate);
    const weeklyRate = usesPerWeek(activeReg.frequency);
    const estimatedUsesSoFar = Math.round((daysUsed / 7) * weeklyRate);
    const totalUses = activeProduct.estimatedUsesPerPack;
    const remainingUses = Math.max(0, totalUses - estimatedUsesSoFar);
    const pctRemaining = Math.max(
      0,
      Math.min(100, Math.round((remainingUses / totalUses) * 100))
    );
    const daysUntilLow = Math.max(0, Math.round((remainingUses / weeklyRate) * 7));
    return { daysUsed, estimatedUsesSoFar, remainingUses, pctRemaining, daysUntilLow };
  }, [activeReg, activeProduct]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1557B0]">
            Be Bodywise · My Journey
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0E2F5C] mt-1">
            Let&apos;s track your progress.
          </h1>
          <p className="text-sm text-[#475569] mt-1 max-w-2xl">
            Record your starting condition, log product-specific check-ins whenever you like, and watch your self-reported metrics update in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {activeReg && (
            <button
              type="button"
              onClick={() => triggerDemoReminder(activeReg.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] whitespace-nowrap cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5 text-[#1557B0]" />
              Simulate Reminder
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowRegisterPanel((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {showRegisterPanel ? 'Close Form' : 'Register a Product'}
          </button>
        </div>
      </div>

      {/* Mascot Guide */}
      <MascotBubble
        mood={personalisedObservation?.tone === 'safety' ? 'empathetic' : 'happy'}
        message={
          showRegisterPanel
            ? 'Pick the Be Bodywise product you are using, set your start date, and record your starting baseline so every future check-in has a clear comparison.'
            : activeReg?.isSampleStarter
            ? 'You are viewing pre-loaded Sample Data for 1% Salicylic Acid Body Wash. Log a check-in, edit it, or click "Register a Product" to track your own routine!'
            : 'Every check-in updates your baseline-to-latest comparison right away. Take your time and log honest notes.'
        }
      />

      {/* Simulated Check-in Reminder Banner */}
      {activeReminders.length > 0 && (
        <div className="rounded-2xl bg-[#F2EFFA] border border-[#D8CEFA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-[#5B4BA6] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-[#5B4BA6]">
                {activeReminders[0].createdAt} (Simulated website reminder — no WhatsApp/SMS/email sent)
              </p>
              <p className="text-sm font-semibold text-[#0F172A] mt-0.5">
                {activeReminders[0].title}
              </p>
              <p className="text-xs text-[#475569] mt-0.5">{activeReminders[0].message}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSelectedRegId(activeReminders[0].registeredId);
                setSubTab('checkin');
                setShowRegisterPanel(false);
              }}
              className="px-4 py-2 rounded-xl bg-[#1557B0] text-white text-xs font-semibold hover:bg-[#0E2F5C] whitespace-nowrap cursor-pointer"
            >
              Log Check-in Now
            </button>
            <button
              type="button"
              onClick={() => dismissReminder(activeReminders[0].id)}
              className="p-2 rounded-lg text-[#475569] hover:bg-white/60 cursor-pointer"
              aria-label="Dismiss reminder"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* A. REGISTER A PRODUCT + STARTING CONDITION */}
      {showRegisterPanel && (
        <div className="rounded-2xl bg-white border border-[#CBD5E1] shadow-xs p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
                Register Your Be Bodywise Product
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Step 1: Product &amp; usage details · Step 2: Record your starting condition.
              </p>
            </div>
            <div className="inline-flex p-1 rounded-xl bg-[#F1F5F9]">
              <button
                type="button"
                onClick={() => setRegMode('manual')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  regMode === 'manual' ? 'bg-white text-[#1557B0] shadow-xs' : 'text-[#475569]'
                }`}
              >
                Select Product
              </button>
              <button
                type="button"
                onClick={() => setRegMode('qr')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  regMode === 'qr' ? 'bg-white text-[#1557B0] shadow-xs' : 'text-[#475569]'
                }`}
              >
                <QrCode className="w-3.5 h-3.5" />
                Enter Pack Code
              </button>
            </div>
          </div>

          {regMode === 'qr' && (
            <div className="rounded-xl bg-[#F6F8FB] border border-[#DCE6F5] p-4 space-y-3">
              <p className="text-xs font-semibold text-[#0E2F5C]">
                Simulated Pack Code Lookup
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  placeholder="Enter demo code (e.g. BB-SA1-700)"
                  className="flex-1 px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white font-mono text-sm"
                />
                <button
                  type="button"
                  onClick={() => handleQrLookup()}
                  className="px-4 py-2 rounded-xl bg-[#1557B0] text-white text-xs font-semibold cursor-pointer"
                >
                  Match Code
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span>Demo codes:</span>
                {['BB-SA1-700', 'BB-UREA-200', 'BB-UA4-50', 'BB-RHS-25', 'BB-FOOT-50'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleQrLookup(c)}
                    className="font-mono px-2 py-1 rounded bg-white border border-[#CBD5E1] text-[#1557B0] cursor-pointer"
                  >
                    {c}
                  </button>
                ))}
              </div>
              {qrStatus && <p className="text-xs font-medium text-[#1557B0]">{qrStatus}</p>}
            </div>
          )}

          <form onSubmit={handleRegisterSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  1. Product you are using
                </label>
                <select
                  value={regProductId}
                  onChange={(e) => {
                    setRegProductId(e.target.value);
                    const found = PRODUCTS.find((p) => p.id === e.target.value);
                    if (found?.concerns[0]) setRegConcern(found.concerns[0]);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  2. Date you started using it
                </label>
                <input
                  type="date"
                  value={regStartDate}
                  onChange={(e) => setRegStartDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  3. Concern you are tracking
                </label>
                <input
                  type="text"
                  value={regConcern}
                  onChange={(e) => setRegConcern(e.target.value)}
                  placeholder="e.g., Body acne, dry heels..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  4. Frequency of usage
                </label>
                <select
                  value={regFrequency}
                  onChange={(e) => setRegFrequency(e.target.value as UsageFrequency)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                >
                  {FREQUENCIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  Purchased from
                </label>
                <select
                  value={regChannel}
                  onChange={(e) => setRegChannel(e.target.value as PurchaseChannel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                >
                  {CHANNELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                  Purchase Date
                </label>
                <input
                  type="date"
                  value={regPurchaseDate}
                  onChange={(e) => setRegPurchaseDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white font-mono text-sm"
                />
              </div>
            </div>

            {/* 5. Starting Condition tailored to selected product type */}
            <div className="rounded-2xl bg-[#F6F8FB] border border-[#DCE6F5] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#1557B0]">
                    5. Record Your Starting Condition ({regTemplate.label})
                  </p>
                  <p className="text-xs text-[#475569]">
                    Questions adjust automatically for {selectedRegProductObj.shortName}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {regTemplate.metrics.map((m) => {
                  const val =
                    baselineValues[m.id] ?? defaultMetricValue(m.min, m.max, m.lowerIsBetter);
                  return (
                    <div
                      key={m.id}
                      className="rounded-xl bg-white border border-[#E2E8F0] p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <label className="text-xs font-semibold text-[#0F172A]">
                          {m.baselinePrompt}
                        </label>
                        <span className="font-mono text-sm font-bold text-[#1557B0] tabular-nums shrink-0">
                          {val}
                          {m.unit === '/5' ? '/5' : ` ${m.unit ?? ''}`}
                        </span>
                      </div>

                      {m.inputType === 'slider_count' ? (
                        <div className="space-y-1">
                          <input
                            type="range"
                            min={m.min}
                            max={m.max}
                            value={val}
                            onChange={(e) =>
                              setBaselineValues((prev) => ({
                                ...prev,
                                [m.id]: Number(e.target.value),
                              }))
                            }
                            className="w-full accent-[#1557B0] cursor-pointer"
                          />
                          <div className="flex justify-between text-[11px] text-[#64748B]">
                            <span>{m.lowHint}</span>
                            <span>{m.highHint}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <div className="grid grid-cols-5 gap-1.5">
                            {[1, 2, 3, 4, 5].map((num) => (
                              <button
                                key={num}
                                type="button"
                                onClick={() =>
                                  setBaselineValues((prev) => ({ ...prev, [m.id]: num }))
                                }
                                className={`py-2 rounded-lg text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                                  val === num
                                    ? 'bg-[#1557B0] border-[#1557B0] text-white'
                                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#1557B0]'
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                          <div className="flex justify-between text-[11px] text-[#64748B]">
                            <span>{m.lowHint}</span>
                            <span>{m.highHint}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0E2F5C] mb-1">
                  Starting notes (optional)
                </label>
                <input
                  type="text"
                  value={baselineNotes}
                  onChange={(e) => setBaselineNotes(e.target.value)}
                  placeholder="e.g., Mainly on upper back, worse after gym workouts..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                />
              </div>
            </div>

            {regError && (
              <p className="text-sm font-medium text-[#B91C1C]" role="alert">
                {regError}
              </p>
            )}

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowRegisterPanel(false)}
                className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#475569] hover:bg-[#F6F8FB] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
              >
                Save Baseline &amp; Start Tracking
              </button>
            </div>
          </form>
        </div>
      )}

      {/* EMPTY STATE */}
      {state.registeredProducts.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-10 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#1557B0] mx-auto" />
          <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
            No products currently tracked
          </h2>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            Register a Be Bodywise product to record your starting condition and track real changes over time.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowRegisterPanel(true)}
              className="px-5 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
            >
              Register a Product
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#0E2F5C] hover:bg-[#F6F8FB] cursor-pointer"
            >
              Restore Sample Data
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT RAIL: Tracked Products Switcher */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#0E2F5C]">
                Tracked Products ({state.registeredProducts.length})
              </p>
              <button
                type="button"
                onClick={resetDemoData}
                className="text-xs font-medium text-[#1557B0] hover:underline cursor-pointer"
              >
                Reset Demo Data
              </button>
            </div>

            {state.registeredProducts.map((reg) => {
              const prod = PRODUCTS.find((p) => p.id === reg.productId);
              if (!prod) return null;
              const isSelected = reg.id === activeReg?.id;
              return (
                <div
                  key={reg.id}
                  className={`rounded-2xl border p-4 transition-all ${
                    isSelected
                      ? 'bg-white border-[#1557B0] ring-2 ring-[#1557B0]/15 shadow-xs'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRegId(reg.id);
                      setEditingReg(false);
                      setConfirmDeleteId(null);
                      setCheckinError(null);
                      setRefillDismissed(false);
                    }}
                    className="w-full text-left flex items-center gap-3.5 cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F7F7F7] border border-[#E2E8F0] shrink-0">
                      <ProductImage
                        src={prod.image}
                        alt={prod.shortName}
                        title={prod.shortName}
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-[#1557B0] truncate">
                        {reg.isSampleStarter ? 'Sample Demo Data' : prod.category} · {reg.channel}
                      </p>
                      <p className="text-sm font-semibold text-[#0F172A] truncate">
                        {prod.shortName}
                      </p>
                      <p className="text-xs text-[#64748B] tabular-nums mt-0.5">
                        {reg.checkins.length} check-in{reg.checkins.length === 1 ? '' : 's'} · {reg.frequency}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* RIGHT WORKSPACE: Active Product Tracker */}
          {activeReg && activeProduct && activeTemplate && (
            <div className="lg:col-span-8 space-y-6">
              {/* Product Banner + Controls + Timeline */}
              <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-[#F7F7F7] border border-[#E2E8F0] overflow-hidden shrink-0 hidden sm:block">
                      <ProductImage
                        src={activeProduct.image}
                        alt={activeProduct.name}
                        title={activeProduct.shortName}
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#1557B0]">
                        {activeReg.isSampleStarter ? 'Sample Data (Editable / Replaceable) · ' : ''}
                        Concern: {activeReg.mainConcern} · Started {activeReg.startDate}
                      </p>
                      <h2 className="font-editorial text-2xl font-bold text-[#0E2F5C] mt-0.5">
                        {activeProduct.name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <a
                          href={activeProduct.buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E2F5C] hover:text-[#1557B0]"
                        >
                          Buy on Be Bodywise
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={startEditingReg}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1557B0] hover:underline cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit Details
                        </button>
                        {confirmDeleteId === activeReg.id ? (
                          <span className="inline-flex items-center gap-2 text-xs">
                            <span className="text-[#B91C1C] font-medium">Remove tracker?</span>
                            <button
                              type="button"
                              onClick={() => {
                                deleteRegisteredProduct(activeReg.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2 py-0.5 rounded bg-[#B91C1C] text-white font-semibold cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[#475569] hover:underline cursor-pointer"
                            >
                              Cancel
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(activeReg.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#B91C1C] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete Product
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Sub-Navigation Tabs */}
                  <div className="inline-flex p-1 rounded-xl bg-[#F1F5F9] shrink-0 self-start">
                    <button
                      type="button"
                      onClick={() => setSubTab('tracker')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        subTab === 'tracker' ? 'bg-white text-[#1557B0] shadow-xs' : 'text-[#475569]'
                      }`}
                    >
                      Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubTab('checkin')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        subTab === 'checkin' ? 'bg-white text-[#1557B0] shadow-xs' : 'text-[#475569]'
                      }`}
                    >
                      + New Check-in
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubTab('passport')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        subTab === 'passport' ? 'bg-white text-[#1557B0] shadow-xs' : 'text-[#475569]'
                      }`}
                    >
                      Product Guide
                    </button>
                  </div>
                </div>

                {/* Inline Edit Form */}
                {editingReg && (
                  <form
                    onSubmit={saveEditReg}
                    className="rounded-xl bg-[#F6F8FB] border border-[#DCE6F5] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E2F5C] mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={editStartDate}
                        onChange={(e) => setEditStartDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E2F5C] mb-1">
                        Concern
                      </label>
                      <input
                        type="text"
                        value={editConcern}
                        onChange={(e) => setEditConcern(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E2F5C] mb-1">
                        Frequency
                      </label>
                      <select
                        value={editFrequency}
                        onChange={(e) => setEditFrequency(e.target.value as UsageFrequency)}
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs"
                      >
                        {FREQUENCIES.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E2F5C] mb-1">
                        Purchase Channel
                      </label>
                      <select
                        value={editChannel}
                        onChange={(e) => setEditChannel(e.target.value as PurchaseChannel)}
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs"
                      >
                        {CHANNELS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-[#0E2F5C] mb-1">
                        Starting Notes
                      </label>
                      <input
                        type="text"
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingReg(false)}
                        className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#475569] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-[#1557B0] text-white text-xs font-semibold cursor-pointer"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                )}

                {/* Visual Timeline: Day 1 -> Week 1 -> Week 2 -> Week 4 */}
                <div className="pt-1">
                  <div className="flex items-center justify-between text-xs text-[#64748B] mb-2">
                    <span>Journey Timeline (Log check-ins anytime—not locked to dates)</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {activeProduct.checkinTimeline.map((label, idx) => {
                      const isDone = idx <= activeReg.checkins.length;
                      const isNext = idx === activeReg.checkins.length + 1;
                      return (
                        <div
                          key={label}
                          className={`rounded-xl border px-3 py-2.5 ${
                            isDone
                              ? 'bg-[#EAF2FF] border-[#93C5FD] text-[#0E2F5C]'
                              : isNext
                              ? 'bg-white border-[#1557B0] text-[#1557B0]'
                              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
                          }`}
                        >
                          <p className="text-xs font-semibold truncate">{label}</p>
                          <p className="text-[11px] mt-0.5">
                            {idx === 0
                              ? 'Baseline saved'
                              : isDone
                              ? 'Completed'
                              : isNext
                              ? 'Available anytime'
                              : 'Upcoming'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Personalised Next Steps / Safety Observation */}
              {personalisedObservation && (
                <div
                  className={`rounded-2xl border p-5 space-y-2 ${
                    personalisedObservation.tone === 'safety'
                      ? 'bg-[#FEF2F2] border-[#FECACA]'
                      : personalisedObservation.tone === 'positive'
                      ? 'bg-[#EAF2FF] border-[#BFDBFE]'
                      : 'bg-[#F6F8FB] border-[#DCE6F5]'
                  }`}
                  role={personalisedObservation.tone === 'safety' ? 'alert' : undefined}
                >
                  <div className="flex items-center gap-2">
                    {personalisedObservation.tone === 'safety' ? (
                      <ShieldAlert className="w-5 h-5 text-[#B91C1C] shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-[#1557B0] shrink-0" />
                    )}
                    <h3
                      className={`text-sm font-bold ${
                        personalisedObservation.tone === 'safety'
                          ? 'text-[#991B1B]'
                          : 'text-[#0E2F5C]'
                      }`}
                    >
                      Personalised Observation · {personalisedObservation.headline}
                    </h3>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      personalisedObservation.tone === 'safety'
                        ? 'text-[#7F1D1D]'
                        : 'text-[#334155]'
                    }`}
                  >
                    {personalisedObservation.body}
                  </p>
                </div>
              )}

              {/* SUB-TAB 1: VISUAL PROGRESS DASHBOARD */}
              {subTab === 'tracker' && (
                <div className="space-y-6">
                  {/* Top Summary Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
                      <p className="text-xs text-[#64748B]">Days Since Start</p>
                      <p className="font-editorial text-2xl font-bold text-[#0E2F5C] tabular-nums mt-1">
                        {computeDaysSince(activeReg.startDate)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
                      <p className="text-xs text-[#64748B]">Check-ins Completed</p>
                      <p className="font-editorial text-2xl font-bold text-[#0E2F5C] tabular-nums mt-1">
                        {activeReg.checkins.length}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
                      <p className="text-xs text-[#64748B]">Usage Frequency</p>
                      <p className="text-sm font-semibold text-[#0F172A] mt-2 truncate">
                        {activeReg.frequency}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
                      <p className="text-xs text-[#64748B]">Latest Satisfaction</p>
                      <p className="font-editorial text-2xl font-bold text-[#1557B0] tabular-nums mt-1">
                        {latestCheckin ? `${latestCheckin.satisfactionRating}/5` : 'Baseline'}
                      </p>
                    </div>
                  </div>

                  {/* Baseline vs Latest Real Input Delta Cards */}
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-editorial text-xl font-bold text-[#0E2F5C]">
                          Starting Condition vs Latest Check-in
                        </h3>
                        <p className="text-xs text-[#64748B]">
                          Values reflect your actual entered numbers and ratings—not estimates.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubTab('checkin')}
                        className="px-4 py-2 rounded-xl bg-[#1557B0] text-white text-xs font-semibold hover:bg-[#0E2F5C] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Log {nextStageLabel}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeReg.baselineMetrics.map((baseM) => {
                        const latestM = latestCheckin?.metrics.find(
                          (m) => m.metricId === baseM.metricId
                        );
                        const currentVal = latestM ? latestM.value : baseM.value;
                        const delta = currentVal - baseM.value;
                        const improved = latestM
                          ? baseM.lowerIsBetter
                            ? delta < 0
                            : delta > 0
                          : false;
                        const worsened = latestM
                          ? baseM.lowerIsBetter
                            ? delta > 0
                            : delta < 0
                          : false;

                        const unitSuffix = baseM.unit === '/5' ? '/5' : baseM.unit ? ` ${baseM.unit}` : '';
                        const basePct = Math.round((baseM.value / baseM.max) * 100);
                        const currPct = Math.round((currentVal / baseM.max) * 100);

                        return (
                          <div
                            key={baseM.metricId}
                            className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#0E2F5C]">
                                {baseM.label}
                              </span>
                              {latestM && delta !== 0 && (
                                <span
                                  className={`text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-md ${
                                    improved
                                      ? 'bg-[#DCFCE7] text-[#166534]'
                                      : worsened
                                      ? 'bg-[#FEE2E2] text-[#991B1B]'
                                      : 'bg-[#E2E8F0] text-[#475569]'
                                  }`}
                                >
                                  {delta > 0 ? `+${delta}` : delta}
                                  {baseM.unit === '/5' ? '' : ` ${baseM.unit ?? ''}`}
                                </span>
                              )}
                            </div>

                            <p className="text-sm font-bold text-[#0F172A] tabular-nums">
                              {baseM.value}
                              {unitSuffix} at baseline{' '}
                              <span className="text-[#1557B0]">
                                → {latestM ? `${currentVal}${unitSuffix} latest` : 'awaiting check-in'}
                              </span>
                            </p>

                            {/* Visual Dual Bar */}
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                                <span className="w-14 shrink-0">Baseline</span>
                                <div className="flex-1 h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                                  <div
                                    className="h-full bg-[#94A3B8] rounded-full"
                                    style={{ width: `${basePct}%` }}
                                  />
                                </div>
                              </div>
                              {latestM && (
                                <div className="flex items-center gap-2 text-[11px] text-[#0E2F5C] font-medium">
                                  <span className="w-14 shrink-0">Latest</span>
                                  <div className="flex-1 h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                                    <div
                                      className="h-full bg-[#1557B0] rounded-full transition-all duration-300"
                                      style={{ width: `${currPct}%` }}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Multi-Checkpoint Visual Chart */}
                  {activeReg.checkins.length > 0 && (
                    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
                      <div>
                        <h3 className="font-editorial text-xl font-bold text-[#0E2F5C]">
                          Progress Across Check-ins
                        </h3>
                        <p className="text-xs text-[#64748B]">
                          Normalized trend of your self-reported metrics from Day 1 through each check-in.
                        </p>
                      </div>

                      <div className="overflow-x-auto">
                        <div className="min-w-[460px] space-y-3">
                          {activeReg.baselineMetrics.slice(0, 3).map((metric, mIdx) => {
                            const points = [
                              { label: 'Day 1', val: metric.value },
                              ...activeReg.checkins.map((c, idx) => ({
                                label: c.stage.split(':')[0] || `C${idx + 1}`,
                                val:
                                  c.metrics.find((cm) => cm.metricId === metric.metricId)
                                    ?.value ?? metric.value,
                              })),
                            ];
                            const colors = ['#1557B0', '#5B4BA6', '#0E7490'];
                            const barColor = colors[mIdx % colors.length];
                            return (
                              <div key={metric.metricId} className="space-y-1.5">
                                <p className="text-xs font-semibold text-[#0F172A]">
                                  {metric.label}
                                </p>
                                <div className="grid grid-flow-col auto-cols-fr gap-2 items-end h-20 bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0]">
                                  {points.map((pt, pIdx) => {
                                    const hPct = Math.max(
                                      15,
                                      Math.round((pt.val / metric.max) * 100)
                                    );
                                    return (
                                      <div
                                        key={`${metric.metricId}-${pIdx}`}
                                        className="flex flex-col items-center justify-end h-full gap-1"
                                      >
                                        <span className="font-mono text-[10px] font-semibold text-[#0E2F5C] tabular-nums">
                                          {pt.val}
                                          {metric.unit === '/5' ? '/5' : ''}
                                        </span>
                                        <div
                                          className="w-full max-w-[44px] rounded-t-md transition-all duration-300"
                                          style={{
                                            height: `${hPct}%`,
                                            backgroundColor: barColor,
                                            opacity: pIdx === points.length - 1 ? 1 : 0.65,
                                          }}
                                        />
                                        <span className="text-[10px] text-[#64748B] truncate max-w-full">
                                          {pt.label}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Previous Check-ins & Notes History */}
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-editorial text-xl font-bold text-[#0E2F5C]">
                        Progress History &amp; Notes
                      </h3>
                      <button
                        type="button"
                        onClick={() => navigate('reviews', { productId: activeProduct.id })}
                        className="text-xs font-semibold text-[#1557B0] hover:underline cursor-pointer"
                      >
                        Share Experience Review →
                      </button>
                    </div>

                    <div className="divide-y divide-[#E2E8F0]">
                      {[...activeReg.checkins].reverse().map((entry) => (
                        <div key={entry.id} className="py-4 first:pt-0 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-bold text-[#0E2F5C]">
                              {entry.stage} ·{' '}
                              <span className="font-mono text-xs font-normal text-[#64748B]">
                                {entry.date}
                              </span>
                            </p>
                            <span className="text-xs font-semibold text-[#1557B0] tabular-nums">
                              Satisfaction: {entry.satisfactionRating}/5
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-3 text-xs text-[#334155] tabular-nums">
                            {entry.metrics.map((m) => (
                              <span
                                key={m.metricId}
                                className="px-2.5 py-1 rounded-lg bg-[#F6F8FB] border border-[#E2E8F0]"
                              >
                                {m.label}:{' '}
                                <strong>
                                  {m.value}
                                  {m.unit === '/5' ? '/5' : ` ${m.unit ?? ''}`}
                                </strong>
                              </span>
                            ))}
                          </div>

                          {entry.choices.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              {entry.choices.map((c) => (
                                <p key={c.questionId} className="text-[#475569]">
                                  <span className="font-medium text-[#0F172A]">{c.prompt}</span>{' '}
                                  <span className="text-[#1557B0] font-semibold">
                                    {c.selectedLabel}
                                  </span>
                                </p>
                              ))}
                            </div>
                          )}

                          {entry.notes && (
                            <p className="text-sm text-[#475569] italic">
                              &ldquo;{entry.notes}&rdquo;
                            </p>
                          )}

                          {entry.photoDataUrl && (
                            <div>
                              <p className="text-[11px] font-medium text-[#64748B] mb-1">
                                Uploaded Progress Photo
                              </p>
                              <img
                                src={entry.photoDataUrl}
                                alt={`Progress check-in ${entry.stage}`}
                                className="w-32 h-32 object-cover rounded-xl border border-[#CBD5E1]"
                              />
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Day 1 Baseline Row */}
                      <div className="py-4 last:pb-0 space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold text-[#0F172A]">
                            Day 1: Starting Baseline ·{' '}
                            <span className="font-mono text-xs font-normal text-[#64748B]">
                              {activeReg.startDate}
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs text-[#334155] tabular-nums">
                          {activeReg.baselineMetrics.map((m) => (
                            <span
                              key={m.metricId}
                              className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                            >
                              {m.label}:{' '}
                              <strong>
                                {m.value}
                                {m.unit === '/5' ? '/5' : ` ${m.unit ?? ''}`}
                              </strong>
                            </span>
                          ))}
                        </div>
                        {activeReg.baselineNotes && (
                          <p className="text-sm text-[#475569] italic">
                            &ldquo;{activeReg.baselineNotes}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 2: PERSONALISED PROGRESS CHECK-IN FORM */}
              {subTab === 'checkin' && (
                <form
                  onSubmit={handleSubmitCheckin}
                  className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-6"
                >
                  <div className="pb-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#1557B0]">
                        {activeTemplate.label}
                      </p>
                      <h3 className="font-editorial text-2xl font-bold text-[#0E2F5C] mt-0.5">
                        Log {nextStageLabel} — {activeProduct.shortName}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#64748B]">
                      +60 demo pts on save
                    </span>
                  </div>

                  {draftHasSafetyFlag && (
                    <div
                      className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 flex items-start gap-3"
                      role="alert"
                    >
                      <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">
                        You selected an answer indicating increased irritation or worsening symptoms. Once saved, we will highlight safety guidance rather than suggesting you continue.
                      </p>
                    </div>
                  )}

                  {/* Sliders & 1-5 Scales (Matching Baseline Core Metrics) */}
                  <div className="space-y-4">
                    <p className="text-xs font-semibold text-[#0E2F5C]">
                      Part 1 · Update Your Tracked Measurements
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeTemplate.metrics.map((m) => {
                        const val = checkinMetricValues[m.id] ?? m.min;
                        const baseVal = activeReg.baselineMetrics.find(
                          (bm) => bm.metricId === m.id
                        )?.value;
                        return (
                          <div
                            key={m.id}
                            className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <label className="text-xs font-semibold text-[#0F172A]">
                                  {m.checkinPrompt}
                                </label>
                                {baseVal !== undefined && (
                                  <p className="text-[11px] text-[#64748B] tabular-nums">
                                    Baseline was: {baseVal}
                                    {m.unit === '/5' ? '/5' : ` ${m.unit ?? ''}`}
                                  </p>
                                )}
                              </div>
                              <span className="font-mono text-sm font-bold text-[#1557B0] tabular-nums shrink-0">
                                {val}
                                {m.unit === '/5' ? '/5' : ` ${m.unit ?? ''}`}
                              </span>
                            </div>

                            {m.inputType === 'slider_count' ? (
                              <div className="space-y-1">
                                <input
                                  type="range"
                                  min={m.min}
                                  max={m.max}
                                  value={val}
                                  onChange={(e) =>
                                    setCheckinMetricValues((prev) => ({
                                      ...prev,
                                      [m.id]: Number(e.target.value),
                                    }))
                                  }
                                  className="w-full accent-[#1557B0] cursor-pointer"
                                />
                                <div className="flex justify-between text-[11px] text-[#64748B]">
                                  <span>{m.lowHint}</span>
                                  <span>{m.highHint}</span>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <div className="grid grid-cols-5 gap-1.5">
                                  {[1, 2, 3, 4, 5].map((num) => (
                                    <button
                                      key={num}
                                      type="button"
                                      onClick={() =>
                                        setCheckinMetricValues((prev) => ({
                                          ...prev,
                                          [m.id]: num,
                                        }))
                                      }
                                      className={`py-2 rounded-lg text-xs font-semibold border transition-colors tabular-nums cursor-pointer ${
                                        val === num
                                          ? 'bg-[#1557B0] border-[#1557B0] text-white'
                                          : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#1557B0]'
                                      }`}
                                    >
                                      {num}
                                    </button>
                                  ))}
                                </div>
                                <div className="flex justify-between text-[11px] text-[#64748B]">
                                  <span>{m.lowHint}</span>
                                  <span>{m.highHint}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Multiple Choice Experience Questions */}
                  <div className="space-y-5">
                    <p className="text-xs font-semibold text-[#0E2F5C]">
                      Part 2 · Product-Specific Experience Questions
                    </p>
                    {activeTemplate.choiceQuestions.map((q, idx) => (
                      <div key={q.id} className="space-y-2">
                        <p className="text-sm font-semibold text-[#0F172A]">
                          {idx + 1}. {q.prompt}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt) => {
                            const selected =
                              checkinChoices[q.id]?.selectedLabel === opt.label;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => {
                                  setCheckinError(null);
                                  setCheckinChoices((prev) => ({
                                    ...prev,
                                    [q.id]: {
                                      questionId: q.id,
                                      prompt: q.prompt,
                                      selectedLabel: opt.label,
                                      sentiment: opt.sentiment,
                                      triggersSafety: opt.triggersSafety,
                                    },
                                  }));
                                }}
                                className={`px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? opt.triggersSafety
                                      ? 'bg-[#B91C1C] border-[#B91C1C] text-white'
                                      : 'bg-[#1557B0] border-[#1557B0] text-white'
                                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A] hover:border-[#1557B0]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Overall Satisfaction Rating */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-[#0F172A]">
                      How satisfied are you with the product so far? ({satisfactionRating}/5)
                    </label>
                    <div className="flex gap-2 max-w-xs">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setSatisfactionRating(n)}
                          className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold tabular-nums cursor-pointer ${
                            satisfactionRating === n
                              ? 'bg-[#1557B0] border-[#1557B0] text-white'
                              : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes + Optional Progress Photo Upload */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                        Personal notes (optional)
                      </label>
                      <textarea
                        rows={3}
                        value={checkinNotes}
                        onChange={(e) => setCheckinNotes(e.target.value)}
                        placeholder="Note anything helpful about texture, routine changes, or weather..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#0E2F5C] mb-1.5">
                        Upload progress photo (optional, stored locally)
                      </label>
                      <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#94A3B8] bg-[#F8FAFC] p-4 text-center cursor-pointer hover:border-[#1557B0]">
                        <Camera className="w-5 h-5 text-[#1557B0] mb-1" />
                        <span className="text-xs font-medium text-[#0F172A]">
                          {checkinPhoto ? 'Change photo' : 'Choose photo from device'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>
                      {checkinPhoto && (
                        <div className="mt-2 flex items-center gap-3">
                          <img
                            src={checkinPhoto}
                            alt="Selected progress preview"
                            className="w-14 h-14 rounded-lg object-cover border border-[#CBD5E1]"
                          />
                          <button
                            type="button"
                            onClick={() => setCheckinPhoto(undefined)}
                            className="text-xs text-[#B91C1C] hover:underline cursor-pointer"
                          >
                            Remove photo
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {checkinError && (
                    <p className="text-sm font-medium text-[#B91C1C]" role="alert">
                      {checkinError}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setSubTab('tracker')}
                      className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] text-sm font-medium text-[#475569] hover:bg-[#F6F8FB] cursor-pointer"
                    >
                      Back to Dashboard
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0E2F5C] cursor-pointer"
                    >
                      Save Check-in &amp; Update Charts
                    </button>
                  </div>
                </form>
              )}

              {/* SUB-TAB 3: PRODUCT GUIDE & SMART REFILL */}
              {subTab === 'passport' && (
                <div className="space-y-6">
                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-6">
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                      <div className="flex items-center gap-3">
                        <FileBadge className="w-6 h-6 text-[#1557B0]" />
                        <div>
                          <h3 className="font-editorial text-2xl font-bold text-[#0E2F5C]">
                            Product Guide &amp; Passport
                          </h3>
                          <p className="text-xs text-[#64748B]">
                            Pack Code <span className="font-mono">{activeProduct.qrCodeDemo}</span> · Purchased via {activeReg.channel}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#475569] tabular-nums">
                        {activeProduct.sizeLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#1557B0]">Usage Instructions</p>
                        <p className="text-[#0F172A] leading-relaxed">
                          {activeProduct.usageInstructions}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#B45309]">Precautions</p>
                        <p className="text-[#0F172A] leading-relaxed">
                          {activeProduct.precautions}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                      <p className="text-xs font-semibold text-[#0E2F5C]">
                        Key Actives &amp; Purpose
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeProduct.ingredients.map((ing) => (
                          <div
                            key={ing.name}
                            className="rounded-xl bg-[#F6F8FB] border border-[#DCE6F5] p-4 space-y-1"
                          >
                            <p className="text-sm font-semibold text-[#0E2F5C]">{ing.name}</p>
                            <p className="text-xs font-mono text-[#1557B0]">
                              {ing.concentrationLabel}
                            </p>
                            <p className="text-xs text-[#475569] leading-relaxed pt-1">
                              {ing.purpose}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {refillEstimate && (
                    <div className="rounded-2xl bg-[#F6F8FB] border border-[#DCE6F5] p-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <RefreshCw className="w-5 h-5 text-[#1557B0]" />
                          <div>
                            <h3 className="font-editorial text-xl font-bold text-[#0E2F5C]">
                              Smart Refill Estimate
                            </h3>
                            <p className="text-xs text-[#475569]">
                              Estimated from {activeProduct.sizeLabel} pack and {activeReg.frequency.toLowerCase()} usage.
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-sm font-bold text-[#1557B0] tabular-nums">
                          ~{refillEstimate.pctRemaining}% left
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-white overflow-hidden border border-[#DCE6F5]">
                        <div
                          className="h-full bg-[#1557B0]"
                          style={{ width: `${refillEstimate.pctRemaining}%` }}
                        />
                      </div>

                      <p className="text-sm text-[#0F172A] tabular-nums">
                        Used for <strong>{refillEstimate.daysUsed} days</strong> (~{refillEstimate.estimatedUsesSoFar} of {activeProduct.estimatedUsesPerPack} estimated uses). Approx. {refillEstimate.daysUntilLow} days remaining.
                      </p>

                      {!activeReg.refillConfirmed && !refillDismissed ? (
                        <div className="pt-1 flex flex-wrap items-center gap-3">
                          <span className="text-xs font-medium text-[#475569]">
                            Do you need a refill yet?
                          </span>
                          <button
                            type="button"
                            onClick={() => confirmRefill(activeReg.id)}
                            className="px-4 py-2 rounded-lg bg-[#1557B0] text-white text-xs font-semibold cursor-pointer"
                          >
                            Yes, remind me to restock
                          </button>
                          <button
                            type="button"
                            onClick={() => setRefillDismissed(true)}
                            className="px-4 py-2 rounded-lg bg-white border border-[#CBD5E1] text-xs font-medium text-[#0F172A] cursor-pointer"
                          >
                            Not yet
                          </button>
                          <a
                            href={activeProduct.buyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E2F5C] text-white text-xs font-semibold hover:bg-[#1557B0]"
                          >
                            Buy Refill on Be Bodywise
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ) : activeReg.refillConfirmed ? (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs font-medium text-[#1557B0]">
                            Refill noted (Prototype reminder only — visit Be Bodywise to purchase).
                          </p>
                          <a
                            href={activeProduct.buyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E2F5C] text-white text-xs font-semibold hover:bg-[#1557B0]"
                          >
                            Buy on Be Bodywise
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ) : (
                        <p className="text-xs text-[#64748B]">
                          Refill prompt snoozed.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
