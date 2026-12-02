import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppView,
  CheckinEntry,
  DemoReminder,
  DiscoveryProfile,
  LabFeedback,
  MascotMood,
  PointsActivity,
  ProductPoll,
  ProductReview,
  RedeemedReward,
  RegisteredProduct,
  TestingApplication,
} from '../types';
import {
  INITIAL_FEEDBACK,
  INITIAL_POINTS_LEDGER,
  INITIAL_POLLS,
  INITIAL_REGISTERED_PRODUCTS,
  INITIAL_REVIEWS,
} from '../data/sampleData';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'be_bodywise_state_v2';

interface PersistedState {
  profile: DiscoveryProfile | null;
  registeredProducts: RegisteredProduct[];
  points: number;
  pointsLedger: PointsActivity[];
  redeemedRewards: RedeemedReward[];
  polls: ProductPoll[];
  userPollVotes: Record<string, string>;
  testingApplications: TestingApplication[];
  feedbackSubmissions: LabFeedback[];
  reviews: ProductReview[];
  reminders: DemoReminder[];
  compareProductIds: string[];
}

const getDefaultReminders = (): DemoReminder[] => [
  {
    id: 'rem-sample-1',
    productId: 'salicylic-body-wash',
    registeredId: 'reg-sample-salicylic',
    title: 'Week 2 check-in ready (Sample Reminder)',
    message:
      'Simulated reminder based on your 1% Salicylic Acid Body Wash start date. Log a check-in whenever you are ready.',
    dueStage: 'Week 2: Check-in',
    createdAt: 'Simulated Reminder · Demo',
    dismissed: false,
  },
];

const getInitialState = (): PersistedState => ({
  profile: null,
  registeredProducts: INITIAL_REGISTERED_PRODUCTS,
  points: 110,
  pointsLedger: INITIAL_POINTS_LEDGER,
  redeemedRewards: [],
  polls: INITIAL_POLLS,
  userPollVotes: {},
  testingApplications: [],
  feedbackSubmissions: INITIAL_FEEDBACK,
  reviews: INITIAL_REVIEWS,
  reminders: getDefaultReminders(),
  compareProductIds: ['salicylic-body-wash', 'urea-body-lotion'],
});

interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

interface AppContextValue {
  activeView: AppView;
  navigate: (view: AppView, opts?: { productId?: string }) => void;
  focusedProductId: string | null;
  setFocusedProductId: (id: string | null) => void;
  mascotMood: MascotMood;
  setMascotMood: (mood: MascotMood) => void;
  state: PersistedState;
  saveProfile: (profile: DiscoveryProfile) => void;
  registerProduct: (reg: Omit<RegisteredProduct, 'id' | 'checkins'>) => RegisteredProduct;
  updateRegisteredProduct: (
    registeredId: string,
    updates: Partial<
      Pick<
        RegisteredProduct,
        'channel' | 'purchaseDate' | 'startDate' | 'mainConcern' | 'frequency' | 'baselineNotes'
      >
    >
  ) => void;
  deleteRegisteredProduct: (registeredId: string) => void;
  addCheckin: (registeredId: string, checkin: Omit<CheckinEntry, 'id'>) => void;
  confirmRefill: (registeredId: string) => void;
  triggerDemoReminder: (registeredId: string) => void;
  dismissReminder: (reminderId: string) => void;
  votePoll: (pollId: string, optionId: string) => void;
  submitTestingApplication: (app: Omit<TestingApplication, 'id' | 'submittedAt'>) => void;
  submitLabFeedback: (fb: Omit<LabFeedback, 'id' | 'submittedAt'>) => void;
  submitReview: (rev: Omit<ProductReview, 'id' | 'createdAt' | 'isSampleDemo' | 'authorLabel'>) => void;
  redeemReward: (rewardId: string, title: string, cost: number, codePrefix: string) => boolean;
  referFriendDemo: () => void;
  toggleCompareProduct: (productId: string) => void;
  setComparePair: (ids: string[]) => void;
  resetDemoData: () => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [focusedProductId, setFocusedProductId] = useState<string | null>(null);
  const [mascotMood, setMascotMood] = useState<MascotMood>('welcoming');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...getInitialState(), ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return getInitialState();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const showToast = (text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = String(Date.now());
    setToast({ id, text, tone });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4200);
  };

  const navigate = (view: AppView, opts?: { productId?: string }) => {
    if (opts?.productId) {
      setFocusedProductId(opts.productId);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const awardPoints = (
    prev: PersistedState,
    action: string,
    pointsDelta: number
  ): Pick<PersistedState, 'points' | 'pointsLedger'> => {
    const entry: PointsActivity = {
      id: `pts-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      action,
      points: pointsDelta,
      date: new Date().toISOString().slice(0, 10),
    };
    return {
      points: Math.max(0, prev.points + pointsDelta),
      pointsLedger: [entry, ...prev.pointsLedger],
    };
  };

  const saveProfile = (profile: DiscoveryProfile) => {
    setState((prev) => {
      const alreadyHad = Boolean(prev.profile);
      const ptsUpdate = alreadyHad
        ? { points: prev.points, pointsLedger: prev.pointsLedger }
        : awardPoints(prev, 'Saved Personal Care Profile', 40);
      return { ...prev, profile, ...ptsUpdate };
    });
    setMascotMood('celebrating');
    showToast(
      state.profile
        ? 'Personal Care Profile updated.'
        : 'Personal Care Profile saved! +40 demo points earned.'
    );
  };

  const registerProduct = (reg: Omit<RegisteredProduct, 'id' | 'checkins'>): RegisteredProduct => {
    const newReg: RegisteredProduct = {
      ...reg,
      id: `reg-${Date.now()}`,
      checkins: [],
      isSampleStarter: false,
    };
    const prodName = PRODUCTS.find((p) => p.id === reg.productId)?.shortName ?? 'Product';
    setState((prev) => {
      const ptsUpdate = awardPoints(prev, `Registered ${prodName} in My Journey`, 50);
      const newReminder: DemoReminder = {
        id: `rem-${Date.now()}`,
        productId: reg.productId,
        registeredId: newReg.id,
        title: `Week 1 check-in scheduled for ${prodName}`,
        message:
          'Simulated check-in reminder based on your start date. You can also log a check-in anytime without waiting.',
        dueStage: 'Week 1: Check-in',
        createdAt: 'Just registered · Demo Reminder',
        dismissed: false,
      };
      return {
        ...prev,
        registeredProducts: [newReg, ...prev.registeredProducts],
        reminders: [newReminder, ...prev.reminders],
        ...ptsUpdate,
      };
    });
    setMascotMood('happy');
    showToast(`${prodName} registered with your starting baseline! +50 demo points earned.`);
    return newReg;
  };

  const updateRegisteredProduct = (
    registeredId: string,
    updates: Partial<
      Pick<
        RegisteredProduct,
        'channel' | 'purchaseDate' | 'startDate' | 'mainConcern' | 'frequency' | 'baselineNotes'
      >
    >
  ) => {
    setState((prev) => ({
      ...prev,
      registeredProducts: prev.registeredProducts.map((r) =>
        r.id === registeredId ? { ...r, ...updates, isSampleStarter: false } : r
      ),
    }));
    showToast('Product tracking details updated.');
  };

  const deleteRegisteredProduct = (registeredId: string) => {
    setState((prev) => ({
      ...prev,
      registeredProducts: prev.registeredProducts.filter((r) => r.id !== registeredId),
      reminders: prev.reminders.filter((rem) => rem.registeredId !== registeredId),
    }));
    showToast('Product removed from your tracking dashboard.', 'info');
  };

  const addCheckin = (registeredId: string, checkin: Omit<CheckinEntry, 'id'>) => {
    const newEntry: CheckinEntry = {
      ...checkin,
      id: `chk-${Date.now()}`,
    };
    setState((prev) => {
      const target = prev.registeredProducts.find((r) => r.id === registeredId);
      const prod = PRODUCTS.find((p) => p.id === target?.productId);
      const updated = prev.registeredProducts.map((r) =>
        r.id === registeredId
          ? { ...r, isSampleStarter: false, checkins: [...r.checkins, newEntry] }
          : r
      );
      const nextIndex = (target?.checkins.length ?? 0) + 2;
      const nextStageName =
        prod?.checkinTimeline[nextIndex] ?? `Follow-up #${(target?.checkins.length ?? 0) + 2}`;
      const cleanedReminders = prev.reminders.map((rem) =>
        rem.registeredId === registeredId ? { ...rem, dismissed: true } : rem
      );
      const ptsUpdate = awardPoints(
        prev,
        `Logged ${checkin.stage} for ${prod?.shortName ?? 'Product'}`,
        60
      );
      return {
        ...prev,
        registeredProducts: updated,
        ...ptsUpdate,
        reminders: checkin.hasSafetyAlert
          ? cleanedReminders
          : [
              {
                id: `rem-next-${Date.now()}`,
                productId: target?.productId ?? '',
                registeredId,
                title: `Upcoming: ${nextStageName} (Simulated)`,
                message: `Reminder scheduled based on your ${prod?.shortName ?? 'product'} routine. Log whenever you notice changes.`,
                dueStage: nextStageName,
                createdAt: 'Upcoming · Demo Reminder',
                dismissed: false,
              },
              ...cleanedReminders,
            ],
      };
    });
    if (checkin.hasSafetyAlert) {
      setMascotMood('empathetic');
      showToast('Check-in recorded. Please review the safety guidance shown.', 'warning');
    } else {
      setMascotMood('celebrating');
      showToast(`${checkin.stage} saved and dashboard updated! +60 demo points earned.`);
    }
  };

  const confirmRefill = (registeredId: string) => {
    setState((prev) => ({
      ...prev,
      registeredProducts: prev.registeredProducts.map((r) =>
        r.id === registeredId ? { ...r, refillConfirmed: true } : r
      ),
    }));
    showToast('Refill check confirmed.', 'info');
  };

  const triggerDemoReminder = (registeredId: string) => {
    const reg = state.registeredProducts.find((r) => r.id === registeredId);
    if (!reg) return;
    const prod = PRODUCTS.find((p) => p.id === reg.productId);
    if (!prod) return;
    const nextStage =
      prod.checkinTimeline[reg.checkins.length + 1] ?? `Check-in #${reg.checkins.length + 1}`;
    const reminder: DemoReminder = {
      id: `rem-sim-${Date.now()}`,
      productId: prod.id,
      registeredId: reg.id,
      title: `Time for your ${nextStage} (${prod.shortName})`,
      message: `Simulated website reminder based on your start date (${reg.startDate}). Not a real WhatsApp, SMS, or email notification.`,
      dueStage: nextStage,
      createdAt: 'Simulated Now · Demo Reminder',
      dismissed: false,
    };
    setState((prev) => ({
      ...prev,
      reminders: [reminder, ...prev.reminders],
    }));
    showToast(`Simulated reminder created for ${nextStage}.`, 'info');
  };

  const dismissReminder = (reminderId: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((r) => (r.id === reminderId ? { ...r, dismissed: true } : r)),
    }));
  };

  const votePoll = (pollId: string, optionId: string) => {
    setState((prev) => {
      const previousVote = prev.userPollVotes[pollId];
      const updatedPolls = prev.polls.map((poll) => {
        if (poll.id !== pollId) return poll;
        return {
          ...poll,
          options: poll.options.map((opt) => {
            let votes = opt.votes;
            if (opt.id === previousVote) votes = Math.max(0, votes - 1);
            if (opt.id === optionId) votes += 1;
            return { ...opt, votes };
          }),
        };
      });
      const ptsUpdate = previousVote
        ? { points: prev.points, pointsLedger: prev.pointsLedger }
        : awardPoints(prev, 'Voted in Be Bodywise Lab poll', 25);
      return {
        ...prev,
        polls: updatedPolls,
        userPollVotes: { ...prev.userPollVotes, [pollId]: optionId },
        ...ptsUpdate,
      };
    });
    setMascotMood('happy');
    showToast(
      state.userPollVotes[pollId]
        ? 'Your poll vote has been updated.'
        : 'Vote counted! +25 demo points earned.'
    );
  };

  const submitTestingApplication = (app: Omit<TestingApplication, 'id' | 'submittedAt'>) => {
    const newApp: TestingApplication = {
      ...app,
      id: `test-${Date.now()}`,
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const ptsUpdate = awardPoints(prev, `Applied to test ${app.productToTest}`, 50);
      return {
        ...prev,
        testingApplications: [newApp, ...prev.testingApplications],
        ...ptsUpdate,
      };
    });
    setMascotMood('celebrating');
    showToast('Testing application saved (demo)! +50 demo points earned.');
  };

  const submitLabFeedback = (fb: Omit<LabFeedback, 'id' | 'submittedAt'>) => {
    const newFb: LabFeedback = {
      ...fb,
      id: `fb-${Date.now()}`,
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const ptsUpdate = awardPoints(prev, `Submitted ${fb.category.toLowerCase()} in Lab`, 40);
      return {
        ...prev,
        feedbackSubmissions: [newFb, ...prev.feedbackSubmissions],
        ...ptsUpdate,
      };
    });
    setMascotMood('happy');
    showToast('Feedback submitted! +40 demo points earned.');
  };

  const submitReview = (
    rev: Omit<ProductReview, 'id' | 'createdAt' | 'isSampleDemo' | 'authorLabel'>
  ) => {
    const newRev: ProductReview = {
      ...rev,
      id: `rev-${Date.now()}`,
      authorLabel: 'You · Be Bodywise Member (Local)',
      isSampleDemo: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const prod = PRODUCTS.find((p) => p.id === rev.productId);
    setState((prev) => {
      const ptsUpdate = awardPoints(
        prev,
        `Shared experience review for ${prod?.shortName ?? 'product'}`,
        45
      );
      return {
        ...prev,
        reviews: [newRev, ...prev.reviews],
        ...ptsUpdate,
      };
    });
    setMascotMood('happy');
    showToast('Review added! +45 demo points earned.');
  };

  const redeemReward = (
    rewardId: string,
    title: string,
    cost: number,
    codePrefix: string
  ): boolean => {
    if (state.points < cost) {
      showToast(`You need ${cost - state.points} more demo points for this reward.`, 'warning');
      return false;
    }
    const simCode = `${codePrefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}-DEMO`;
    const redeemed: RedeemedReward = {
      id: `red-${Date.now()}`,
      rewardId,
      title,
      cost,
      code: simCode,
      redeemedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const ptsUpdate = awardPoints(prev, `Redeemed: ${title} (Simulated)`, -cost);
      return {
        ...prev,
        redeemedRewards: [redeemed, ...prev.redeemedRewards],
        ...ptsUpdate,
      };
    });
    setMascotMood('celebrating');
    showToast(`Simulated reward code generated: ${simCode}`);
    return true;
  };

  const referFriendDemo = () => {
    setState((prev) => ({
      ...prev,
      ...awardPoints(prev, 'Referred a friend to Be Bodywise (Simulated)', 75),
    }));
    setMascotMood('celebrating');
    showToast('Friend referral simulated! +75 demo points added.');
  };

  const toggleCompareProduct = (productId: string) => {
    setState((prev) => {
      const exists = prev.compareProductIds.includes(productId);
      if (exists) {
        if (prev.compareProductIds.length <= 1) return prev;
        return {
          ...prev,
          compareProductIds: prev.compareProductIds.filter((id) => id !== productId),
        };
      }
      const next = [...prev.compareProductIds, productId].slice(-3);
      return { ...prev, compareProductIds: next };
    });
  };

  const setComparePair = (ids: string[]) => {
    setState((prev) => ({ ...prev, compareProductIds: ids.slice(0, 3) }));
  };

  const resetDemoData = () => {
    const fresh = getInitialState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    setMascotMood('welcoming');
    showToast('Demo data reset to initial sample state.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        navigate,
        focusedProductId,
        setFocusedProductId,
        mascotMood,
        setMascotMood,
        state,
        saveProfile,
        registerProduct,
        updateRegisteredProduct,
        deleteRegisteredProduct,
        addCheckin,
        confirmRefill,
        triggerDemoReminder,
        dismissReminder,
        votePoll,
        submitTestingApplication,
        submitLabFeedback,
        submitReview,
        redeemReward,
        referFriendDemo,
        toggleCompareProduct,
        setComparePair,
        resetDemoData,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
