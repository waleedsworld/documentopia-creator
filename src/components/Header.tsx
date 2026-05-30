
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { UserCircle, Crown, ChevronDown } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import ModeToggle from '@/components/ModeToggle';
import MobileNav from '@/components/MobileNav';

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setIsAuthenticated(!!data.session);
      
      if (data.session) {
        // Check subscription status
        const { data: subscriptionData, error } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', data.session.user.id)
          .eq('is_active', true)
          .gt('expires_at', new Date().toISOString())
          .limit(1);
          
        setIsSubscribed(subscriptionData && subscriptionData.length > 0);
      }
    };
    
    checkAuth();
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
      if (!session) {
        setIsSubscribed(false);
      }
    });
    
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    try {
      // First, show the toast to indicate the process has started
      toast({
        title: "Signing Out...",
        description: "Please wait while we sign you out.",
      });
      
      // Explicitly reset auth state first
      setIsAuthenticated(false);
      setIsSubscribed(false);
      
      // Then sign out from Supabase
      await supabase.auth.signOut();
      
      // Show success toast
      toast({
        title: "Signed Out",
        description: "You have been successfully signed out.",
      });
      
      // Navigate to auth page instead of home page
      navigate('/auth');
    } catch (error) {
      console.error('Error during sign out:', error);
      
      // Even if there's an error, we want to clear local state
      setIsAuthenticated(false);
      setIsSubscribed(false);
      
      // Show error toast
      toast({
        title: "Sign Out Error",
        description: "There was a problem signing out. Please try again.",
        variant: "destructive"
      });
      
      // Navigate to auth page
      navigate('/auth');
    }
  };

  const handleSignIn = () => {
    navigate('/auth', { state: { returnUrl: location.pathname } });
  };

  return (
    <header className="fixed w-full bg-background/80 backdrop-blur-md z-10 border-b">
      <div className="container flex h-16 items-center justify-between gap-2 py-4">
        <div className="flex items-center gap-4 sm:gap-6 md:gap-10">
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-bold text-lg sm:text-xl">DocGen</span>
            {isSubscribed && (
              <Badge variant="default" className="bg-purple-500 hover:bg-purple-600 ml-2 flex items-center gap-1">
                <Crown className="h-3 w-3" />
                <span>Premium</span>
              </Badge>
            )}
          </Link>
          <nav className="hidden md:flex gap-4 sm:gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/' ? 'text-foreground' : 'text-foreground/60'
              }`}
            >
              Home
            </Link>
            <Link
              to="/create"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/create' ? 'text-foreground' : 'text-foreground/60'
              }`}
            >
              Create
            </Link>
            <Link
              to="/templates"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === '/templates' ? 'text-foreground' : 'text-foreground/60'
              }`}
            >
              Templates
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <ModeToggle />
          <div className="hidden md:flex items-center gap-1 sm:gap-2">
          {isAuthenticated ? (
            <div className="flex items-center gap-1">
              {isSubscribed && (
                <Badge variant="outline" className="hidden border-purple-500 text-purple-500 sm:flex">
                  <Crown className="h-3 w-3 mr-1 text-purple-500" />
                  Premium
                </Badge>
              )}
              <Link to="/dashboard">
                <Button size="sm" variant="ghost" className="px-2 sm:px-3">
                  <UserCircle className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Button>
              </Link>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleSignOut}
                className="px-2 hover:bg-red-100 hover:text-red-600 transition-colors sm:px-3"
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <Button size="sm" onClick={handleSignIn}>
              Sign In
            </Button>
          )}
          </div>
          <MobileNav
            isAuthenticated={isAuthenticated}
            isSubscribed={isSubscribed}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
