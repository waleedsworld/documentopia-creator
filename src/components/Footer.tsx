import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-background/60">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-muted-foreground">
          <FileText className="h-5 w-5 text-primary" />
          <span className="font-semibold text-foreground">DocGen</span>
          <span className="hidden sm:inline">— documents at the speed of thought.</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link to="/create" className="transition-colors hover:text-primary">
            Create
          </Link>
          <Link to="/dashboard" className="transition-colors hover:text-primary">
            Dashboard
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">© {year} DocGen. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
