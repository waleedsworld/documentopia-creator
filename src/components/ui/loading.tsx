import React from 'react';
import { cn } from '@/lib/utils';
import { FileText } from 'lucide-react';

/**
 * Premium loading + skeleton primitives (ui-design layer).
 * Prefer these over a bare <Loader2 /> so loading states feel
 * intentional and on-brand.
 */

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
}

/** Branded dual-ring spinner. */
export const Spinner: React.FC<SpinnerProps> = ({ size = 28, className, ...props }) => (
  <div
    role="status"
    aria-label="Loading"
    className={cn('relative inline-block', className)}
    style={{ width: size, height: size }}
    {...props}
  >
    <span className="absolute inset-0 rounded-full border-2 border-primary/15" />
    <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary animate-spin" />
  </div>
);

/** Base shimmering skeleton block. */
export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    className={cn('shimmer rounded-md bg-muted/60', className)}
    aria-hidden="true"
    {...props}
  />
);

/** Card-shaped skeleton that mirrors DocumentCard layout. */
export const DocumentCardSkeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('rounded-xl border border-border/40 overflow-hidden bg-card', className)}>
    <Skeleton className="aspect-video rounded-none" />
    <div className="p-5 space-y-3">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-3.5 w-full" />
      <Skeleton className="h-3.5 w-4/5" />
      <Skeleton className="h-3 w-24 mt-2" />
    </div>
  </div>
);

/** Compact list-row skeleton for dashboards. */
export const RowSkeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('rounded-lg border border-border/40 p-4 bg-card space-y-3', className)}>
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-3 w-24" />
  </div>
);

interface PageLoaderProps {
  label?: string;
  className?: string;
}

/** Full-viewport branded loading screen. */
export const PageLoader: React.FC<PageLoaderProps> = ({
  label = 'Loading…',
  className,
}) => (
  <div
    className={cn(
      'min-h-screen flex flex-col items-center justify-center gap-5 bg-background',
      className,
    )}
  >
    <div className="relative">
      <div className="absolute -inset-6 rounded-full bg-primary/10 blur-2xl animate-pulse-subtle" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-soft">
        <FileText className="h-7 w-7 animate-float" />
      </div>
    </div>
    <div className="flex items-center gap-3">
      <Spinner size={18} />
      <span className="text-sm text-muted-foreground animate-pulse-subtle">{label}</span>
    </div>
  </div>
);

export default PageLoader;
