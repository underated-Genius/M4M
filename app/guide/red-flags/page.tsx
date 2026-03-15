import Link from 'next/link';

const STATS = [
  { n:'52%',  l:'of men aged 40–70 have some degree of ED',                       icon:'📊' },
  { n:'3–5',  l:'years before a cardiac event, ED often appears as a warning sign',icon:'❤️' },
  { n:'3.5×', l:'more likely to have ED if you have Type 2 diabetes',              icon:'🩸' },
  { n:'44%',  l:'higher risk of major cardiac events in men with ED',              icon:'🫀' },
  { n:'70%',  l:'of ED cases have a physical (vascular) underlying cause',         icon:'🔬' },
  { n:'30%',  l:'of ED cases resolve with lifestyle changes alone',                icon:'✨' },
];

const CONNECTIONS = [
  { name:'Type 2 Diabetes',       icon:'🩸', color:'#C0832A', rgb:'192,131,42',
    risk:'3.5× higher ED risk',
    mechanism:'Elevated blood sugar damages the small blood vessels (microangiopathy) and nerves (neuropathy) that control erections. Both pathways are required for healthy erectile function.',
    action:'Check fasting glucose + HbA1c annually' },
  { name:'Cardiovascular Disease', icon:'🫀', color:'#C44B4B', rgb:'196,75,75',
    risk:'ED precedes heart disease by 3–5 years',
    mechanism:'Atherosclerosis affects penile arteries first — they are 1–2mm diameter versus 3–4mm coronary arteries. The penis is essentially a barometer for arterial health throughout the body.',
    action:'Check blood pressure + full lipid panel' },
  { name:'High Blood Pressure',    icon:'💉', color:'#C0441C', rgb:'192,68,28',
    risk:'2× higher ED risk',
    mechanism:'Hypertension damages the arterial endothelium and reduces nitric oxide availability, directly impairing the erectile reflex. Many antihypertensive medications also impair erections as a side effect.',
    action:'Monitor blood pressure — target below 120/80' },
  { name:'Low Testosterone',       icon:'🧬', color:'#7A4FC0', rgb:'122,79,192',
    risk:'Affects ~40% of men over 45',
    mechanism:'Testosterone supports both libido and the nitric oxide pathway. Hypogonadism causes reduced desire, impaired erections, fatigue, and low mood — all highly treatable once diagnosed.',
    action:'Morning testosterone test (7–11am is optimal)' },
  { name:'Depression & Anxiety',   icon:'🧠', color:'#2A7FC0', rgb:'42,127,192',
    risk:'Up to 90% of depressed men experience sexual dysfunction',
    mechanism:'The brain is the primary sexual organ. Depression depletes dopamine and serotonin; anxiety activates the sympathetic nervous system — the direct physiological opponent of erections.',
    action:'Speak to a mental health professional' },
  { name:'Sleep Apnea',            icon:'😴', color:'#4A6741', rgb:'74,103,65',
    risk:'4× higher ED risk',
    mechanism:'Repeated oxygen desaturation disrupts REM sleep, preventing nocturnal erections that oxygenate and maintain penile tissue. Sleep apnea also suppresses testosterone significantly.',
    action:'Sleep study if you snore or wake unrefreshed' },
];

const RED_FLAGS = [
  'ED that appears suddenly in a previously healthy man',
  'ED accompanied by chest pain, shortness of breath, or leg pain during exertion',
  'ED alongside unusual fatigue, significant weight change, or loss of body hair',
  'ED in any man under 40 without an obvious lifestyle cause',
  'Painful erections, or erections that persist and will not subside',
  'Blood in urine or semen',
  'Progressive penile curvature or painful plaques (Peyronie\'s disease)',
];

const CHECKLIST = [
  ['Blood pressure',          'Target: below 120/80 mmHg'],
  ['Fasting glucose',         'Target: below 100 mg/dL'],
  ['HbA1c',                   'Target: below 5.7%'],
  ['Full cholesterol panel',  'LDL target: below 100 mg/dL'],
  ['Morning testosterone',    'Normal: 300–1000 ng/dL'],
  ['TSH (thyroid function)',   'Normal: 0.4–4.0 mIU/L'],
  ['Vitamin D',               'Optimal: 40–60 ng/mL'],
  ['PSA (men over 50)',        'Discuss frequency with your doctor'],
];

export default function RedFlagsPage() {
  return (
    <div style={{ minHeight:'100svh', paddingBottom:'80px' }}>
      <div style={{ maxWidth:'860px', margin:'0 auto', padding:'0 24px' }}>
        {/* Header */}
        <div style={{ paddingTop:'36px', marginBottom:'48px' }}>
          <Link href="/" style={{ fontSize:'0.82rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', opacity:0.7, marginBottom:'24px', display:'inline-block' }}>← Sanctuary</Link>
          <p className="label-sm" style={{ color:'var(--c-ember)', opacity:0.85, marginBottom:'10px' }}>Wellness Guide</p>
          <h1 className="heading-1" style={{ color:'var(--c-ivory)', marginBottom:'16px' }}>What ED Is Really Telling You</h1>
          <p className="font-body" style={{ fontSize:'0.97rem', color:'var(--c-ivory-dim)', lineHeight:1.82, maxWidth:'600px' }}>
            Erectile dysfunction is rarely "just ED." In 70% of cases it reflects an underlying physical condition — most commonly vascular disease. Understanding these connections could save your life.
          </p>
        </div>

        {/* Stats grid */}
        <section style={{ marginBottom:'60px' }}>
          <h2 className="heading-2" style={{ color:'var(--c-ivory)', marginBottom:'22px' }}>The Numbers Every Man Should Know</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:'12px' }}>
            {STATS.map(({ n, l, icon }) => (
              <div key={n} className="card" style={{ padding:'22px', textAlign:'center' }}>
                <div style={{ fontSize:'1.8rem', marginBottom:'8px' }}>{icon}</div>
                <div className="font-heading" style={{ fontSize:'2.2rem', fontWeight:300, color:'var(--c-gold)', lineHeight:1, marginBottom:'8px' }}>{n}</div>
                <p className="font-body" style={{ fontSize:'0.77rem', color:'var(--c-ivory-dim)', lineHeight:1.62 }}>{l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Connections */}
        <section style={{ marginBottom:'60px' }}>
          <h2 className="heading-2" style={{ color:'var(--c-ivory)', marginBottom:'8px' }}>ED & Its Hidden Partners</h2>
          <p className="font-body" style={{ fontSize:'0.88rem', color:'var(--c-ivory-dim)', lineHeight:1.72, marginBottom:'24px' }}>
            Treating the underlying condition often improves sexual function — without any medication specifically targeting ED.
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {CONNECTIONS.map(({ name, icon, color, rgb, risk, mechanism, action }) => (
              <div key={name} className="card" style={{ padding:'22px' }}>
                <div style={{ display:'flex', gap:'18px', flexWrap:'wrap' }}>
                  <div style={{ minWidth:'155px', flexShrink:0 }}>
                    <div style={{ width:'44px', height:'44px', borderRadius:'12px', background:`rgba(${rgb},0.14)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.35rem', marginBottom:'10px' }}>{icon}</div>
                    <h3 className="font-heading" style={{ fontSize:'1.1rem', color:'var(--c-ivory)', marginBottom:'8px', fontWeight:500 }}>{name}</h3>
                    <span style={{ fontSize:'0.67rem', fontFamily:'var(--font-inter)', padding:'3px 9px', borderRadius:'100px', border:`1px solid rgba(${rgb},0.32)`, color, background:`rgba(${rgb},0.09)` }}>{risk}</span>
                  </div>
                  <div style={{ flex:1, minWidth:'200px' }}>
                    <p className="label-sm" style={{ color:'var(--c-ivory-dim)', opacity:0.38, marginBottom:'8px' }}>Mechanism</p>
                    <p className="font-body" style={{ fontSize:'0.85rem', color:'var(--c-ivory-dim)', lineHeight:1.75, marginBottom:'13px' }}>{mechanism}</p>
                    <div style={{ display:'inline-flex', alignItems:'center', gap:'6px', fontSize:'0.77rem', fontFamily:'var(--font-inter)', padding:'6px 13px', borderRadius:'9px', background:`rgba(${rgb},0.08)`, color }}>
                      → {action}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Red flags */}
        <section style={{ marginBottom:'60px' }}>
          <h2 className="heading-2" style={{ color:'var(--c-ivory)', marginBottom:'16px' }}>🚨 Seek Medical Attention If You Notice:</h2>
          <div style={{ background:'rgba(192,68,28,0.06)', border:'1px solid rgba(192,68,28,0.24)', borderRadius:'18px', padding:'26px' }}>
            <ul style={{ listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:'13px' }}>
              {RED_FLAGS.map((flag, i) => (
                <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:'12px', fontSize:'0.87rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', lineHeight:1.62 }}>
                  <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--c-ember)', marginTop:'6px', flexShrink:0 }} />
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Annual checklist */}
        <section style={{ marginBottom:'60px' }}>
          <h2 className="heading-2" style={{ color:'var(--c-ivory)', marginBottom:'8px' }}>Your Annual Health Checklist</h2>
          <p className="font-body" style={{ fontSize:'0.87rem', color:'var(--c-ivory-dim)', lineHeight:1.72, marginBottom:'22px' }}>
            Every man over 30 should request these tests annually. Most take 10 minutes and can detect serious conditions early.
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))', gap:'10px' }}>
            {CHECKLIST.map(([test, target]) => (
              <div key={test} className="card-flat" style={{ padding:'14px 16px', display:'flex', alignItems:'center', gap:'12px' }}>
                <span style={{ width:'16px', height:'16px', borderRadius:'4px', border:'1.5px solid var(--c-border)', flexShrink:0 }} />
                <div>
                  <p className="font-body" style={{ fontSize:'0.85rem', color:'var(--c-ivory)' }}>{test}</p>
                  <p className="font-body" style={{ fontSize:'0.72rem', color:'var(--c-ivory-dim)', opacity:0.5 }}>{target}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTAs */}
        <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
          <Link href="/guide/symptom-checker" className="btn-primary" style={{ flex:1, justifyContent:'center', minWidth:'180px' }}>Take the Wellness Check →</Link>
          <Link href="/wisdom/modern" className="btn-ghost" style={{ flex:1, justifyContent:'center', minWidth:'180px' }}>Explore Modern Science</Link>
        </div>
      </div>
    </div>
  );
}
