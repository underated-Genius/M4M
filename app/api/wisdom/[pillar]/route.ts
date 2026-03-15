import { NextRequest, NextResponse } from 'next/server';
import { getAllForPillar, Pillar } from '@/lib/data';

const VALID: Pillar[] = ['african','eastern','modern'];

export async function GET(_req: NextRequest, { params }: { params: Promise<{ pillar: string }> }) {
  const { pillar } = await params;
  if (!VALID.includes(pillar as Pillar)) return NextResponse.json({ error:'Unknown pillar' }, { status:404 });
  return NextResponse.json(getAllForPillar(pillar as Pillar), {
    headers: { 'Cache-Control':'public, s-maxage=3600, stale-while-revalidate=86400' },
  });
}
