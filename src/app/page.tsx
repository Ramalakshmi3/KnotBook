"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

export default function SplashPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace('/home');
      } else {
        router.replace('/login');
      }
    }
  }, [loading, user, router]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-background to-secondary">
      <div className="text-center">
        <h1 className="font-headline text-6xl font-bold tracking-tighter text-primary-foreground">
          KnotBook
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">Your wedding planning assistant</p>
        <Loader2 className="mx-auto mt-8 h-8 w-8 animate-spin text-primary" />
      </div>
    </div>
  );
}
