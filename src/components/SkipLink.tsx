import React from 'react';

/**
 * Accessibility "skip to main content" link. It is visually hidden until it
 * receives keyboard focus (styles live in index.css under `.skip-link`), at
 * which point it appears so keyboard and screen-reader users can bypass the
 * header navigation and jump straight to the page's <main> landmark.
 *
 * The target page must render an element with matching id (default
 * `main-content`), e.g. `<main id="main-content" tabIndex={-1}>`.
 */
interface SkipLinkProps {
  targetId?: string;
  children?: React.ReactNode;
}

const SkipLink: React.FC<SkipLinkProps> = ({
  targetId = 'main-content',
  children = 'Skip to main content',
}) => (
  <a href={`#${targetId}`} className="skip-link">
    {children}
  </a>
);

export default SkipLink;
