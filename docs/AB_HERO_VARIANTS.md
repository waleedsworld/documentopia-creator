# Landing-page A/B hero variants

DocGen's landing page (`/`) supports two interchangeable hero sections so the
headline, layout, and call-to-action can be A/B tested without touching the rest
of the page.

## How to view

| URL | Hero shown |
| --- | --- |
| `/` (or any value except `b`) | **Variant A — control** |
| `/?variant=b` | **Variant B** |

The switch is a single query param read in `src/pages/Index.tsx`:

```tsx
const [searchParams] = useSearchParams();
const heroVariant = searchParams.get('variant') === 'b' ? 'b' : 'a';
...
{heroVariant === 'b' ? <HeroVariantB /> : <Hero />}
```

Nothing else on the page changes, so the two arms differ only in the hero — the
clean comparison you want for an A/B test.

## What differs

| Aspect | Variant A (control) — `src/components/Hero.tsx` | Variant B — `src/components/HeroVariantB.tsx` |
| --- | --- | --- |
| **Headline** | Feature framing: *"Create Perfect Documents with AI"* (animated word cycle) | Outcome framing: *"Ship polished documents in minutes, not hours"* |
| **Layout** | Centered single-column stack; large 16:9 preview below the copy | Asymmetric two-column split: copy left, 4:3 product preview right |
| **CTA** | Two buttons — primary *Start Creating* + outline *Explore Features* | One primary button — *Try it free — no signup* |
| **Social proof** | none in hero | inline trust row (three checkmark bullets) |
| **Accent** | mouse-tracking radial spotlight | static diagonal gradient wash + blurred glow behind preview |

## Design notes

- `HeroVariantB` is a **new, self-contained component**. The control `Hero.tsx`
  is untouched, so a variant can be removed or edited in isolation and there is
  no shared-file risk beyond the three-line wiring in `Index.tsx`.
- Both heroes reuse the shared `ui-components` primitives (`Section`,
  `Container`, `Heading`, `Text`, `Button`) so they inherit the same theme,
  dark-mode behavior, and spacing scale.
- The variant B section carries a `data-variant="b"` attribute — handy as an
  analytics/QA hook to confirm which arm rendered.

## Wiring up analytics (suggested)

To measure the two arms, fire your analytics event on mount keyed off
`heroVariant`, and attribute conversions on the `/create` navigation. The
`data-variant="b"` marker on the rendered section can also be read by
client-side experiment tooling.
