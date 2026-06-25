import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Clean up the DOM between tests so component trees don't leak.
afterEach(() => {
  cleanup();
});

// jsdom does not implement IntersectionObserver, which AnimatedText relies on.
// Provide a minimal stub so components mount without throwing.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

// @ts-expect-error - assigning stub to the global for the test environment
globalThis.IntersectionObserver = globalThis.IntersectionObserver || IntersectionObserverStub;

// jsdom lacks matchMedia (used by theme / responsive hooks).
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}
