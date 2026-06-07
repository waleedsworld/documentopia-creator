
import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Settings, Clock, ArrowRight } from 'lucide-react';
import { Section, Container, Heading, Text } from '@/components/ui-components';
import { PageLoader, RowSkeleton } from '@/components/ui/loading';
import AuthCheck from '@/components/AuthCheck';
import { toast } from '@/hooks/use-toast';

// Define types for better type safety
interface UserData {
  email: string | null;
  id: string;
}

interface Document {
  id: string;
  title: string;
  content?: any;
  created_at: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) {
          navigate('/auth');
          return;
        }
        
        setUserData({
          email: session.user.email,
          id: session.user.id,
        });
        
        // Fetch user documents from the newly created documents table
        const { data: docsData, error } = await supabase
          .from('documents')
          .select('id, title, content, created_at')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false });
          
        if (error) {
          console.error('Error fetching documents:', error);
          toast({
            title: "Error fetching documents",
            description: error.message,
            variant: "destructive"
          });
        } else {
          setDocuments(docsData || []);
        }
        
      } catch (error) {
        console.error('Error fetching user data:', error);
        toast({
          title: "Error loading dashboard",
          description: "There was a problem loading your dashboard data.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, [navigate]);

  if (loading) {
    return <PageLoader label="Loading your dashboard…" />;
  }

  return (
    <AuthCheck>
      <div className="min-h-screen pt-20 pb-10 bg-gradient-to-b from-background to-muted/30">
        <Container>
          <Section className="mb-8">
            <Heading.H1 className="mb-4">Your Dashboard</Heading.H1>
            <Text.Lead>
              Welcome back, {userData?.email || 'User'}
            </Text.Lead>
          </Section>
          
          <Section className="mb-8">
            <Heading.H2 className="mb-4">Quick Actions</Heading.H2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Button 
                className="flex items-center justify-start px-4 py-6 h-auto" 
                onClick={() => navigate('/create')}
              >
                <FileText className="h-5 w-5 mr-2" />
                Create New Document
              </Button>
              
              <Button 
                className="flex items-center justify-start px-4 py-6 h-auto"
                variant="outline"
              >
                <Settings className="h-5 w-5 mr-2" />
                Account Settings
              </Button>
            </div>
          </Section>
          
          <Section>
            <Heading.H2 className="mb-4">Recent Documents</Heading.H2>
            {documents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="group card-lift glow-hover border border-border/50 rounded-xl p-4 bg-card hover:bg-muted/30 cursor-pointer"
                    onClick={() => navigate(`/document/${doc.id}`)}
                  >
                    <div className="flex justify-between items-start mb-3 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <FileText className="h-4 w-4" />
                        </span>
                        <h3 className="font-medium truncate">{doc.title || 'Untitled Document'}</h3>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(doc.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative overflow-hidden text-center py-14 px-6 border border-dashed border-border/60 rounded-2xl bg-grid">
                <div className="aurora absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
                <div className="relative z-10">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-soft animate-float">
                    <FileText className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">No documents yet</h3>
                  <Text.Muted className="max-w-sm mx-auto">
                    Your generated documents will show up here. Create your first one in seconds.
                  </Text.Muted>
                  <Button className="mt-5 active:scale-95" onClick={() => navigate('/create')}>
                    <FileText className="h-4 w-4 mr-2" />
                    Create your first document
                  </Button>
                </div>
              </div>
            )}
          </Section>
        </Container>
      </div>
    </AuthCheck>
  );
};

export default Dashboard;
