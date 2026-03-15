'use client';
import { useState } from 'react';
import Link from 'next/link';

const Qs = [
  { id:1, q:'How do you rate your confidence that you could get and keep an erection?',
    opts:[{v:1,l:'Very low'},{v:2,l:'Low'},{v:3,l:'Moderate'},{v:4,l:'High'},{v:5,l:'Very high'}] },
  { id:2, q:'When you had erections with sexual stimulation, how often were your erections hard enough for penetration?',
    opts:[{v:1,l:'Almost never / never'},{v:2,l:'A few times (less than half the time)'},{v:3,l:'Sometimes (about half the time)'},{v:4,l:'Most times (more than half the time)'},{v:5,l:'Almost always / always'}] },
  { id:3, q:'During sexual intercourse, how often were you able to maintain your erection after penetration?',
    opts:[{v:1,l:'Almost never / never'},{v:2,l:'A few times (less than half the time)'},{v:3,l:'Sometimes (about half the time)'},{v:4,l:'Most times (more than half the time)'},{v:5,l:'Almost always / always'}] },
  { id:4, q:'During sexual intercourse, how difficult was it to maintain your erection to completion?',
    opts:[{v:1,l:'Extremely difficult'},{v:2,l:'Very difficult'},{v:3,l:'Difficult'},{v:4,l:'Slightly difficult'},{v:5,l:'Not difficult'}] },
  { id:5, q:'When you attempted sexual intercourse, how often was it satisfactory for you?',
    opts:[{v:1,l:'Almost never / never'},{v:2,l:'A few times (less than half the time)'},{v:3,l:'Sometimes (about half the time)'},{v:4,l:'Most times (more than half the time)'},{v:5,l:'Almost always / always'}] },
];

const ZONES = [
  { min:22, max:25, label:'No ED Detected',     range:'22–25', color:'#B89B5E', rgb:'184,155,94', icon:'✨', headline:'Thriving',
    desc:'Your responses indicate healthy erectile function. The M4M sanctuary is here to help you maintain and deepen your vitality.',
    steps:['Explore African and Eastern traditions for depth and longevity.','Review the testosterone optimisation protocol to stay strong as you age.','Check in with the Nutrition guide — prevention is always easier than cure.'],
    alert:false },
  { min:17, max:21, label:'Mild ED',             range:'17–21', color:'#5C8050', rgb:'92,128,80',  icon:'🟢', headline:'Wellness Zone',
    desc:'Mild occasional difficulty — very common and often stress or sleep related. Proactive wellness practices will serve you well.',
    steps:['Manage stress with daily breathwork and nature time.','Review sleep quality — even mild disruption impairs erectile function.','Explore Eastern traditions for mindset and presence practices.','Use the Nutrition guide to add testosterone-supporting foods daily.'],
    alert:false },
  { min:12, max:16, label:'Mild–Moderate ED',    range:'12–16', color:'#B8A02A', rgb:'184,160,42', icon:'🟡', headline:'Exploration Zone',
    desc:'Mild-to-moderate erectile difficulty. Lifestyle and wellness interventions are likely to make a significant difference here.',
    steps:['Optimise testosterone with the protocol in the Modern Science section.','Prioritise 7–9 hours of sleep every night — consistent schedule matters.','Start pelvic floor exercises — results emerge in 4–6 weeks.','Address performance anxiety with daily mindfulness and breathwork.','Add nitric oxide foods daily: beets, leafy greens, watermelon.'],
    alert:false },
  { min:8,  max:11, label:'Moderate ED',         range:'8–11',  color:'#C0832A', rgb:'192,131,42', icon:'🔶', headline:'Consultation Zone',
    desc:'Moderate ED warrants medical evaluation alongside lifestyle changes. The vast majority of men respond well to treatment.',
    steps:['Schedule a check-up with your doctor to rule out underlying causes.','Request: testosterone, fasting glucose, blood pressure, lipid panel.','Begin the M4M lifestyle protocol: sleep, resistance training, clean diet.','Start pelvic floor rehabilitation — 6–8 weeks to meaningful results.','Explore breathwork and mindfulness for performance anxiety.'],
    alert:true },
  { min:5,  max:7,  label:'Severe ED',           range:'5–7',   color:'#C0441C', rgb:'192,68,28',  icon:'🚨', headline:'Medical Guidance Needed',
    desc:'Your score suggests severe erectile dysfunction. Prompt medical attention is strongly advised — effective treatment exists for most men.',
    steps:['See a urologist or GP as soon as possible — do not delay.','Request: testosterone, lipids, blood glucose, HbA1c, blood pressure.','ED at this level is often an early sign of cardiovascular disease or diabetes.','Treatment is highly effective — most men respond well to intervention.','You are not alone. This is a common and treatable condition.'],
    alert:true },
];

const SCALE = [
  { range:'22–25', min:22, max:25, label:'No ED',         color:'#B89B5E' },
  { range:'17–21', min:17, max:21, label:'Mild',          color:'#5C8050' },
  { range:'12–16', min:12, max:16, label:'Mild–Moderate', color:'#B8A02A' },
  { range:'8–11',  min:8,  max:11, label:'Moderate',      color:'#C0832A' },
  { range:'5–7',   min:5,  max:7,  label:'Severe',        color:'#C0441C' },
];

export default function SymptomCheckerPage() {
  const [answers, setAnswers] = useState<Record<number,number>>({});
  const [done, setDone] = useState(false);

  const score    = Object.values(answers).reduce((a,b) => a+b, 0);
  const allDone  = Qs.every(q => answers[q.id] !== undefined);
  const progress = (Object.keys(answers).length / Qs.length) * 100;
  const zone     = done ? ZONES.find(z => score>=z.min && score<=z.max) ?? ZONES[0] : null;

  return (
    <div style={{ minHeight:'100svh', paddingBottom:'80px' }}>
      <div className="container-sm">
        <div style={{ paddingTop:'32px', marginBottom:'44px' }}>
          <Link href="/" style={{ fontSize:'0.82rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', opacity:0.7, marginBottom:'24px', display:'inline-block' }}>← Sanctuary</Link>
          <div style={{ textAlign:'center' }}>
            <p className="label-sm" style={{ color:'var(--c-gold)', marginBottom:'10px' }}>Wellness Guide</p>
            <h1 className="heading-1" style={{ color:'var(--c-ivory)', marginBottom:'14px' }}>IIEF-5 Wellness Check</h1>
            <p className="font-body" style={{ fontSize:'0.88rem', color:'var(--c-ivory-dim)', lineHeight:1.78, maxWidth:'440px', margin:'0 auto' }}>
              The International Index of Erectile Function — the clinically validated standard used by urologists worldwide. Anonymous and nothing is stored.
            </p>
          </div>
        </div>

        {!done ? (
          <>
            {/* Progress */}
            <div style={{ marginBottom:'32px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.75rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', opacity:0.5, marginBottom:'8px' }}>
                <span>{Object.keys(answers).length} of {Qs.length} answered</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width:`${progress}%` }} />
              </div>
            </div>

            {/* Questions */}
            <div style={{ display:'flex', flexDirection:'column', gap:'18px' }}>
              {Qs.map((q, qi) => {
                const answered = answers[q.id] !== undefined;
                return (
                  <div key={q.id} className="card" style={{ padding:'22px', borderColor: answered ? 'rgba(184,155,94,0.22)' : undefined }}>
                    <div style={{ display:'flex', gap:'12px', marginBottom:'18px' }}>
                      <span style={{ flexShrink:0, width:'28px', height:'28px', borderRadius:'50%', background:'rgba(184,155,94,0.14)', color:'var(--c-gold)', fontSize:'0.82rem', fontFamily:'var(--font-cormorant)', fontWeight:600, display:'flex', alignItems:'center', justifyContent:'center' }}>{qi+1}</span>
                      <p className="font-body" style={{ fontSize:'0.88rem', color:'var(--c-ivory)', lineHeight:1.72, opacity:0.92 }}>{q.q}</p>
                    </div>
                    <div style={{ display:'flex', flexDirection:'column', gap:'7px' }}>
                      {q.opts.map(o => {
                        const sel = answers[q.id]===o.v;
                        return (
                          <button key={o.v} onClick={() => setAnswers(p => ({...p,[q.id]:o.v}))}
                            style={{ textAlign:'left', padding:'11px 14px', borderRadius:'11px', fontSize:'0.84rem', fontFamily:'var(--font-inter)', cursor:'pointer', transition:'all 0.15s',
                              background: sel ? 'rgba(184,155,94,0.1)' : 'transparent',
                              border: `1px solid ${sel ? 'rgba(184,155,94,0.48)' : 'var(--c-border)'}`,
                              color: sel ? 'var(--c-ivory)' : 'var(--c-ivory-dim)',
                            }}>
                            <span style={{ display:'flex', alignItems:'center', gap:'11px' }}>
                              <span style={{ width:'15px', height:'15px', borderRadius:'50%', border:`2px solid ${sel?'var(--c-gold)':'var(--c-border)'}`, background:sel?'var(--c-gold)':'transparent', flexShrink:0, transition:'all 0.15s' }} />
                              {o.l}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={() => setDone(true)} disabled={!allDone}
              style={{ width:'100%', marginTop:'28px', padding:'15px', borderRadius:'14px', fontSize:'0.88rem', fontFamily:'var(--font-inter)', fontWeight:500, transition:'all 0.2s',
                background: allDone ? 'rgba(184,155,94,0.14)' : 'rgba(20,20,20,1)',
                border: `1px solid ${allDone?'rgba(184,155,94,0.5)':'var(--c-border)'}`,
                color: allDone ? 'var(--c-gold)' : 'var(--c-ivory-dim)',
                cursor: allDone ? 'pointer' : 'not-allowed', opacity: allDone ? 1 : 0.5,
              }}>
              {allDone ? 'See My Results →' : 'Answer all 5 questions to continue'}
            </button>
          </>
        ) : zone ? (
          <div style={{ display:'flex', flexDirection:'column', gap:'18px' }}>
            {/* Score card */}
            <div style={{ background:`rgba(${zone.rgb},0.07)`, border:`1px solid rgba(${zone.rgb},0.25)`, borderRadius:'20px', padding:'40px 24px', textAlign:'center' }}>
              <div style={{ fontSize:'3rem', marginBottom:'12px' }}>{zone.icon}</div>
              <div className="font-heading" style={{ fontSize:'5.5rem', fontWeight:300, lineHeight:1, color:zone.color, marginBottom:'4px' }}>{score}</div>
              <p className="label-sm" style={{ color:'var(--c-ivory-dim)', opacity:0.45, marginBottom:'14px' }}>IIEF-5 Score</p>
              <span style={{ display:'inline-block', padding:'6px 18px', borderRadius:'100px', fontSize:'0.82rem', fontFamily:'var(--font-inter)', border:`1px solid rgba(${zone.rgb},0.4)`, color:zone.color, background:`rgba(${zone.rgb},0.1)`, marginBottom:'20px' }}>
                {zone.label} ({zone.range})
              </span>
              <h2 className="heading-2" style={{ color:'var(--c-ivory)', marginBottom:'12px' }}>{zone.headline}</h2>
              <p className="font-body" style={{ fontSize:'0.88rem', color:'var(--c-ivory-dim)', lineHeight:1.76, maxWidth:'380px', margin:'0 auto' }}>{zone.desc}</p>
            </div>

            {/* Next steps */}
            <div className="card" style={{ padding:'26px' }}>
              <h3 className="heading-3" style={{ color:'var(--c-ivory)', marginBottom:'18px' }}>Your Recommended Next Steps</h3>
              <ol style={{ listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:'13px' }}>
                {zone.steps.map((s,i) => (
                  <li key={i} style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
                    <span style={{ flexShrink:0, width:'24px', height:'24px', borderRadius:'50%', background:`rgba(${zone.rgb},0.18)`, color:zone.color, fontSize:'0.76rem', fontFamily:'var(--font-inter)', fontWeight:600, display:'flex', alignItems:'center', justifyContent:'center' }}>{i+1}</span>
                    <p className="font-body" style={{ fontSize:'0.86rem', color:'var(--c-ivory-dim)', lineHeight:1.72 }}>{s}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Medical alert */}
            {zone.alert && (
              <div style={{ background:'rgba(192,68,28,0.06)', border:'1px solid rgba(192,68,28,0.28)', borderRadius:'14px', padding:'18px 20px', display:'flex', gap:'14px' }}>
                <span style={{ fontSize:'1.3rem', flexShrink:0 }}>⚕</span>
                <div>
                  <p style={{ fontSize:'0.62rem', fontFamily:'var(--font-inter)', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--c-ember)', marginBottom:'6px' }}>Important: See a Doctor</p>
                  <p className="font-body" style={{ fontSize:'0.84rem', color:'var(--c-ivory-dim)', lineHeight:1.72 }}>
                    ED can be an early warning sign for heart disease, diabetes, and hormonal disorders. At your score level, medical evaluation is strongly advised. Treatment is effective — do not delay.
                  </p>
                </div>
              </div>
            )}

            {/* Scale reference */}
            <div className="card-flat" style={{ padding:'20px' }}>
              <h4 className="font-heading" style={{ fontSize:'1rem', color:'var(--c-ivory)', marginBottom:'14px' }}>IIEF-5 Scale Reference</h4>
              <div style={{ display:'flex', flexDirection:'column', gap:'9px' }}>
                {SCALE.map(({ range, min, max, label, color }) => {
                  const mine = score>=min && score<=max;
                  return (
                    <div key={range} style={{ display:'flex', alignItems:'center', gap:'12px', fontSize:'0.81rem', fontFamily:'var(--font-inter)' }}>
                      <span style={{ width:'7px', height:'7px', borderRadius:'50%', background:color, flexShrink:0 }} />
                      <span style={{ color:'var(--c-ivory-dim)', opacity:0.45, width:'42px' }}>{range}</span>
                      <span style={{ color }}>{label}</span>
                      {mine && <span style={{ fontSize:'0.7rem', color:'var(--c-ivory-dim)', opacity:0.38 }}>← your score</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display:'flex', gap:'12px' }}>
              <button onClick={() => { setAnswers({}); setDone(false); }} className="btn-ghost" style={{ flex:1, justifyContent:'center' }}>Retake</button>
              <Link href="/" className="btn-primary" style={{ flex:1, justifyContent:'center' }}>Sanctuary →</Link>
            </div>

            <p className="font-body" style={{ fontSize:'0.72rem', textAlign:'center', color:'var(--c-ivory-dim)', opacity:0.38, lineHeight:1.6 }}>
              Educational purposes only. Not a medical diagnosis. Only a qualified clinician can diagnose erectile dysfunction.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
