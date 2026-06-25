import { describe, it, expect } from 'vitest';
import {
  canGenerateDocument,
  shouldShowSubscriptionModal,
  trialUsedKey,
  normalizeDownloadUrl,
  clampPageCount,
  TRIAL_USED_KEY,
  MIN_PAGES,
  MAX_PAGES,
} from '../document-access';

describe('canGenerateDocument', () => {
  it('blocks unauthenticated users', () => {
    expect(canGenerateDocument({ isAuthenticated: false, isSubscribed: false, freeTrialUsed: false })).toBe(false);
    expect(canGenerateDocument({ isAuthenticated: null, isSubscribed: true, freeTrialUsed: false })).toBe(false);
  });

  it('always allows subscribers', () => {
    expect(canGenerateDocument({ isAuthenticated: true, isSubscribed: true, freeTrialUsed: true })).toBe(true);
    expect(canGenerateDocument({ isAuthenticated: true, isSubscribed: true, freeTrialUsed: false })).toBe(true);
  });

  it('allows authenticated non-subscribers only when the trial is unused', () => {
    expect(canGenerateDocument({ isAuthenticated: true, isSubscribed: false, freeTrialUsed: false })).toBe(true);
    expect(canGenerateDocument({ isAuthenticated: true, isSubscribed: false, freeTrialUsed: true })).toBe(false);
  });
});

describe('shouldShowSubscriptionModal', () => {
  it('shows only for authenticated non-subscribers who spent the trial', () => {
    expect(shouldShowSubscriptionModal({ isAuthenticated: true, isSubscribed: false, freeTrialUsed: true })).toBe(true);
  });

  it('does not show for subscribers, unauthenticated, or fresh-trial users', () => {
    expect(shouldShowSubscriptionModal({ isAuthenticated: true, isSubscribed: true, freeTrialUsed: true })).toBe(false);
    expect(shouldShowSubscriptionModal({ isAuthenticated: false, isSubscribed: false, freeTrialUsed: true })).toBe(false);
    expect(shouldShowSubscriptionModal({ isAuthenticated: true, isSubscribed: false, freeTrialUsed: false })).toBe(false);
  });
});

describe('trialUsedKey', () => {
  it('namespaces the trial key per user', () => {
    expect(trialUsedKey('abc-123')).toBe(`${TRIAL_USED_KEY}_abc-123`);
    expect(trialUsedKey('u1')).not.toBe(trialUsedKey('u2'));
  });
});

describe('normalizeDownloadUrl', () => {
  it('upgrades http to https', () => {
    expect(normalizeDownloadUrl('http://docx.techrealm.online/file.docx')).toBe(
      'https://docx.techrealm.online/file.docx',
    );
  });

  it('leaves https and other schemes untouched', () => {
    expect(normalizeDownloadUrl('https://example.com/a.docx')).toBe('https://example.com/a.docx');
    expect(normalizeDownloadUrl('/relative/path')).toBe('/relative/path');
  });

  it('only rewrites the leading scheme, not later occurrences', () => {
    expect(normalizeDownloadUrl('https://example.com/?redirect=http://x')).toBe(
      'https://example.com/?redirect=http://x',
    );
  });
});

describe('clampPageCount', () => {
  it('clamps to the supported range', () => {
    expect(clampPageCount(0)).toBe(MIN_PAGES);
    expect(clampPageCount(-5)).toBe(MIN_PAGES);
    expect(clampPageCount(999)).toBe(MAX_PAGES);
    expect(clampPageCount(5)).toBe(5);
  });

  it('rounds fractional values and defaults NaN to the minimum', () => {
    expect(clampPageCount(3.4)).toBe(3);
    expect(clampPageCount(NaN)).toBe(MIN_PAGES);
  });
});
