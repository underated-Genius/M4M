import Link from 'next/link';

const PILLARS = [
  { slug:'african',   label:'African Wisdom',      icon:'🌍', color:'#C0832A', rgb:'192,131,42', desc:'Herbal traditions, Ubuntu philosophy, and ancestral practices from across the African continent.', count:10, href:'/wisdom/african'          },
  { slug:'eastern',   label:'Eastern Traditions',  icon:'🏯', color:'#C44B4B', rgb:'196,75,75',  desc:'Taoist, Tantric, Ayurvedic and Asian healing arts refined over thousands of years.',             count:10, href:'/wisdom/eastern'          },
  { slug:'modern',    label:'Modern Science',       icon:'🔬', color:'#2A7FC0', rgb:'42,127,192', desc:'Evidence-based protocols from sexual medicine, endocrinology, and sports science.',               count:10, href:'/wisdom/modern'           },
  { slug:'nutrition', label:'Power Nutrition',      icon:'🥗', color:'#5C8050', rgb:'92,128,80',  desc:'20 foods proven to support testosterone, blood flow, and male vitality.',                         count:20, href:'/nutrition'                },
  { slug:'guide',     label:'Wellness Guide',       icon:'🩺', color:'#7A4FC0', rgb:'122,79,192', desc:'IIEF-5 symptom checker, red flag guide, and interactive breath pacer.',                           count:3,  href:'/guide/symptom-checker'   },
];

const TOOLS = [
  { href:'/guide/symptom-checker', icon:'🩺', title:'IIEF-5 Wellness Check',   desc:'5 clinical questions scored on the internationally validated IIEF-5 scale. Anonymous, instant, educational.' },
  { href:'/guide/red-flags',       icon:'🚨', title:'Red Flags to Know',        desc:'The critical links between ED, heart disease, and diabetes every man should understand.' },
  { href:'/guide/breathwork',      icon:'🫁', title:'Interactive Breath Pacer', desc:'Box breathing, 4-7-8, and coherent patterns — the fastest way to calm performance anxiety.' },
  { href:'/nutrition',             icon:'🥗', title:'Power Nutrition Guide',    desc:'20 foods scientifically linked to higher testosterone, better blood flow, and enhanced vitality.' },
];

export default function Home() {
  return (
    <div className="hero-bg grain-overlay" style={{ minHeight: '100svh' }}>

      {/* ─── HERO ─────────────────────────────────────── */}
      <section style={{
        minHeight: '100svh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '80px 24px 60px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        {/* Ambient glow orbs */}
        <div style={{ position:'absolute', pointerEvents:'none', top:'18%', left:'6%', width:'520px', height:'520px', background:'radial-gradient(circle,rgba(184,155,94,0.06) 0%,transparent 65%)', filter:'blur(60px)' }} />
        <div style={{ position:'absolute', pointerEvents:'none', bottom:'20%', right:'5%', width:'380px', height:'380px', background:'radial-gradient(circle,rgba(92,128,80,0.055) 0%,transparent 65%)', filter:'blur(50px)' }} />
        <div style={{ position:'absolute', pointerEvents:'none', top:'55%', left:'50%', width:'700px', height:'160px', transform:'translate(-50%,-50%)', background:'radial-gradient(ellipse,rgba(184,155,94,0.022) 0%,transparent 70%)', filter:'blur(28px)' }} />

        {/* Content */}
        <div style={{ maxWidth:'700px', margin:'0 auto', position:'relative', zIndex:1 }}>
          {/* Eyebrow */}
          <div className="section-eyebrow" style={{ marginBottom:'32px' }}>
            <span className="label-sm" style={{ color:'var(--c-gold)' }}>A Global Sanctuary for Men</span>
          </div>

          {/* Title */}
          <h1 className="display-1" style={{ color:'var(--c-ivory)', marginBottom:'10px' }}>M4M</h1>
          <p className="font-heading" style={{ fontSize:'clamp(1.1rem,3vw,1.75rem)', fontWeight:300, color:'var(--c-gold-light)', letterSpacing:'0.28em', marginBottom:'32px' }}>
            Men4Men
          </p>

          {/* Gold rule */}
          <div className="gold-rule" style={{ marginBottom:'32px' }} />

          {/* Description */}
          <p className="font-body" style={{ fontSize:'clamp(0.9rem,2vw,1.05rem)', color:'var(--c-ivory-dim)', lineHeight:1.9, maxWidth:'520px', margin:'0 auto 48px' }}>
            Ancient wisdom meets modern science. Sexual health practices from Africa, Asia and beyond —
            curated, evidence-informed, and offered with dignity.
          </p>

          {/* CTA pair */}
          <div style={{ display:'flex', gap:'14px', justifyContent:'center', flexWrap:'wrap' }}>
            <Link href="#pillars" className="btn-primary" style={{ fontSize:'0.85rem' }}>Explore the Sanctuary</Link>
            <Link href="/guide/symptom-checker" className="btn-ghost" style={{ fontSize:'0.85rem' }}>Wellness Check →</Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="anim-scroll" style={{ position:'absolute', bottom:'36px', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' }}>
          <div style={{ width:'1px', height:'48px', background:'linear-gradient(to bottom,rgba(184,155,94,0.5),transparent)' }} />
          <span className="label-sm" style={{ color:'var(--c-ivory-dim)', opacity:0.3 }}>Scroll</span>
        </div>
      </section>

      {/* ─── STATS STRIP ──────────────────────────────── */}
      <div style={{ borderTop:'1px solid var(--c-border)', borderBottom:'1px solid var(--c-border)', padding:'36px 0' }}>
        <div className="container" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)' }}>
          {[
            { n:'30+',  l:'Global practices', icon:'🌍' },
            { n:'20+',  l:'Power foods',       icon:'🥗' },
            { n:'100%', l:'Evidence-cited',    icon:'🔬' },
            { n:'Free', l:'Always',            icon:'🔒' },
          ].map(({ n, l, icon }, i) => (
            <div key={n} style={{ textAlign:'center', padding:'0 12px', borderRight: i<3 ? '1px solid var(--c-border)' : 'none' }}>
              <div style={{ fontSize:'1.7rem', marginBottom:'6px' }}>{icon}</div>
              <div className="font-heading" style={{ fontSize:'2rem', fontWeight:300, color:'var(--c-gold)', lineHeight:1, marginBottom:'4px' }}>{n}</div>
              <div className="font-body" style={{ fontSize:'0.73rem', color:'var(--c-ivory-dim)', opacity:0.7 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── KNOWLEDGE PILLARS ────────────────────────── */}
      <section id="pillars" className="section">
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'52px' }}>
            <div className="section-eyebrow"><span className="label-sm" style={{ color:'var(--c-gold)' }}>Knowledge Pillars</span></div>
            <h2 className="heading-1" style={{ color:'var(--c-ivory)' }}>Five Traditions. One Path.</h2>
            <div className="gold-rule" style={{ marginTop:'22px' }} />
          </div>

          <div className="bento-grid">
            {PILLARS.map(({ slug, label, icon, color, rgb, desc, count, href }) => (
              <Link key={slug} href={href} style={{ textDecoration:'none', display:'block', height:'100%' }}>
                <div className="card" style={{ padding:'26px', height:'100%', display:'flex', flexDirection:'column', gap:'14px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div style={{ width:'50px', height:'50px', borderRadius:'14px', background:`rgba(${rgb},0.14)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.55rem' }}>
                      {icon}
                    </div>
                    <span style={{ fontSize:'0.67rem', fontFamily:'var(--font-inter)', padding:'3px 10px', borderRadius:'100px', border:`1px solid rgba(${rgb},0.3)`, color, background:`rgba(${rgb},0.09)` }}>
                      {count} items
                    </span>
                  </div>
                  <div style={{ flex:1 }}>
                    <h3 className="font-heading" style={{ fontSize:'1.25rem', fontWeight:500, color:'var(--c-ivory)', marginBottom:'8px', lineHeight:1.2 }}>{label}</h3>
                    <p className="font-body" style={{ fontSize:'0.83rem', color:'var(--c-ivory-dim)', lineHeight:1.72 }}>{desc}</p>
                  </div>
                  <div style={{ paddingTop:'12px', borderTop:'1px solid var(--c-border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span className="label-sm" style={{ color:'var(--c-ivory-dim)', opacity:0.4 }}>{count} practices</span>
                    <span className="font-body" style={{ fontSize:'0.72rem', color }}>Explore →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WELLNESS TOOLS ───────────────────────────── */}
      <section className="section-sm" style={{ borderTop:'1px solid var(--c-border)' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:'40px' }}>
            <div className="section-eyebrow"><span className="label-sm" style={{ color:'var(--c-gold)' }}>Wellness Tools</span></div>
            <h2 className="heading-2" style={{ color:'var(--c-ivory)' }}>Know Your Health</h2>
          </div>
          <div className="bento-grid-2">
            {TOOLS.map(({ href, icon, title, desc }) => (
              <Link key={href} href={href} style={{ textDecoration:'none', display:'block', height:'100%' }}>
                <div className="card" style={{ padding:'26px', display:'flex', gap:'18px', alignItems:'flex-start', height:'100%' }}>
                  <span style={{ fontSize:'2rem', flexShrink:0, lineHeight:1 }}>{icon}</span>
                  <div>
                    <h3 className="font-heading" style={{ fontSize:'1.2rem', fontWeight:500, color:'var(--c-ivory)', marginBottom:'8px' }}>{title}</h3>
                    <p className="font-body" style={{ fontSize:'0.83rem', color:'var(--c-ivory-dim)', lineHeight:1.7 }}>{desc}</p>
                    <span className="font-body" style={{ fontSize:'0.73rem', color:'var(--c-gold)', marginTop:'12px', display:'inline-block' }}>Open →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY QUOTE ─────────────────────────── */}
      <section style={{ padding:'80px 24px 100px', textAlign:'center' }}>
        <div style={{ maxWidth:'580px', margin:'0 auto' }}>
          <div className="gold-rule" style={{ marginBottom:'40px' }} />
          <blockquote className="font-heading" style={{ fontSize:'clamp(1.3rem,3vw,1.85rem)', fontWeight:300, fontStyle:'italic', color:'var(--c-ivory)', lineHeight:1.55, opacity:0.92, marginBottom:'18px' }}>
            "Sexual health is not a luxury or a taboo — it is a window into your whole body's health."
          </blockquote>
          <p className="font-body" style={{ fontSize:'0.82rem', color:'var(--c-ivory-dim)', opacity:0.6 }}>
            M4M exists to break the silence, bridge traditions, and empower men with knowledge.
          </p>
        </div>
      </section>

    </div>
  );
}
