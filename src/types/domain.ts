export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ContentType = 'book_summary' | 'course';
export type PublicationStatus = 'published' | 'draft' | 'archived';
export type AudioTrackType = 'english' | 'bilingual';

export interface Chapter {
  id: string;
  number: number;
  title: string;
  durationMinutes: number;
  englishTranscript: string;
  bilingualTeachingNotes: {
    summaryFa: string;
    keyExpressions: {
      phrase: string;
      meaningFa: string;
      example: string;
    }[];
    scriptEnFa: string;
  };
}

export interface ExerciseQuestion {
  id: string;
  type: 'multiple_choice' | 'vocabulary' | 'true_false';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  explanationFa?: string;
}

export interface ContentItem {
  id: string;
  slug: string;
  contentType: ContentType;
  title: string;
  author: string;
  category: string;
  level: CefrLevel;
  description: string;
  coverGradient: [string, string];
  coverAccent: string;
  coverBadge?: string;
  coverUrl?: string;
  hasAudio: boolean;
  hasEbook: boolean;
  hasBilingualTeaching: boolean;
  hasExercises: boolean;
  audioDuration: string;
  audioDurationSeconds: number;
  bilingualDuration: string;
  bilingualDurationSeconds: number;
  readingMinutes: number;
  pages: number;
  chaptersCount: number;
  audioUrl?: string;
  bilingualAudioUrl?: string;
  isFreePreview: boolean;
  isFeatured: boolean;
  status: PublicationStatus;
  readersCount: number;
  rating: number;
  createdAt: string;
  chapters: Chapter[];
  exercises: ExerciseQuestion[];
}

export interface Learner {
  id: string;
  name: string;
  phone: string;
  email: string;
  plan: 'Annual Pass' | 'Monthly' | '7-Day Trial' | 'Free';
  status: 'active' | 'inactive';
  level: CefrLevel;
  streakDays: number;
  minutesThisWeek: number;
  booksCompleted: number;
  joinedAt: string;
  lastActiveAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  billingCycle: 'monthly' | 'quarterly' | 'annual';
  priceToman: number;
  originalPriceToman?: number;
  durationDays: number;
  badge?: string;
  features: string[];
  active: boolean;
}

export interface Transaction {
  id: string;
  learnerName: string;
  planName: string;
  amountToman: number;
  gateway: 'ZarinPal' | 'IDPay' | 'Shetab Direct';
  refId: string;
  status: 'verified' | 'pending' | 'failed';
  createdAt: string;
}

export interface PlatformSettings {
  platformName: string;
  domain: string;
  freeTrialDays: number;
  paymentGateway: 'ZarinPal' | 'IDPay' | 'Zibal';
  merchantId: string;
  callbackUrl: string;
  smsProvider: 'Kavenegar' | 'SMS.ir' | 'Melipayamak';
  smsOtpEnabled: boolean;
  googleOAuthEnabled: boolean;
  dictionaryProvider: 'Free Dictionary API + Learningo FA';
  maintenanceMode: boolean;
}

export interface BookProgress {
  bookId: string;
  audioPercent: number;
  audioPositionSeconds: number;
  transcriptPercent: number;
  teachingPercent: number;
  teachingPositionSeconds: number;
  exercisesPercent: number;
  lastQuizScore?: number;
  lastUpdatedAt: string;
}

export interface SavedWord {
  word: string;
  ipa: string;
  partOfSpeech: string;
  definition: string;
  persian: string[];
  example?: string;
  audioUrl?: string;
  bookTitle?: string;
  savedAt: string;
}

export interface DictionaryResult {
  word: string;
  ipa: string;
  partOfSpeech: string;
  definition: string;
  example?: string;
  audioUrl?: string;
  persian: string[];
  source: 'api' | 'local';
}
