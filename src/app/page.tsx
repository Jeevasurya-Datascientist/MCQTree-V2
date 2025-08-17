'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, getRedirectResult, getAdditionalUserInfo } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // This effect handles the result of a Google Sign-In redirect.
    getRedirectResult(auth)
      .then((result) => {
        if (result) {
          // User has just signed in or signed up via redirect.
          const isNewUser = getAdditionalUserInfo(result)?.isNewUser;
          toast({
            title: isNewUser ? 'Account Created!' : 'Welcome Back!',
            description: `You have successfully signed in with Google.`,
          });
          router.replace('/dashboard');
        } else {
          // No redirect result, check the current auth state.
          const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
              router.replace('/dashboard');
            } else {
              router.replace('/login');
            }
          });
          return () => unsubscribe();
        }
      })
      .catch((error) => {
        console.error('Auth redirect error:', error);
        toast({
          title: 'Authentication Error',
          description: error.message || 'An unexpected error occurred during sign-in.',
          variant: 'destructive',
        });
        router.replace('/login');
      });
  }, [router, toast]);

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin" />
    </div>
  );
}
