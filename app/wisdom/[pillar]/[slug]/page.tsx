import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllItemSlugs, getItemBySlug, getPillarMeta, Pillar } from '@/lib/data';

export async function generateStaticParams() { return getAllItemSlugs(); }
export async function generateMetadata({ params }: { params: Promise<{ pillar: string; slug: string }> }) {
  const { pillar, slug } = await params;
  const item = getItemBySlug(pillar as Pillar, slug);
  return { title: item?.title ?? 'Practice' };
}

const ACCENT: Record<string, { color: string; rgb: string }> = {
  african: { color:'#C0832A', rgb:'192,131,42' },
  eastern: { color:'#C44B4B', rgb:'196,75,75'  },
  modern:  { color:'#2A7FC0', rgb:'42,127,192' },
};
const VALID: Pillar[] = ['african','eastern','modern'];

export default async function WisdomDetailPage({ params }: { params: Promise<{ pillar: string; slug: string }> }) {
  const { pillar: rawPillar, slug } = await params;
  const pillar = rawPillar as Pillar;
  if (!VALID.includes(pillar)) return notFound();
  const item = getItemBySlug(pillar, slug);
  if (!item) return notFound();
  const meta = getPillarMeta(pillar);
  const a = ACCENT[pillar];

  return (
    <div style={{ minHeight:'100svh', paddingBottom:'80px' }}>
      <div className="container-sm">
        <nav style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'0.82rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', marginBottom:'36px', paddingTop:'32px', flexWrap:'wrap' }}>
          <Link href="/" style={{ opacity:0.65 }}>Sanctuary</Link>
          <span style={{ opacity:0.3 }}>/</span>
          <Link href={`/wisdom/${pillar}`} style={{ opacity:0.65 }}>{meta?.label}</Link>
          <span style={{ opacity:0.3 }}>/</span>
          <span style={{ color:'var(--c-ivory)' }}>{item.title}</span>
        </nav>
        <header style={{ marginBottom:'36px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'18px' }}>
            <span style={{ fontSize:'2.4rem', width:'60px', height:'60px', borderRadius:'16px', background:`rgba(${a.rgb},0.14)`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>{item.icon}</span>
            <div>
              <span className="category-pill">{item.category}</span>
              <p className="font-body" style={{ fontSize:'0.72rem', color:'var(--c-ivory-dim)', marginTop:'5px', opacity:0.55 }}>📍 {item.region}</p>
            </div>
          </div>
          <h1 className="heading-1" style={{ color:'var(--c-ivory)', marginBottom:'16px' }}>{item.title}</h1>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
            {item.benefits.map(b => (
              <span key={b} style={{ fontSize:'0.72rem', fontFamily:'var(--font-inter)', padding:'4px 12px', borderRadius:'100px', border:`1px solid rgba(${a.rgb},0.36)`, color:a.color, background:`rgba(${a.rgb},0.08)` }}>{b}</span>
            ))}
          </div>
        </header>
        <div className="divider-gold" style={{ marginBottom:'36px' }} />
        <section style={{ marginBottom:'32px' }}>
          <p className="font-body" style={{ fontSize:'1rem', color:'var(--c-ivory)', lineHeight:1.88, opacity:0.92 }}>{item.description}</p>
        </section>
        <section style={{ marginBottom:'32px' }}>
          <h2 className="heading-3" style={{ color:'var(--c-ivory)', marginBottom:'14px' }}>Cultural Context</h2>
          <div style={{ background:`rgba(${a.rgb},0.07)`, borderLeft:`2px solid rgba(${a.rgb},0.45)`, borderRadius:'0 14px 14px 0', padding:'20px 22px' }}>
            <p className="font-body" style={{ fontSize:'0.9rem', color:'var(--c-ivory-dim)', lineHeight:1.82 }}>{item.culturalContext}</p>
          </div>
        </section>
        <section style={{ marginBottom:'32px' }}>
          <h2 className="heading-3" style={{ color:'var(--c-ivory)', marginBottom:'20px' }}>The Practice</h2>
          <ol style={{ listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:'14px' }}>
            {item.instructions.map((step, i) => (
              <li key={i} style={{ display:'flex', gap:'14px', alignItems:'flex-start' }}>
                <span style={{ flexShrink:0, width:'30px', height:'30px', borderRadius:'50%', background:`rgba(${a.rgb},0.18)`, color:a.color, fontFamily:'var(--font-cormorant)', fontSize:'1rem', fontWeight:500, display:'flex', alignItems:'center', justifyContent:'center' }}>{i+1}</span>
                <p className="font-body" style={{ fontSize:'0.9rem', color:'var(--c-ivory)', lineHeight:1.82, paddingTop:'3px', opacity:0.88 }}>{step}</p>
              </li>
            ))}
          </ol>
        </section>
        {item.scienceNote && (
          <section style={{ marginBottom:'32px' }}>
            <div className="card-flat" style={{ padding:'18px 20px', display:'flex', gap:'14px' }}>
              <span style={{ fontSize:'1.4rem', flexShrink:0 }}>🔬</span>
              <div>
                <h3 className="font-heading" style={{ fontSize:'1rem', color:'var(--c-gold)', marginBottom:'7px' }}>Science Note</h3>
                <p className="font-body" style={{ fontSize:'0.84rem', color:'var(--c-ivory-dim)', lineHeight:1.76 }}>{item.scienceNote}</p>
              </div>
            </div>
          </section>
        )}
        <section style={{ marginBottom:'40px' }}>
          <div style={{ background:'rgba(192,68,28,0.06)', border:'1px solid rgba(192,68,28,0.22)', borderRadius:'14px', padding:'16px 18px', display:'flex', gap:'12px' }}>
            <span style={{ fontSize:'1.1rem', flexShrink:0 }}>⚕</span>
            <div>
              <p style={{ fontSize:'0.62rem', fontFamily:'var(--font-inter)', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--c-ember)', marginBottom:'5px', opacity:0.85 }}>Medical Disclaimer</p>
              <p className="font-body" style={{ fontSize:'0.82rem', color:'var(--c-ivory-dim)', lineHeight:1.72 }}>{item.disclaimer}</p>
            </div>
          </div>
        </section>
        <div style={{ display:'flex', gap:'12px', paddingTop:'24px', borderTop:'1px solid var(--c-border)' }}>
          <Link href={`/wisdom/${pillar}`} className="btn-ghost" style={{ flex:1, justifyContent:'center' }}>← {meta?.label}</Link>
          <Link href="/" className="btn-primary" style={{ flex:1, justifyContent:'center' }}>Sanctuary</Link>
        </div>
      </div>
    </div>
  );
}
