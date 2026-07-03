
import React from 'react';
import { Link } from 'react-router-dom';
import { Section, Container, Heading, Text, Button } from './ui-components';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

/**
 * HeroVariantB — the "B" arm of the landing-page A/B test.
 *
 * Deliberately distinct from the default (control) Hero:
 *  - Headline: benefit/outcome framing ("Ship polished documents in minutes")
 *    instead of the control's feature framing ("Create Perfect Documents with AI").
 *  - Layout: asymmetric two-column split (copy left, product preview right)
 *    instead of the control's centered single-column stack.
 *  - CTA: single primary action ("Try it free — no signup") plus an inline
 *    trust row, instead of the control's dual primary/outline buttons.
 *
 * Rendered when the URL carries ?variant=b (see src/pages/Index.tsx).
 */
const HeroVariantB: React.FC = () => {
  const bullets = [
    'Context-aware AI drafting',
    'Professional formatting, instantly',
    'Export-ready in one click',
  ];

  return (
    <Section className="pt-32 pb-16 md:py-32 overflow-hidden relative" data-variant="b">
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/30 pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy + CTA */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-in">
              <Sparkles className="h-3.5 w-3.5" />
              New — AI drafting that actually reads your intent
            </div>

            <Heading.H1 className="mb-6 animate-slide-up">
              Ship polished documents
              <span className="block text-primary">in minutes, not hours</span>
            </Heading.H1>

            <Text.Lead
              className="mb-8 animate-slide-up lg:mx-0"
              style={{ animationDelay: '100ms' }}
            >
              Describe what you need and let the AI handle structure, tone, and
              formatting. Proposals, reports, and plans — done before your coffee
              cools.
            </Text.Lead>

            <div
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-8 animate-slide-up"
              style={{ animationDelay: '200ms' }}
            >
              <Button size="lg" asChild>
                <Link to="/create">
                  Try it free — no signup <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <ul
              className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start animate-fade-in"
              style={{ animationDelay: '300ms' }}
            >
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: product preview */}
          <div className="relative animate-scale-in" style={{ animationDelay: '250ms' }}>
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-2xl pointer-events-none" aria-hidden="true" />
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border/60 shadow-soft bg-muted">
              <img
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643"
                alt="Document Creator preview"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default HeroVariantB;
