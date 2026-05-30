import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, Home, FilePlus2, LayoutDashboard, LogIn, LogOut, Crown } from 'lucide-react';

interface MobileNavProps {
  isAuthenticated: boolean;
  isSubscribed: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
}

/**
 * Compact, touch-first navigation for narrow viewports. Renders a single
 * hamburger button that opens a full-height sheet so the header never crowds
 * or overflows on phones, and every destination is a large (>=44px) tap target.
 * Hidden from md upward, where the inline desktop nav takes over.
 */
const MobileNav: React.FC<MobileNavProps> = ({
  isAuthenticated,
  isSubscribed,
  onSignIn,
  onSignOut,
}) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    `flex items-center gap-3 rounded-md px-3 min-h-[44px] text-base font-medium transition-colors hover:bg-muted ${
      isActive(path) ? 'bg-muted text-foreground' : 'text-foreground/70'
    }`;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden h-10 w-10"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85vw] max-w-xs flex flex-col gap-4">
        <SheetHeader className="text-left">
          <SheetTitle className="flex items-center gap-2">
            DocGen
            {isSubscribed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/15 px-2 py-0.5 text-xs font-medium text-purple-500">
                <Crown className="h-3 w-3" />
                Premium
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1">
          <SheetClose asChild>
            <Link to="/" className={linkClass('/')}>
              <Home className="h-5 w-5 shrink-0" />
              Home
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link to="/create" className={linkClass('/create')}>
              <FilePlus2 className="h-5 w-5 shrink-0" />
              Create
            </Link>
          </SheetClose>
          {isAuthenticated && (
            <SheetClose asChild>
              <Link to="/dashboard" className={linkClass('/dashboard')}>
                <LayoutDashboard className="h-5 w-5 shrink-0" />
                Dashboard
              </Link>
            </SheetClose>
          )}
        </nav>

        <div className="mt-auto border-t pt-4">
          {isAuthenticated ? (
            <Button
              variant="outline"
              className="w-full min-h-[44px] justify-start gap-3 text-red-600 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"
              onClick={() => {
                setOpen(false);
                onSignOut();
              }}
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </Button>
          ) : (
            <Button
              className="w-full min-h-[44px] justify-start gap-3"
              onClick={() => {
                setOpen(false);
                onSignIn();
              }}
            >
              <LogIn className="h-5 w-5" />
              Sign In
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
