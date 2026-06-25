import { describe, it, expect } from 'vitest';
import { cn } from '../utils';

describe('cn', () => {
  it('joins truthy class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('drops falsy / conditional values', () => {
    const show = false;
    expect(cn('a', show && 'b', undefined, null, 'c')).toBe('a c');
  });

  it('merges conflicting tailwind utilities (last wins)', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
    expect(cn('text-sm text-red-500', 'text-lg')).toBe('text-red-500 text-lg');
  });

  it('supports object and array syntaxes', () => {
    expect(cn(['a', 'b'], { c: true, d: false })).toBe('a b c');
  });
});
