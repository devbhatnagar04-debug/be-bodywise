export type AppView =
  | 'home'
  | 'discover'
  | 'compare'
  | 'journey'
  | 'lab'
  | 'rewards'
  | 'reviews'
  | 'textures'
  | 'ingredients'
  | 'profile'
  | 'insights';

export type MascotMood =
  | 'welcoming'
  | 'curious'
  | 'happy'
  | 'thinking'
  | 'empathetic'
  | 'celebrating';

export type ConcernOption =
  | 'Acne and breakouts'
  | 'Strawberry skin / body bumps'
  | 'Dryness & flaky skin'
  | 'Uneven skin tone & pigmentation'
  | 'Underarm concerns'
  | 'Body odour'
  | 'Hair fall'
  | 'Hair thinning & strength'
  | 'Postpartum hair fall'
  | 'Dry & cracked heels'
  | 'General skin and hair maintenance'
  | 'Something else';

export type SkinTypeOption =
  | 'Oily'
  | 'Dry'
  | 'Combination'
  | 'Normal'
  | 'Sensitive'
  | 'Not sure';

export type TexturePreference =
  | 'Lightweight and fast-absorbing'
  | 'Gel-based'
  | 'Cream-based'
  | 'Stick / Roll-on convenience'
  | 'Chewable gummies'
  | 'No strong preference';

export type RoutineSimplicity =
  | 'One or two products'
  | 'A simple morning and evening routine'
  | 'A complete personal-care routine'
  | 'I am still exploring';

export type BudgetPreference =
  | 'Under ₹400'
  | '₹400 – ₹650'
  | '₹650 – ₹1,000'
  | 'Flexible / Explore all';

export interface DiscoveryProfile {
  concerns: ConcernOption[];
  skinType: SkinTypeOption;
  texturePreference: TexturePreference;
  routineSimplicity: RoutineSimplicity;
  budgetPreference: BudgetPreference;
  pastExperience: string;
  pastNotes: string;
  savedAt: string;
}

export type ProductCategory = 'Body care' | 'Underarm care' | 'Hair care' | 'Foot care';

export type QuestionnaireType =
  | 'body_wash'
  | 'body_lotion'
  | 'underarm_rollon'
  | 'pigmentation_cream'
  | 'hair_serum'
  | 'hair_gummies'
  | 'foot_cream';

export interface ProductIngredient {
  name: string;
  concentrationLabel: string;
  purpose: string;
  precaution: string;
}

export interface TrackerMetricDefinition {
  id: string;
  label: string;
  shortLabel: string;
  inputType: 'slider_count' | 'scale_5';
  min: number;
  max: number;
  unit?: string; // e.g., 'spots', '/5'
  lowerIsBetter: boolean;
  baselinePrompt: string;
  checkinPrompt: string;
  lowHint: string;
  highHint: string;
}

export interface CheckinChoiceOption {
  label: string;
  sentiment: 'improved' | 'slight' | 'same' | 'worse' | 'irritation';
  triggersSafety?: boolean;
}

export interface CheckinChoiceQuestion {
  id: string;
  prompt: string;
  options: CheckinChoiceOption[];
}

export interface QuestionnaireTemplate {
  type: QuestionnaireType;
  label: string;
  metrics: TrackerMetricDefinition[];
  choiceQuestions: CheckinChoiceQuestion[];
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  questionnaireType: QuestionnaireType;
  price: number;
  priceNote?: string;
  sizeLabel: string;
  image: string;
  buyUrl: string;
  qrCodeDemo: string;
  tagline: string;
  concerns: ConcernOption[];
  suitableSkinTypes: SkinTypeOption[];
  textureCategory: 'Gel-based' | 'Cream-based' | 'Lightweight' | 'Roll-on' | 'Gummy';
  textureSummary: string;
  spreadability: string;
  absorptionSpeed: string;
  finishFeel: string;
  fragrance: string;
  fragranceFree: boolean;
  ingredients: ProductIngredient[];
  usageInstructions: string;
  precautions: string;
  estimatedUsesPerPack: number;
  checkinTimeline: string[];
}

export interface MetricValueEntry {
  metricId: string;
  label: string;
  value: number;
  max: number;
  unit?: string;
  lowerIsBetter: boolean;
}

export interface ChoiceAnswerEntry {
  questionId: string;
  prompt: string;
  selectedLabel: string;
  sentiment: 'improved' | 'slight' | 'same' | 'worse' | 'irritation';
  triggersSafety?: boolean;
}

export interface CheckinEntry {
  id: string;
  stage: string;
  date: string;
  metrics: MetricValueEntry[];
  choices: ChoiceAnswerEntry[];
  satisfactionRating: number; // 1-5
  notes: string;
  photoDataUrl?: string;
  hasSafetyAlert: boolean;
}

export type PurchaseChannel =
  | 'Be Bodywise Website'
  | 'Amazon'
  | 'Nykaa'
  | 'Blinkit'
  | 'Physical Retail Store'
  | 'Other Retailer';

export type UsageFrequency =
  | 'Once daily'
  | 'Twice daily'
  | '3–4 times a week'
  | '1–2 times a week';

export interface RegisteredProduct {
  id: string;
  productId: string;
  channel: PurchaseChannel;
  purchaseDate: string;
  startDate: string;
  mainConcern: string;
  frequency: UsageFrequency;
  baselineMetrics: MetricValueEntry[];
  baselineNotes: string;
  checkins: CheckinEntry[];
  refillConfirmed?: boolean;
  isSampleStarter?: boolean;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface ProductPoll {
  id: string;
  question: string;
  description: string;
  isDemoData: boolean;
  options: PollOption[];
}

export interface TestingApplication {
  id: string;
  productToTest: string;
  concern: string;
  previousExperience: string;
  motivation: string;
  submittedAt: string;
}

export interface LabFeedback {
  id: string;
  category:
    | 'Product suggestion'
    | 'Texture preference'
    | 'Packaging feedback'
    | 'Fragrance preference'
    | 'New product idea';
  title: string;
  details: string;
  submittedAt: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  customerRequestSummary: string;
  status: 'Under consideration' | 'Researching' | 'In development' | 'Launched';
  category: string;
  votesCount: number;
}

export interface PointsActivity {
  id: string;
  action: string;
  points: number;
  date: string;
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  category: 'Discount' | 'Early Access' | 'Sample' | 'Bundle';
  simulatedCodePrefix: string;
}

export interface RedeemedReward {
  id: string;
  rewardId: string;
  title: string;
  cost: number;
  code: string;
  redeemedAt: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorLabel: string;
  isSampleDemo: boolean;
  concern: string;
  durationOfUse: 'Less than 2 weeks' | '2–4 weeks' | '1–2 months' | '3+ months';
  skinOrHairType: string;
  textureExperience: string;
  applicationExperience: string;
  outcomeSummary: string;
  sentiment: 'Positive' | 'Mixed' | 'Negative';
  wouldPurchaseAgain: boolean;
  createdAt: string;
}

export interface DemoReminder {
  id: string;
  productId: string;
  registeredId: string;
  title: string;
  message: string;
  dueStage: string;
  createdAt: string;
  dismissed: boolean;
}
