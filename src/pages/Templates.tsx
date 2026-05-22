import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Search, Sparkles, ArrowRight, FileText, X } from 'lucide-react';
import {
  TEMPLATES,
  TEMPLATE_CATEGORIES,
  type DocTemplate,
  type TemplateCategory,
} from '@/data/templates';

type Filter = 'All' | TemplateCategory;

const Templates = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Filter>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((t) => {
      const matchesCategory =
        activeCategory === 'All' || t.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        t.title,
        t.description,
        t.category,
        ...t.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, activeCategory]);

  const useTemplate = (template: DocTemplate) => {
    // The Document Creator restores this on load, prefilling topic + pages.
    sessionStorage.setItem(
      'document_creator_state',
      JSON.stringify({ prompt: template.prompt, numPages: template.pages })
    );
    toast({
      title: `Template loaded: ${template.title}`,
      description:
        'We dropped it into the creator — just fill in the details and generate.',
    });
    navigate('/create');
  };

  const filters: Filter[] = ['All', ...TEMPLATE_CATEGORIES];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background/95 to-muted/30">
      <Header />

      <main className="container mx-auto px-4 pt-24 pb-20">
        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center mb-10">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{TEMPLATES.length} ready-to-use starting points</span>
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
            Template Gallery
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Skip the blank page. Pick a template, and we'll drop a polished,
            ready-to-edit prompt straight into the Document Creator.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto max-w-xl mb-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates (e.g. essay, proposal, resume)…"
              className="pl-9 pr-9"
              aria-label="Search templates"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category filters */}
        <div className="mx-auto mb-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {filters.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground/70 hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((template, i) => (
              <Card
                key={template.id}
                className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-in fade-in slide-in-from-bottom-3"
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              >
                <CardHeader className="pb-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className="text-3xl"
                      role="img"
                      aria-label={template.category}
                    >
                      {template.emoji}
                    </span>
                    <Badge
                      variant="outline"
                      className="bg-primary/5 text-primary border-primary/20"
                    >
                      {template.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{template.title}</CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 pb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {template.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex items-center justify-between border-t bg-card/50 pt-3">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <FileText className="h-3.5 w-3.5" />
                    ~{template.pages} {template.pages === 1 ? 'page' : 'pages'}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => useTemplate(template)}
                    className="group/btn"
                  >
                    Use template
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-lg border border-dashed py-16 text-center">
            <Search className="mx-auto mb-4 h-10 w-10 text-muted-foreground opacity-50" />
            <p className="font-medium">No templates match your search</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different keyword or category.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setQuery('');
                setActiveCategory('All');
              }}
            >
              Reset filters
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Templates;
