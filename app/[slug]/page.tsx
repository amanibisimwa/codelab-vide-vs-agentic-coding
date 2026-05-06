import { stepsList } from '@/lib/constants';
import { notFound } from 'next/navigation';
import StepPageClient from './StepPageClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function StepPage({ params }: Props) {
  const { slug } = await params;
  
  const isValidSlug = stepsList.some((s) => s.slug === slug);
  if (!isValidSlug) {
    notFound();
  }

  return <StepPageClient slug={slug} />;
}
