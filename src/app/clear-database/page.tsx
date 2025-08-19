
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { clearDatabaseAction } from '@/app/actions';
import { Loader2, CheckCircle, AlertTriangle, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function ClearDatabasePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const { toast } = useToast();

  const handleClear = async () => {
    setIsLoading(true);
    setIsSuccess(false);
    setIsError(false);

    if (!confirm('Are you sure you want to delete all data from the database? This action cannot be undone.')) {
        setIsLoading(false);
        return;
    }

    const result = await clearDatabaseAction();
    if (result.success) {
      toast({
        title: "Success!",
        description: result.message,
      });
      setIsSuccess(true);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.message,
      });
      setIsError(true);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Clear Firestore Database</CardTitle>
          <CardDescription>
            This action will delete all documents from the main collections. It will NOT delete user accounts from Firebase Authentication.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <Button onClick={handleClear} disabled={isLoading || isSuccess} className="w-full" variant="destructive">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Trash2 className="mr-2 h-4 w-4" />
            {isSuccess ? 'Database Cleared' : 'Clear All Data'}
          </Button>
          {isSuccess && (
            <div className="text-center text-green-600 flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <p>Your database is now empty.</p>
            </div>
          )}
           {isError && (
            <div className="text-center text-destructive flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                <p>Something went wrong. Check the console for errors.</p>
            </div>
          )}
          
          <Button asChild variant="outline" className="w-full mt-4">
            <Link href="/">Go to Home Page</Link>
          </Button>
        </CardContent>
      </Card>
       <footer className="mt-12 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Examplify. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
