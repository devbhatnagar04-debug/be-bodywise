import {
  LabFeedback,
  PointsActivity,
  ProductPoll,
  ProductReview,
  RegisteredProduct,
  RewardItem,
  RoadmapItem,
} from '../types';

export const INITIAL_POLLS: ProductPoll[] = [
  {
    id: 'poll-lotion-texture',
    question: 'What kind of body lotion would you prefer next from Be Bodywise?',
    description:
      'Help our team prioritise the texture of our upcoming everyday body hydrator.',
    isDemoData: true,
    options: [
      { id: 'opt-gel-lotion', label: 'Lightweight gel lotion', votes: 148 },
      { id: 'opt-rich-cream', label: 'Rich moisturising cream', votes: 92 },
      { id: 'opt-body-serum', label: 'Fast-absorbing body serum', votes: 134 },
      { id: 'opt-fragrance-free', label: 'Fragrance-free lotion', votes: 116 },
    ],
  },
  {
    id: 'poll-refill-format',
    question: 'Which sustainable refill format fits your Be Bodywise routine best?',
    description:
      'We are exploring ways to reduce single-use plastic once you finish your first bottle.',
    isDemoData: true,
    options: [
      { id: 'opt-pouch', label: 'Spout refill pouch (500 ml)', votes: 204 },
      { id: 'opt-aluminium', label: 'Recyclable aluminium refill bottle', votes: 162 },
      { id: 'opt-concentrate', label: 'Waterless dissolvable concentrate', votes: 89 },
    ],
  },
];

export const INITIAL_ROADMAP: RoadmapItem[] = [
  {
    id: 'rm-1',
    title: 'Fragrance-Free Sensitive Body Wash',
    customerRequestSummary:
      'Community members asked for an exfoliating cleanser gentle enough for fragrance-sensitive skin.',
    status: 'In development',
    category: 'Body care · Demo Example',
    votesCount: 428,
  },
  {
    id: 'rm-2',
    title: 'Precision Comb-Tip Scalp Applicator',
    customerRequestSummary:
      'Users tracking Rosemary Hair Growth Serum Roll-On suggested an angled applicator for thicker hair.',
    status: 'Researching',
    category: 'Hair care · Demo Example',
    votesCount: 315,
  },
  {
    id: 'rm-3',
    title: 'Soothing Post-Shave Underarm Mist',
    customerRequestSummary:
      'Feedback highlighted the need for a gentle calming mist on days right after shaving before AHA roll-on.',
    status: 'Under consideration',
    category: 'Underarm care · Demo Example',
    votesCount: 241,
  },
  {
    id: 'rm-4',
    title: '100 ml Travel-Size 1% Salicylic Acid Body Wash',
    customerRequestSummary:
      'Travellers requested compact carry-on sizes so daily shower routines stay consistent away from home.',
    status: 'Launched',
    category: 'Packaging · Demo Example',
    votesCount: 512,
  },
];

export const INITIAL_REWARDS: RewardItem[] = [
  {
    id: 'rew-discount-15',
    title: '15% Member Appreciation Code',
    description: 'Simulated store voucher usable on your next routine refill.',
    cost: 100,
    category: 'Discount',
    simulatedCodePrefix: 'BB15',
  },
  {
    id: 'rew-sample-kit',
    title: 'Mini Texture Discovery Trio',
    description: 'Simulated sample kit featuring mini gel, lotion, and roll-on textures.',
    cost: 180,
    category: 'Sample',
    simulatedCodePrefix: 'TRIO',
  },
  {
    id: 'rew-early-access',
    title: 'Be Bodywise Lab Early Access Pass',
    description: 'Simulated priority invitation to preview upcoming community-voted launches.',
    cost: 220,
    category: 'Early Access',
    simulatedCodePrefix: 'BBLAB',
  },
  {
    id: 'rew-bundle',
    title: 'Smooth-Skin Routine Bundle Perk',
    description: 'Simulated 25% off bundle privilege for Body Wash + Body Lotion pairing.',
    cost: 300,
    category: 'Bundle',
    simulatedCodePrefix: 'DUO25',
  },
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productId: 'salicylic-body-wash',
    authorLabel: 'Ananya K. · Sample Demo Review',
    isSampleDemo: true,
    concern: 'Acne and breakouts',
    durationOfUse: '1–2 months',
    skinOrHairType: 'Combination body skin',
    textureExperience: 'Blue gel lathers smoothly and rinses completely clean with no film.',
    applicationExperience: 'Used in evening showers over shoulders and back, paired with light moisturiser.',
    outcomeSummary: 'Reported fewer new breakouts and calmer bumps around week 3.',
    sentiment: 'Positive',
    wouldPurchaseAgain: true,
    createdAt: '2026-11-12',
  },
  {
    id: 'rev-2',
    productId: 'urea-body-lotion',
    authorLabel: 'Rhea M. · Sample Demo Review',
    isSampleDemo: true,
    concern: 'Dryness & flaky skin',
    durationOfUse: '2–4 weeks',
    skinOrHairType: 'Very dry skin',
    textureExperience: 'Nourishing cream lotion that sinks in faster when applied on damp skin.',
    applicationExperience: 'Easy pump bottle; elbows and shins stayed comfortable all day.',
    outcomeSummary: 'Flakiness eased noticeably within two weeks of consistent use.',
    sentiment: 'Positive',
    wouldPurchaseAgain: true,
    createdAt: '2026-11-18',
  },
  {
    id: 'rev-3',
    productId: 'rollon-4-aha-bha',
    authorLabel: 'Meera S. · Sample Demo Review',
    isSampleDemo: true,
    concern: 'Body odour',
    durationOfUse: '2–4 weeks',
    skinOrHairType: 'Sensitive skin',
    textureExperience: 'Lightweight roll-on that dries cleanly without residue.',
    applicationExperience: 'Stung slightly once when applied right after shaving; comfortable when waiting 24 hours.',
    outcomeSummary: 'Good all-day odour freshness and comfortable gentle feel.',
    sentiment: 'Mixed',
    wouldPurchaseAgain: true,
    createdAt: '2026-11-20',
  },
  {
    id: 'rev-4',
    productId: 'rosemary-hair-serum',
    authorLabel: 'Divya P. · Sample Demo Review',
    isSampleDemo: true,
    concern: 'Hair fall',
    durationOfUse: '1–2 months',
    skinOrHairType: 'Oily scalp',
    textureExperience: 'Clean roll-on application right along partings; roots stay non-greasy.',
    applicationExperience: 'Easy mess-free rollerball; mild rosemary herbal note.',
    outcomeSummary: 'Scalp felt balanced and combing felt calmer after consistent nightly use.',
    sentiment: 'Positive',
    wouldPurchaseAgain: true,
    createdAt: '2026-11-24',
  },
];

export const INITIAL_REGISTERED_PRODUCTS: RegisteredProduct[] = [
  {
    id: 'reg-sample-salicylic',
    productId: 'salicylic-body-wash',
    channel: 'Amazon',
    purchaseDate: '2026-11-16',
    startDate: '2026-11-18',
    mainConcern: 'Acne and breakouts',
    frequency: 'Once daily',
    isSampleStarter: true,
    baselineNotes: 'Sample starter entry: Starting with ~12 visible bumps on upper back and shoulders.',
    baselineMetrics: [
      { metricId: 'spots', label: 'Acne spots / bumps', value: 12, max: 35, unit: 'spots', lowerIsBetter: true },
      { metricId: 'redness', label: 'Redness', value: 4, max: 5, unit: '/5', lowerIsBetter: true },
      { metricId: 'texture', label: 'Skin texture', value: 2, max: 5, unit: '/5', lowerIsBetter: false },
      { metricId: 'irritation', label: 'Irritation', value: 1, max: 5, unit: '/5', lowerIsBetter: true },
    ],
    checkins: [
      {
        id: 'chk-sample-w1',
        stage: 'Week 1: Check-in',
        date: '2026-11-25',
        satisfactionRating: 4,
        notes: 'Sample demo log: Redness looks calmer after showers; keeping up daily use.',
        hasSafetyAlert: false,
        metrics: [
          { metricId: 'spots', label: 'Acne spots / bumps', value: 8, max: 35, unit: 'spots', lowerIsBetter: true },
          { metricId: 'redness', label: 'Redness', value: 2, max: 5, unit: '/5', lowerIsBetter: true },
          { metricId: 'texture', label: 'Skin texture', value: 3, max: 5, unit: '/5', lowerIsBetter: false },
          { metricId: 'irritation', label: 'Irritation', value: 1, max: 5, unit: '/5', lowerIsBetter: true },
        ],
        choices: [
          {
            questionId: 'bw-acne-change',
            prompt: 'Have you noticed a change in body acne or bumps?',
            selectedLabel: 'Improved slightly',
            sentiment: 'slight',
          },
          {
            questionId: 'bw-oiliness',
            prompt: 'Is your skin feeling less oily or congested after showers?',
            selectedLabel: 'Feels balanced and fresh',
            sentiment: 'improved',
          },
          {
            questionId: 'bw-irritation-check',
            prompt: 'Have you experienced any dryness, itching, or irritation?',
            selectedLabel: 'None — feels completely comfortable',
            sentiment: 'improved',
          },
        ],
      },
    ],
  },
];

export const INITIAL_POINTS_LEDGER: PointsActivity[] = [
  {
    id: 'pts-welcome',
    action: 'Welcome to Be Bodywise (Demo starter balance)',
    points: 50,
    date: '2026-11-18',
  },
  {
    id: 'pts-sample-chk',
    action: 'Sample check-in logged for 1% Salicylic Acid Body Wash',
    points: 60,
    date: '2026-11-25',
  },
];

export const INITIAL_FEEDBACK: LabFeedback[] = [
  {
    id: 'fb-sample-1',
    category: 'Texture preference',
    title: 'Gel-cream hybrid for humid weather',
    details: 'Would love a cooling summer body hydrator that absorbs in under 20 seconds.',
    submittedAt: '2026-11-22',
  },
];

export const DEMO_INSIGHTS_AGGREGATE = {
  totalCheckinsSample: 4820,
  activeTrackersSample: 1640,
  testingApplicantsSample: 389,
  topConcerns: [
    { label: 'Acne and breakouts / body bumps', share: 32 },
    { label: 'Dryness & flaky skin', share: 22 },
    { label: 'Underarm care & pigmentation', share: 20 },
    { label: 'Hair fall & postpartum shedding', share: 17 },
    { label: 'Dry & cracked heels', share: 9 },
  ],
  texturePreferences: [
    { label: 'Gel-based cleansers', share: 34 },
    { label: 'Roll-on convenience', share: 29 },
    { label: 'Cream-based lotions', share: 22 },
    { label: 'Chewable hair gummies', share: 15 },
  ],
  satisfactionTrend: [
    { period: 'Day 1', score: 2.6 },
    { period: 'Week 1', score: 3.4 },
    { period: 'Week 2', score: 3.9 },
    { period: 'Week 4', score: 4.3 },
    { period: 'Week 6+', score: 4.5 },
  ],
  irritationSignals: [
    { product: '1% Salicylic Acid Body Wash', rate: '4.1%', commonNote: 'Mild dryness if used daily without moisturiser' },
    { product: '6% AHA BHA Underarm Roll-On', rate: '5.2%', commonNote: 'Stinging when applied right after shaving' },
    { product: 'Pigmentation Repair Cream', rate: '3.4%', commonNote: 'Mild peeling when paired with daytime sun exposure' },
    { product: '20% Urea Foot Cream Roll-On', rate: '1.9%', commonNote: 'Brief tingle on deep heel cracks' },
  ],
  feedbackCategories: [
    { category: 'Texture & absorption speed', count: 412 },
    { category: 'Roll-on & pump packaging', count: 298 },
    { category: 'Fragrance-free requests', count: 276 },
    { category: 'New product concepts', count: 215 },
    { category: 'Refill & sustainability', count: 184 },
  ],
};
