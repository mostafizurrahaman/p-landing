import { baseApi } from "./base-api";
import type { ApiResponse, Bookmark, Paginated, ResumeAttempt, Review, UserAnswer } from "./types";

const unwrap = <T>(res: ApiResponse<T>) => res.data;

export interface PracticeInput {
  subject?: string;
  category?: string;
  totalQuestions: number;
  durationMins: number;
}

export const learningApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    attempt: build.query<ResumeAttempt, string>({
      query: (id) => `/proxy/exam-attempts/${id}/resume`,
      transformResponse: unwrap<ResumeAttempt>,
      // answers live on the server, so never show a stale copy
      keepUnusedDataFor: 0,
    }),
    review: build.query<Review, string>({
      query: (id) => `/proxy/exam-attempts/${id}/review`,
      transformResponse: unwrap<Review>,
      providesTags: ["Attempt"],
    }),
    bookmarks: build.query<Paginated<Bookmark[]>, { page: number }>({
      query: (params) => ({ url: "/proxy/bookmarks", params }),
      transformResponse: (res: ApiResponse<Bookmark[]>) => ({ data: res.data, meta: res.meta! }),
      providesTags: ["Bookmark"],
    }),
    startExam: build.mutation<{ attemptId: string }, string>({
      query: (examId) => ({ url: `/proxy/exam-attempts/start/${examId}`, method: "POST", body: {} }),
      transformResponse: unwrap<{ attemptId: string }>,
    }),
    startPractice: build.mutation<{ attemptId: string }, PracticeInput>({
      query: (body) => ({ url: "/proxy/exam-attempts/self-practice", method: "POST", body }),
      transformResponse: unwrap<{ attemptId: string }>,
    }),
    syncAnswer: build.mutation<
      unknown,
      { attemptId: string; mappingId: string; questionType: string; userAnswer: UserAnswer; isMarkedForReview: boolean }
    >({
      query: ({ attemptId, ...body }) => ({
        url: `/proxy/exam-attempts/${attemptId}/sync-answer`,
        method: "PATCH",
        body,
      }),
    }),
    logTabSwitch: build.mutation<unknown, string>({
      query: (id) => ({ url: `/proxy/exam-attempts/${id}/log-tab-switch`, method: "POST", body: {} }),
    }),
    submitExam: build.mutation<unknown, string>({
      query: (id) => ({ url: `/proxy/exam-attempts/${id}/submit`, method: "POST", body: {} }),
      invalidatesTags: ["Attempt"],
    }),
    addBookmark: build.mutation<unknown, string>({
      query: (questionId) => ({ url: "/proxy/bookmarks", method: "POST", body: { questionId } }),
      invalidatesTags: ["Bookmark"],
    }),
    removeBookmark: build.mutation<unknown, string>({
      query: (questionId) => ({ url: `/proxy/bookmarks/${questionId}`, method: "DELETE" }),
      invalidatesTags: ["Bookmark"],
    }),
  }),
});

export const {
  useAttemptQuery,
  useReviewQuery,
  useBookmarksQuery,
  useStartExamMutation,
  useStartPracticeMutation,
  useSyncAnswerMutation,
  useLogTabSwitchMutation,
  useSubmitExamMutation,
  useAddBookmarkMutation,
  useRemoveBookmarkMutation,
} = learningApi;
