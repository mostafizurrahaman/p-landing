import { baseApi } from "./base-api";
import type { ApiResponse } from "./types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<void, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
    signup: build.mutation<unknown, { name: string; email: string; phone: string; password: string }>({
      query: (body) => ({ url: "/proxy/auth/signup", method: "POST", body }),
    }),
    verifySignupOtp: build.mutation<unknown, { email: string; otp: string }>({
      query: (body) => ({ url: "/proxy/auth/verify-signup-otp", method: "POST", body }),
    }),
    resendSignupOtp: build.mutation<unknown, { email: string }>({
      query: (body) => ({ url: "/proxy/auth/resend-signup-otp", method: "POST", body }),
    }),
    forgotPassword: build.mutation<unknown, { email: string }>({
      query: (body) => ({ url: "/proxy/auth/forgot-password", method: "POST", body }),
    }),
    verifyResetOtp: build.mutation<ApiResponse<{ token: string }>, { email: string; otp: string }>({
      query: (body) => ({ url: "/proxy/auth/verify-reset-otp", method: "POST", body }),
    }),
    resetPassword: build.mutation<unknown, { token: string; password: string }>({
      query: (body) => ({ url: "/proxy/auth/reset-password", method: "POST", body }),
    }),
    changePassword: build.mutation<unknown, { oldPassword: string; newPassword: string }>({
      query: (body) => ({ url: "/auth/change-password", method: "POST", body }),
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useSignupMutation,
  useVerifySignupOtpMutation,
  useResendSignupOtpMutation,
  useForgotPasswordMutation,
  useVerifyResetOtpMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;
