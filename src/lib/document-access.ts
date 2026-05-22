/**
 * Pure, framework-free helpers for the document-generation access model.
 *
 * These encapsulate the trial / subscription gating rules and the small bits of
 * data massaging used by the Document Creator flow so they can be unit-tested in
 * isolation (the React component wires them together with Supabase state).
 */

/** localStorage key prefix used to remember whether a user has spent their free trial. */
export const TRIAL_USED_KEY = 'document_trial_used';

/** Minimum / maximum number of pages the generator accepts. */
export const MIN_PAGES = 1;
export const MAX_PAGES = 10;

export interface AccessState {
  isAuthenticated: boolean | null;
  isSubscribed: boolean;
  freeTrialUsed: boolean;
}

/**
 * Decide whether the current user is allowed to generate a document.
 *
 * Rules:
 *  - Must be authenticated.
 *  - Subscribers always may.
 *  - Otherwise only if the one free trial has not been used.
 */
export function canGenerateDocument(state: AccessState): boolean {
  if (!state.isAuthenticated) return false;
  if (state.isSubscribed) return true;
  return !state.freeTrialUsed;
}

/**
 * Whether the subscription-upgrade modal should be shown instead of generating.
 * Only relevant for authenticated, non-subscribed users who have spent the trial.
 */
export function shouldShowSubscriptionModal(state: AccessState): boolean {
  return Boolean(state.isAuthenticated) && !state.isSubscribed && state.freeTrialUsed;
}

/** Per-user localStorage key for remembering trial usage. */
export function trialUsedKey(userId: string): string {
  return `${TRIAL_USED_KEY}_${userId}`;
}

/**
 * Normalise a download URL returned by the generation API. The backend
 * occasionally returns an insecure http:// link; upgrade it to https:// so the
 * browser does not block mixed content.
 */
export function normalizeDownloadUrl(url: string): string {
  if (typeof url !== 'string') return url;
  if (url.startsWith('http://')) {
    return url.replace('http://', 'https://');
  }
  return url;
}

/** Clamp a requested page count into the supported [MIN_PAGES, MAX_PAGES] range. */
export function clampPageCount(pages: number): number {
  if (Number.isNaN(pages)) return MIN_PAGES;
  return Math.min(MAX_PAGES, Math.max(MIN_PAGES, Math.round(pages)));
}
