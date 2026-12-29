export interface Meta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  meta?: Meta;
  data: T;
}

export interface Paginated<T> {
  data: T;
  meta: Meta;
}

export interface Subject {
  subjectId: string;
  nameBn: string;
  nameEn: string;
  slug: string;
  code: string;
  description?: string | null;
  icon?: string | null;
  ogImage?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  isFeatured: boolean;
  status: string;
  updatedAt?: string;
}

/** `GET /subject/:slug/public` returns the stored document. */
export interface SubjectDoc extends Omit<Subject, "subjectId"> {
  _id: string;
}

export interface Category {
  categoryId: string;
  nameBn: string;
  nameEn: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  ogImage?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  collectionName?: string;
  collectionSlug?: string;
  updatedAt?: string;
}

export interface Topic {
  topicId?: string;
  _id?: string;
  nameBn: string;
  nameEn: string;
}

export interface PastExam {
  pastExamId: string;
  nameBn: string;
  nameEn: string;
  slug: string;
  year: string;
  description?: string | null;
  totalQuestions: number;
  categoryNameBn?: string;
  trackNameBn?: string | null;
  updatedAt?: string;
}

export interface BlogCard {
  _id: string;
  type?: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
  coverAlt?: string;
  publishedAt?: string;
  updatedAt?: string;
  readingTime?: number;
  category?: { name: string; slug: string } | null;
  jobInfo?: {
    organization?: string;
    location?: string;
    totalVacancy?: number;
    applicationDeadline?: string;
    applyLink?: string;
  };
}

export interface Blog extends BlogCard {
  content: string;
  toc?: { id: string; text: string; level: number }[];
  faqs?: { question: string; answer: string }[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogImage?: string;
    keywords?: string[];
    noIndex?: boolean;
  };
  attachments?: { id: string; title: string; size?: number; downloadUrl: string }[];
  structuredData?: object[];
  redirectTo?: string;
}

export type ExamType = "live" | "model_test" | "archive";

export interface Exam {
  _id: string;
  title: string;
  description?: string | null;
  examType: ExamType;
  durationMins: number;
  totalQuestions: number;
  totalMarks: number;
  negativeMarks: number;
  passMarks: number;
  startTime?: string | null;
  endTime?: string | null;
}

export type QuestionType =
  | "single_mcq"
  | "multi_mcq"
  | "multiple_mcq"
  | "true_false"
  | "fill_blank"
  | "matching"
  | "ordering";

export interface Option {
  _id: string;
  content: string;
  mediaUrl?: string | null;
  isCorrect?: boolean;
}

export type UserAnswer = string | string[] | { left: string; right: string }[] | null;

export interface Passage {
  titleBn?: string;
  titleEn?: string;
  bodyBn?: string;
  bodyEn?: string;
  mediaUrl?: string | null;
}

export interface QuestionDetails {
  stem: string;
  mediaUrl?: string | null;
  options?: Option[];
  matchingData?: { lefts: string[]; rights: string[] };
  orderingItems?: string[];
}

export interface AttemptQuestion {
  mappingId: string;
  questionId: string;
  questionType: QuestionType;
  passage: Passage | null;
  userAnswer: UserAnswer;
  isMarkedForReview: boolean;
  details: QuestionDetails | null;
}

/** `resume` returns either a running attempt or an "it is over" notice. */
export interface ResumeAttempt {
  isExpired?: boolean;
  status: string;
  attemptId?: string;
  expiresAt?: string;
  questions?: AttemptQuestion[];
}

export interface ReviewQuestion {
  mappingId: string;
  questionId: string;
  questionType: QuestionType;
  passage: Passage | null;
  userAnswer: UserAnswer;
  isAnswered: boolean;
  isCorrect: boolean;
  version:
    | (QuestionDetails & {
        explanation?: string;
        acceptedAnswers?: string[];
        pairs?: { left: string; right: string }[];
        orderingItems?: { text: string; correctOrder: number }[];
      })
    | null;
}

export interface Scorecard {
  totalQuestions: number;
  totalAnswered: number;
  totalSkipped: number;
  correctCount: number;
  wrongCount: number;
  finalScore: number;
  percentage: number;
  isPassed: boolean;
  rank?: number | null;
}

export interface Review {
  attemptId: string;
  status: string;
  submittedAt?: string;
  result: Scorecard | null;
  questions: ReviewQuestion[];
}

export interface MyResult {
  _id: string;
  attemptId: string;
  isSelfPractice: boolean;
  exam: { title?: string } | null;
  scorecard: Scorecard;
  createdAt: string;
}

export interface MasteryOverview {
  overview: {
    totalTopicsPracticed: number;
    totalQuestionsAttempted: number;
    totalCorrect: number;
    totalWrong: number;
    overallAccuracyPercentage: number;
  };
  subjectBreakdown: {
    _id: string;
    name?: string;
    totalQuestions: number;
    accuracyPercentage: number;
  }[];
}

export interface Bookmark {
  _id: string;
  questionId: string;
  stem: string | null;
  plainStem: string | null;
  createdAt: string;
}

export interface LeaderboardRow {
  rank: number;
  _id: string;
  user: { name: string; avatar: string | null } | null;
  [key: string]: unknown;
}

export interface Me {
  userId: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
}

export interface TopicMastery {
  _id: string;
  topic: { name: string };
  subject?: { name: string };
  accuracyPercentage: number;
  totalQuestionsAttempted: number;
  totalCorrect: number;
}

export interface Track {
  trackId: string;
  nameBn: string;
}
