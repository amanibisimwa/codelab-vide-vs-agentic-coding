"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { stepsList } from '@/lib/constants';

/**
 * The root page redirects to the first step of the codelab.
 * This ensures the URL matches the active state in the navigation.
 */
export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const firstStep = stepsList[0];
    router.replace(`/${firstStep.slug}`);
  }, [router]);

  return null;
}
