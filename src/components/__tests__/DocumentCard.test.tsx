import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DocumentCard from '../DocumentCard';

describe('DocumentCard', () => {
  it('renders the title', () => {
    render(<DocumentCard title="Project Proposal" />);
    expect(screen.getByText('Project Proposal')).toBeInTheDocument();
  });

  it('renders excerpt and date when provided', () => {
    render(<DocumentCard title="Research Report" excerpt="Detailed findings" date="Template" />);
    expect(screen.getByText('Detailed findings')).toBeInTheDocument();
    expect(screen.getByText('Template')).toBeInTheDocument();
  });

  it('omits excerpt/date nodes when not provided', () => {
    render(<DocumentCard title="Bare" />);
    expect(screen.queryByText('Detailed findings')).not.toBeInTheDocument();
  });

  it('renders an image with alt text when imageUrl is set', () => {
    render(<DocumentCard title="With Image" imageUrl="https://example.com/x.png" />);
    const img = screen.getByRole('img', { name: 'With Image' });
    expect(img).toHaveAttribute('src', 'https://example.com/x.png');
  });

  it('forwards a ref to the underlying element', () => {
    let node: HTMLDivElement | null = null;
    render(<DocumentCard ref={(el) => { node = el; }} title="Ref Test" />);
    expect(node).toBeInstanceOf(HTMLElement);
  });
});
