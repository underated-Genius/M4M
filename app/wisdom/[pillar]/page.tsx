import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllForPillar, getAllPillarSlugs, getPillarMeta, Pillar } from '@/lib/data';
import { WisdomCard } from '@/components/Card';

export async function generateStaticParams() { return getAllPillarSlugs(); }
export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }) {
  const { pillar } = await params;
  const m = getPillarMeta(pillar);
  return { title: m?.label ?? 'Wisdom', description: m?.description };
}

const ACCENT: Record<string, { color: string; rgb: string; quote: string; attr: string }> = {
  african: { color:'#C0832A', rgb:'192,131,42', quote:'Ubuntu: I am because we are.',                                                attr:'Nguni Bantu philosophy'     },
  eastern: { color:'#C44B4B', rgb:'196,75,75',  quote:'When you realize there is nothing lacking, the whole world belongs to you.',  attr:'Laozi, Tao Te Ching'        },
  modern:  { color:'#2A7FC0', rgb:'42,127,192', quote:'The body keeps the score — and it always tells the truth.',                   attr:'Bessel van der Kolk, MD'    },
};
const VALID: Pillar[] = ['african','eastern','modern'];

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const { pillar: rawPillar } = await params;
  const pillar = rawPillar as Pillar;
  if (!VALID.includes(pillar)) return notFound();

  const items = getAllForPillar(pillar);
  const meta  = getPillarMeta(pillar);
  const a     = ACCENT[pillar];

  return (
    <div style={{ minHeight:'100svh', paddingBottom:'80px' }}>
      <div style={{ borderBottom:'1px solid var(--c-border)', position:'relative', overflow:'hidden', marginBottom:'52px' }}>
        <div style={{ position:'absolute', inset:0, background:`radial-gradient(ellipse at 20% 50%,rgba(${a.rgb},0.07) 0%,transparent 60%)`, pointerEvents:'none' }} />
        <div className="container" style={{ padding:'56px 24px', position:'relative' }}>
          <Link href="/" style={{ fontSize:'0.82rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', opacity:0.7, marginBottom:'28px', display:'inline-block' }}>← Sanctuary</Link>
          <div style={{ display:'flex', alignItems:'center', gap:'18px', marginBottom:'18px', flexWrap:'wrap' }}>
            <div style={{ width:'62px', height:'62px', borderRadius:'18px', background:`rgba(${a.rgb},0.14)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem', flexShrink:0 }}>{meta?.icon}</div>
            <div>
              <p className="label-sm" style={{ color:a.color, marginBottom:'6px' }}>Knowledge Pillar</p>
              <h1 className="heading-1" style={{ color:'var(--c-ivory)' }}>{meta?.label}</h1>
            </div>
          </div>
          <p className="font-body" style={{ fontSize:'0.92rem', color:'var(--c-ivory-dim)', maxWidth:'520px', lineHeight:1.78, paddingLeft:'16px', borderLeft:`2px solid rgba(${a.rgb},0.42)`, marginBottom:'22px', marginLeft:'80px' }}>
            {meta?.description}
          </p>
          <blockquote className="font-heading" style={{ fontSize:'clamp(1rem,2.5vw,1.3rem)', fontStyle:'italic', color:a.color, opacity:0.82, marginLeft:'80px' }}>
            &ldquo;{a.quote}&rdquo;
            <span className="font-body" style={{ display:'block', fontSize:'0.75rem', fontStyle:'normal', color:'var(--c-ivory-dim)', marginTop:'5px', opacity:0.45 }}>— {a.attr}</span>
          </blockquote>
        </div>
      </div>
      <div className="container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px', flexWrap:'wrap', gap:'12px' }}>
          <h2 className="font-heading" style={{ fontSize:'1.4rem', fontWeight:400, color:'var(--c-ivory)' }}>{items.length} Practices</h2>
          <span style={{ fontSize:'0.72rem', fontFamily:'var(--font-inter)', padding:'4px 12px', borderRadius:'100px', border:`1px solid rgba(${a.rgb},0.3)`, color:a.color, background:`rgba(${a.rgb},0.08)` }}>{meta?.icon} {meta?.label}</span>
        </div>
        <div className="bento-grid">
          {items.map(item => <WisdomCard key={item.slug} item={item} pillar={pillar} accentColor={a.color} accentRgb={a.rgb} />)}
        </div>
      </div>
    </div>
  );
}
