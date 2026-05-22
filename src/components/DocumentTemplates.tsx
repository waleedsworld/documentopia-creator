import React, { useMemo, useState } from 'react';
import * as Icons from 'lucide-react';
import { SearchIcon, SparklesIcon, XIcon, ArrowRightIcon, LayoutTemplateIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  DOCUMENT_TEMPLATES,
  TEMPLATE_CATEGORIES,
  type DocumentTemplate,
  type TemplateCategory,
} from '@/lib/document-templates';

interface DocumentTemplatesProps {
  /** Called when a template is chosen. */
  onSelect: (template: DocumentTemplate) => void;
  /** id of the template currently applied to the form, for highlighting. */
  activeTemplateId?: string | null;
  /** Whether template selection should be disabled (e.g. while generating). */
  disabled?: boolean;
}

type Filter = 'All' | TemplateCategory;

/** Renders a lucide icon by name, with a safe fallback. */
const TemplateIcon = ({ name, className }: { name: string; className?: string }) => {
  const Cmp = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  const Fallback = Icons.FileText;
  const Resolved = Cmp || Fallback;
  return <Resolved className={className} />;
};

const DocumentTemplates: React.FC<DocumentTemplatesProps> = ({
  onSelect,
  activeTemplateId,
  disabled,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCUMENT_TEMPLATES.filter((t) => {
      const matchesCategory = filter === 'All' || t.category === filter;
      const matchesQuery =
        q.length === 0 ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, filter]);

  // Keep the initial view compact; reveal all on demand.
  const COLLAPSED_COUNT = 6;
  const isSearching = query.trim().length > 0 || filter !== 'All';
  const visible = expanded || isSearching ? filtered : filtered.slice(0, COLLAPSED_COUNT);
  const hiddenCount = filtered.length - visible.length;

  const filters: Filter[] = ['All', ...TEMPLATE_CATEGORIES];

  const handlePick = (t: DocumentTemplate) => {
    if (disabled) return;
    onSelect(t);
  };

  return (
    <section
      aria-label="Starter templates"
      className="mb-6 rounded-xl border bg-card/60 shadow-sm backdrop-blur-sm"
      data-testid="template-gallery"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <LayoutTemplateIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="flex items-center gap-1.5 text-base font-semibold leading-tight">
              Start from a template
              <SparklesIcon className="h-3.5 w-3.5 text-primary" />
            </h3>
            <p className="text-sm text-muted-foreground">
              Skip the blank page — pick a starter and we'll fill in a strong brief.
            </p>
          </div>
        </div>

        <div className="relative sm:w-64">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates…"
            aria-label="Search templates"
            className="pl-9 pr-8"
            data-testid="template-search"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 px-4 pt-4">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              data-testid={`template-filter-${f}`}
              aria-pressed={active}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="p-4">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-10 text-center">
            <SearchIcon className="mb-2 h-8 w-8 text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground">
              No templates match “{query}”.
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2"
              onClick={() => {
                setQuery('');
                setFilter('All');
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((t) => {
              const active = activeTemplateId === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handlePick(t)}
                  data-testid={`template-card-${t.id}`}
                  aria-pressed={active}
                  className={cn(
                    'group relative flex h-full flex-col items-start gap-2 rounded-lg border p-4 text-left transition-all',
                    'hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                    'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none',
                    active
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/40'
                      : 'border-border bg-background/40',
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-primary/10 text-primary group-hover:bg-primary/20',
                      )}
                    >
                      <TemplateIcon name={t.icon} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {t.pages} {t.pages === 1 ? 'page' : 'pages'}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-sm font-semibold leading-tight">{t.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t.description}
                    </p>
                  </div>

                  <span
                    className={cn(
                      'mt-1 inline-flex items-center gap-1 text-xs font-medium transition-colors',
                      active ? 'text-primary' : 'text-muted-foreground group-hover:text-primary',
                    )}
                  >
                    {active ? 'Applied' : 'Use template'}
                    <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Show more / less */}
        {!isSearching && hiddenCount > 0 && (
          <div className="mt-4 flex justify-center">
            <Button variant="outline" size="sm" onClick={() => setExpanded(true)}>
              Show {hiddenCount} more {hiddenCount === 1 ? 'template' : 'templates'}
            </Button>
          </div>
        )}
        {!isSearching && expanded && filtered.length > COLLAPSED_COUNT && (
          <div className="mt-4 flex justify-center">
            <Button variant="ghost" size="sm" onClick={() => setExpanded(false)}>
              Show less
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DocumentTemplates;
