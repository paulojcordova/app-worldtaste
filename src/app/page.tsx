'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';

export default function Home() {
  const router = useRouter();
  const { user } = useUser();

  useEffect(() => {
    if (!user.preferences.completedOnboarding) {
      router.push('/onboarding');
    } else {
      router.push('/home');
    }
  }, [user.preferences.completedOnboarding, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#FF7043] border-t-transparent" />
    </div>
  );
}
