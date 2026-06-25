import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AnimatedText from '../AnimatedText';

describe('AnimatedText', () => {
  it('renders the full text immediately when animation is disabled', () => {
    render(<AnimatedText text="Hello world" animated={false} />);
    expect(screen.getByText('Hello world')).toBeInTheDocument();
  });

  it('exposes the current text via aria-label for accessibility', () => {
    render(<AnimatedText text="Accessible label" animated={false} />);
    expect(screen.getByLabelText('Accessible label')).toBeInTheDocument();
  });

  it('renders via a custom element when `as` is provided', () => {
    render(<AnimatedText as="h1" text="Heading" animated={false} />);
    const el = screen.getByLabelText('Heading');
    expect(el.tagName).toBe('H1');
  });
});
