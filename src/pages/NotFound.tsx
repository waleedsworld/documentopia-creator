import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { FileQuestion, ArrowLeft, Home, PenLine } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background bg-grid px-4">
      {/* ambient glow */}
      <div className="aurora absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-lg w-full text-center animate-scale-in">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-soft animate-float">
          <FileQuestion className="h-9 w-9" />
        </div>

        <p className="text-8xl font-bold tracking-tighter text-gradient animate-gradient-x mb-2">
          404
        </p>

        <h1 className="text-2xl font-semibold tracking-tight mb-3">
          This page went missing
        </h1>
        <p className="text-muted-foreground mb-2">
          We couldn&apos;t find the page you were looking for.
        </p>
        {location.pathname && (
          <p className="mb-8 inline-block rounded-md bg-muted/60 px-3 py-1 font-mono text-xs text-muted-foreground">
            {location.pathname}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-300 hover:shadow-medium active:scale-95 w-full sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/create"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background/60 px-5 py-2.5 text-sm font-medium backdrop-blur transition-all duration-300 hover:bg-accent hover:text-accent-foreground active:scale-95 w-full sm:w-auto"
          >
            <PenLine className="h-4 w-4" />
            Create a Document
          </Link>
        </div>

        <button
          onClick={() => window.history.back()}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Go back
        </button>
      </div>
    </div>
  );
};

export default NotFound;
