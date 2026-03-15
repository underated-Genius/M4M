import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllNutritionSlugs, getNutritionBySlug } from '@/lib/data';

export async function generateStaticParams() { return getAllNutritionSlugs(); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getNutritionBySlug(slug);
  return { title: item?.title ?? 'Food' };
}

export default async function NutritionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getNutritionBySlug(slug);
  if (!item) return notFound();

  return (
    <div style={{ minHeight:'100svh', paddingBottom:'80px' }}>
      <div className="container-sm">
        <nav style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'0.82rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', marginBottom:'36px', paddingTop:'32px', flexWrap:'wrap' }}>
          <Link href="/" style={{ opacity:0.65 }}>Sanctuary</Link>
          <span style={{ opacity:0.3 }}>/</span>
          <Link href="/nutrition" style={{ opacity:0.65 }}>Nutrition</Link>
          <span style={{ opacity:0.3 }}>/</span>
          <span style={{ color:'var(--c-ivory)' }}>{item.title}</span>
        </nav>
        <header style={{ marginBottom:'36px' }}>
          <div style={{ fontSize:'4.5rem', lineHeight:1, marginBottom:'20px' }}>{item.emoji}</div>
          <div style={{ display:'flex', alignItems:'flex-start', gap:'14px', flexWrap:'wrap', marginBottom:'12px' }}>
            <h1 className="heading-1" style={{ color:'var(--c-ivory)' }}>{item.title}</h1>
            <div style={{ display:'flex', gap:'2px', paddingTop:'10px' }}>
              {Array.from({length:5},(_,i) => <span key={i} className={i<item.rating?'star-filled':'star-empty'} style={{ fontSize:'1rem' }}>★</span>)}
            </div>
          </div>
          <p className="font-body" style={{ fontSize:'0.75rem', color:'var(--c-ivory-dim)', opacity:0.52, marginBottom:'14px' }}>📍 {item.origin}</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'7px' }}>
            {item.category.map(c => (
              <span key={c} style={{ fontSize:'0.7rem', fontFamily:'var(--font-inter)', padding:'4px 11px', borderRadius:'100px', background:'rgba(92,128,80,0.12)', color:'var(--c-sage)', border:'1px solid rgba(92,128,80,0.28)' }}>{c}</span>
            ))}
          </div>
        </header>
        <div className="divider-gold" style={{ marginBottom:'36px' }} />
        <section style={{ marginBottom:'30px' }}>
          <p className="font-body" style={{ fontSize:'0.97rem', color:'var(--c-ivory)', lineHeight:1.88, opacity:0.92 }}>{item.description}</p>
        </section>
        <section style={{ marginBottom:'30px' }}>
          <h2 className="heading-3" style={{ color:'var(--c-ivory)', marginBottom:'14px' }}>Key Nutrients</h2>
          <ul style={{ listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:'9px' }}>
            {item.nutrients.map((n,i) => (
              <li key={i} style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'0.84rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)' }}>
                <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--c-sage)', flexShrink:0 }} />{n}
              </li>
            ))}
          </ul>
        </section>
        <section style={{ marginBottom:'30px' }}>
          <h2 className="heading-3" style={{ color:'var(--c-ivory)', marginBottom:'12px' }}>How to Use It</h2>
          <div style={{ background:'rgba(92,128,80,0.07)', borderLeft:'2px solid rgba(92,128,80,0.42)', borderRadius:'0 14px 14px 0', padding:'18px 22px' }}>
            <p className="font-body" style={{ fontSize:'0.9rem', color:'var(--c-ivory)', lineHeight:1.82, opacity:0.88 }}>{item.howToEat}</p>
          </div>
        </section>
        {item.scienceNote && (
          <section style={{ marginBottom:'30px' }}>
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
          <div style={{ background:'rgba(192,68,28,0.05)', border:'1px solid rgba(192,68,28,0.2)', borderRadius:'12px', padding:'14px 18px', display:'flex', gap:'12px' }}>
            <span style={{ fontSize:'1rem', flexShrink:0 }}>⚕</span>
            <p className="font-body" style={{ fontSize:'0.8rem', color:'var(--c-ivory-dim)', lineHeight:1.72 }}>Food information is educational only. Consult a registered dietitian or physician for personalised advice.</p>
          </div>
        </section>
        <div style={{ display:'flex', gap:'12px', paddingTop:'24px', borderTop:'1px solid var(--c-border)' }}>
          <Link href="/nutrition" className="btn-ghost" style={{ flex:1, justifyContent:'center' }}>← All Foods</Link>
          <Link href="/" className="btn-primary" style={{ flex:1, justifyContent:'center' }}>Sanctuary</Link>
        </div>
      </div>
    </div>
  );
}
