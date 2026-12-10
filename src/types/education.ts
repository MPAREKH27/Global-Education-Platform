export type ViewRoute =
  | 'courses'
  | 'dashboard'
  | 'subscriptions'
  | 'certificates'
  | 'cms-export';

export type CourseDiscipline =
  | 'All'
  | 'Computer Science'
  | 'Global Business'
  | 'Product Design'
  | 'Climate & Policy';

export type CourseLevel = 'Foundational' | 'Intermediate' | 'Executive';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  keyTakeaways: string[];
  readingExcerpt: string;
  quiz: QuizQuestion;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: CourseLesson[];
}

export interface Course {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  discipline: Exclude<CourseDiscipline, 'All'>;
  level: CourseLevel;
  durationWeeks: number;
  creditHours: number;
  priceUsd: number;
  includedInPro: boolean;
  instructorName: string;
  instructorRole: string;
  instructorInstitution: string;
  coverImage?: string;
  diagramVariant?: 'climate' | 'commerce' | 'leadership';
  outcomes: string[];
  modules: CourseModule[];
}

export type SubscriptionTierId = 'free' | 'pro' | 'team';
export type BillingCadence = 'monthly' | 'annual';

export interface SubscriptionPlan {
  id: SubscriptionTierId;
  name: string;
  audience: string;
  monthlyPriceUsd: number;
  annualPriceUsd: number;
  courseAccessLimit: string;
  certificateLimit: string;
  supportLevel: string;
  features: string[];
}

export interface CourseEnrollment {
  courseId: string;
  enrolledAt: string;
  completedLessonIds: string[];
  quizScores: Record<string, boolean>;
  lastAccessedLessonId?: string;
}

export interface IssuedCertificate {
  id: string;
  verificationCode: string;
  courseId: string;
  courseTitle: string;
  discipline: string;
  studentName: string;
  instructorName: string;
  instructorRole: string;
  creditHours: number;
  issuedAt: string;
}

export interface OrderReceipt {
  id: string;
  orderNumber: string;
  createdAt: string;
  itemsSummary: string;
  totalUsd: number;
  billingType: 'One-Time Enrollment' | 'Monthly Subscription' | 'Annual Subscription';
  status: 'Confirmed';
}

export interface CartItem {
  id: string;
  type: 'course' | 'subscription';
  title: string;
  subtitle: string;
  priceUsd: number;
  courseId?: string;
  planId?: SubscriptionTierId;
  cadence?: BillingCadence;
}

export interface StudentState {
  studentName: string;
  studentEmail: string;
  region: string;
  activePlanId: SubscriptionTierId;
  activeCadence: BillingCadence;
  enrollments: Record<string, CourseEnrollment>;
  certificates: IssuedCertificate[];
  orders: OrderReceipt[];
}
