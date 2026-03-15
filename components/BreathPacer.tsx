'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

type Phase = 'idle' | 'inhale' | 'hold-in' | 'exhale' | 'hold-out';
interface Cfg { inhale: number; holdIn: number; exhale: number; holdOut: number; }

const PATTERNS: Record<string, { label: string; cfg: Cfg; desc: string }> = {
  box:      { label: 'Box (4-4-4-4)',  cfg: { inhale:4, holdIn:4, exhale:4, holdOut:4 }, desc: 'Navy SEAL performance calm — equal 4-count phases.' },
  '478':    { label: '4-7-8 Sleep',    cfg: { inhale:4, holdIn:7, exhale:8, holdOut:0 }, desc: "Dr. Weil's technique — potent for anxiety and sleep onset." },
  coherent: { label: 'Coherent (6-6)', cfg: { inhale:6, holdIn:0, exhale:6, holdOut:0 }, desc: '5 breaths/min — optimal for heart rate variability.' },
};

const PL: Record<Phase,string> = { idle:'Ready', inhale:'Breathe In', 'hold-in':'Hold', exhale:'Breathe Out', 'hold-out':'Hold' };
const PC: Record<Phase,string> = { idle:'#2a2a2a', inhale:'#B89B5E', 'hold-in':'#7A4FC0', exhale:'#2A7FC0', 'hold-out':'#5C8050' };

function dur(p: Phase, c: Cfg) {
  if (p==='inhale') return c.inhale; if (p==='hold-in') return c.holdIn;
  if (p==='exhale') return c.exhale; if (p==='hold-out') return c.holdOut; return 0;
}
function nextP(cur: Phase, c: Cfg): Phase {
  if (cur==='inhale')   return c.holdIn>0 ? 'hold-in'  : 'exhale';
  if (cur==='hold-in')  return 'exhale';
  if (cur==='exhale')   return c.holdOut>0 ? 'hold-out' : 'inhale';
  if (cur==='hold-out') return 'inhale';
  return 'inhale';
}
function scaleFor(p: Phase, elapsed: number, total: number): number {
  const t = total > 0 ? Math.min(1, elapsed/total) : 0;
  if (p==='inhale')   return 0.55 + 0.45*t;
  if (p==='hold-in')  return 1.0;
  if (p==='exhale')   return 1.0 - 0.45*t;
  if (p==='hold-out') return 0.55;
  return 0.55;
}

export default function BreathPacer() {
  const [pat, setPat]       = useState('box');
  const [phase, setPhase]   = useState<Phase>('idle');
  const [tLeft, setTLeft]   = useState(0);
  const [cycles, setCycles] = useState(0);
  const [scale, setScale]   = useState(0.55);
  const [running, setRunning] = useState(false);

  const r   = useRef({ phase:'idle' as Phase, t:0, cfg:PATTERNS.box.cfg, elapsed:0 });
  const ivl = useRef<ReturnType<typeof setInterval>|null>(null);

  const stop = useCallback(() => {
    if (ivl.current) { clearInterval(ivl.current); ivl.current = null; }
    setRunning(false); setPhase('idle'); setTLeft(0); setCycles(0); setScale(0.55);
  }, []);

  const start = useCallback(() => {
    const cfg = PATTERNS[pat].cfg;
    const p: Phase = 'inhale'; const d = dur(p, cfg);
    r.current = { phase:p, t:d, cfg, elapsed:0 };
    setPhase(p); setTLeft(d); setScale(0.55); setCycles(0); setRunning(true);
  }, [pat]);

  useEffect(() => {
    if (!running) return;
    ivl.current = setInterval(() => {
      const s = r.current;
      s.t -= 1; s.elapsed += 1;
      const total = dur(s.phase, s.cfg);
      setScale(scaleFor(s.phase, s.elapsed, total));
      setTLeft(s.t);
      if (s.t <= 0) {
        let np = nextP(s.phase, s.cfg);
        let g = 0;
        while (dur(np, s.cfg)===0 && g++<4) np = nextP(np, s.cfg);
        if (np==='inhale') setCycles(c=>c+1);
        const nd = dur(np, s.cfg);
        r.current = { phase:np, t:nd, cfg:s.cfg, elapsed:0 };
        setPhase(np); setTLeft(nd);
      }
    }, 1000);
    return () => { if (ivl.current) clearInterval(ivl.current); };
  }, [running]);

  const col = PC[phase];
  const cfg = PATTERNS[pat].cfg;

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'28px' }}>
      {/* Pattern selector */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'8px', justifyContent:'center' }}>
        {Object.entries(PATTERNS).map(([k,v]) => (
          <button key={k} onClick={() => { stop(); setPat(k); }}
            style={{ padding:'7px 16px', borderRadius:'100px', fontSize:'0.78rem', fontFamily:'var(--font-inter)',
              background: pat===k ? 'rgba(184,155,94,0.14)' : 'transparent',
              border: `1px solid ${pat===k ? 'rgba(184,155,94,0.55)' : 'var(--c-border)'}`,
              color: pat===k ? 'var(--c-gold)' : 'var(--c-ivory-dim)',
              transition:'all 0.15s', cursor:'pointer',
            }}>{v.label}</button>
        ))}
      </div>

      <p className="font-body" style={{ fontSize:'0.8rem', color:'var(--c-ivory-dim)', textAlign:'center', maxWidth:'290px', opacity:0.65, lineHeight:1.6 }}>
        {PATTERNS[pat].desc}
      </p>

      {/* Animated circle */}
      <div style={{ position:'relative', width:'220px', height:'220px', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:`radial-gradient(circle,${col}07 0%,transparent 70%)`, transform:`scale(${scale+0.28})`, transition:'transform 1s linear, background 0.7s ease' }} />
        <div style={{ position:'absolute', inset:'10px', borderRadius:'50%', border:`1px solid ${col}22`, transform:`scale(${scale+0.1})`, transition:'transform 1s linear' }} />
        <div style={{ position:'absolute', inset:'26px', borderRadius:'50%',
          background:`radial-gradient(circle at 38% 38%, ${col}25,${col}0C)`,
          border:`1.5px solid ${col}45`,
          transform:`scale(${scale})`,
          boxShadow:`0 0 30px ${col}12, inset 0 0 20px ${col}05`,
          transition:'transform 1s linear, border-color 0.7s ease, box-shadow 0.7s ease',
        }} />
        <div style={{ position:'relative', textAlign:'center', zIndex:1, userSelect:'none' }}>
          <div className="font-heading" style={{ fontSize:'2.8rem', fontWeight:300, lineHeight:1, color:col, transition:'color 0.6s' }}>
            {running ? tLeft : '∞'}
          </div>
          <div className="font-body" style={{ fontSize:'0.62rem', letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--c-ivory-dim)', marginTop:'4px', opacity:0.6 }}>
            {PL[phase]}
          </div>
          {cycles > 0 && (
            <div className="font-body" style={{ fontSize:'0.62rem', color:'var(--c-ivory-dim)', marginTop:'3px', opacity:0.38 }}>
              {cycles} {cycles===1 ? 'cycle' : 'cycles'}
            </div>
          )}
        </div>
      </div>

      {!running
        ? <button onClick={start} style={{ padding:'12px 36px', borderRadius:'100px', fontSize:'0.82rem', fontFamily:'var(--font-inter)', fontWeight:500, background:'rgba(184,155,94,0.12)', border:'1px solid rgba(184,155,94,0.42)', color:'var(--c-gold)', cursor:'pointer', transition:'all 0.2s' }}>Begin Session</button>
        : <button onClick={stop}  style={{ padding:'12px 36px', borderRadius:'100px', fontSize:'0.82rem', fontFamily:'var(--font-inter)', background:'transparent', border:'1px solid var(--c-border)', color:'var(--c-ivory-dim)', cursor:'pointer', transition:'all 0.2s' }}>End Session</button>
      }

      {running && (
        <div style={{ display:'flex', flexWrap:'wrap', gap:'7px', justifyContent:'center' }}>
          {(['inhale','hold-in','exhale','hold-out'] as Phase[]).map(p => {
            const d = dur(p, cfg); if (d===0) return null;
            const a = phase===p;
            return (
              <div key={p} style={{ padding:'5px 13px', borderRadius:'9px', fontSize:'0.7rem', fontFamily:'var(--font-inter)', transition:'all 0.2s',
                background: a ? 'rgba(184,155,94,0.1)' : 'transparent',
                border: `1px solid ${a ? 'rgba(184,155,94,0.38)' : 'var(--c-border)'}`,
                color: a ? 'var(--c-gold)' : 'var(--c-ivory-dim)',
              }}>{PL[p]} · {d}s</div>
            );
          })}
        </div>
      )}
    </div>
  );
}
