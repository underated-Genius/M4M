import { NextRequest, NextResponse } from 'next/server';
import { getItemBySlug, Pillar } from '@/lib/data';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ pillar: string; slug: string }> }) {
  const { pillar, slug } = await params;
  const item = getItemBySlug(pillar as Pillar, slug);
  if (!item) return NextResponse.json({ error:'Not found' }, { status:404 });
  return NextResponse.json(item, {
    headers: { 'Cache-Control':'public, s-maxage=3600, stale-while-revalidate=86400' },
  });
}
