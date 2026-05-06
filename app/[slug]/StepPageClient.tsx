"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { stepsList } from '@/lib/constants';
import { CodelabShell } from '@/components/CodelabShell';
import { StepRenderer } from '@/components/StepRenderer';

interface StepPageClientProps {
  slug: string;
}

export default function StepPageClient({ slug }: StepPageClientProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const currentStep = stepsList.find(s => s.slug === slug)!;

  const handleNextStep = () => {
    const nextIndex = stepsList.findIndex(s => s.id === currentStep.id) + 1;
    if (nextIndex < stepsList.length) {
      router.push(`/${stepsList[nextIndex].slug}`);
    }
  };

  return (
    <CodelabShell currentStepId={currentStep.id}>
      <StepRenderer 
        id={currentStep.id} 
        mounted={mounted} 
        onNextStep={handleNextStep} 
        isLastStep={currentStep.id === stepsList.length} 
      />
    </CodelabShell>
  );
}
