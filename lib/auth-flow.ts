/** The email waiting for an OTP. Kept out of the URL so it is not logged or shared. */
const KEY = "ph_pending_email";

export const rememberEmail = (email: string) => sessionStorage.setItem(KEY, email);
export const pendingEmail = () => (typeof window === "undefined" ? "" : sessionStorage.getItem(KEY) ?? "");

/** Only same-site paths, so `?next=` cannot send people to another website. */
export const safeNext = (next: string | null) =>
  next && /^\/(?![/\\])/.test(next) ? next : "/dashboard";
