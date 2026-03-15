import Link from 'next/link';
import BreathPacer from '@/components/BreathPacer';

export const metadata = {
  title: 'Breath Pacer | M4M',
  description: 'Interactive breathwork for calm focus and sexual wellness.',
};

const SCIENCE = [
  { icon: '🧠', title: 'Calms Performance Anxiety',    body: 'Slow-paced breathing at 5–6 breaths/min activates the vagus nerve, shifting the nervous system from sympathetic fight-or-flight to parasympathetic rest — the exact state required for healthy erectile function.' },
  { icon: '❤️', title: 'Raises Heart Rate Variability', body: 'HRV is the gold-standard marker of autonomic health. Box breathing dramatically increases HRV, reducing cardiovascular risk and improving stress resilience over weeks of daily practice.' },
  { icon: '💨', title: 'Boosts Nitric Oxide',           body: 'Nasal breathing during breathwork stimulates nitric oxide production in the nasal sinuses — the same molecule that triggers the erectile reflex and is targeted by medications like sildenafil.' },
  { icon: '⏱',  title: 'Works Within Minutes',          body: 'Unlike supplements or lifestyle changes, breathwork shows measurable physiological effects within 90 seconds. Use it before intimacy, before stressful events, or as a daily maintenance practice.' },
];

export default function BreathworkPage() {
  return (
    <div style={{ minHeight: '100svh', paddingTop: '64px', paddingBottom: '80px' }}>
      <div className="container-sm">
        <div style={{ paddingTop: '32px', marginBottom: '40px' }}>
          <Link href="/" style={{ fontSize: '0.82rem', fontFamily: 'var(--font-inter)', color: 'var(--c-ivory-dim)', textDecoration: 'none', opacity: 0.7, marginBottom: '28px', display: 'inline-block' }}>← Sanctuary</Link>
          <div style={{ textAlign: 'center' }}>
            <p className="label-sm" style={{ color: 'var(--c-gold)', marginBottom: '10px' }}>Wellness Tool</p>
            <h1 className="heading-1" style={{ color: 'var(--c-ivory)', marginBottom: '14px' }}>Breath Pacer</h1>
            <p className="font-body" style={{ fontSize: '0.9rem', color: 'var(--c-ivory-dim)', lineHeight: 1.8, maxWidth: '420px', margin: '0 auto' }}>
              Regulated breathing is the fastest science-backed way to calm performance anxiety and restore the nervous system state required for healthy sexual function.
            </p>
          </div>
        </div>

        <div className="card" style={{ padding: '48px 32px', marginBottom: '32px' }}>
          <BreathPacer />
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h2 className="heading-3" style={{ color: 'var(--c-ivory)', marginBottom: '20px', textAlign: 'center' }}>Why Breathwork Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
            {SCIENCE.map(({ icon, title, body }) => (
              <div key={title} className="card-flat" style={{ padding: '20px' }}>
                <div style={{ fontSize: '1.4rem', marginBottom: '10px' }}>{icon}</div>
                <h3 className="font-heading" style={{ fontSize: '1rem', color: 'var(--c-gold)', marginBottom: '8px' }}>{title}</h3>
                <p className="font-body" style={{ fontSize: '0.82rem', color: 'var(--c-ivory-dim)', lineHeight: 1.72 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-flat" style={{ padding: '24px', marginBottom: '28px' }}>
          <h3 className="heading-3" style={{ color: 'var(--c-ivory)', marginBottom: '18px' }}>Choosing Your Pattern</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { name: 'Box Breathing (4-4-4-4)',  use: 'Performance anxiety, pre-intimacy calm',      who: 'Navy SEALs, surgeons, athletes — anyone needing to perform under pressure' },
              { name: '4-7-8 Technique',           use: 'Sleep onset, deep anxiety relief',            who: 'Developed by Dr. Andrew Weil; most potent for acute anxiety states' },
              { name: 'Coherent Breathing (6-6)',  use: 'Daily HRV training, long-term resilience',    who: '5 breaths/minute is the scientifically optimal rate for autonomic balance' },
            ].map(({ name, use, who }, i, arr) => (
              <div key={name} style={{ paddingBottom: '16px', borderBottom: i < arr.length - 1 ? '1px solid var(--c-border)' : 'none' }}>
                <p className="font-heading" style={{ fontSize: '1rem', color: 'var(--c-ivory)', marginBottom: '4px' }}>{name}</p>
                <p className="font-body" style={{ fontSize: '0.78rem', color: 'var(--c-gold)', marginBottom: '4px' }}>Best for: {use}</p>
                <p className="font-body" style={{ fontSize: '0.78rem', color: 'var(--c-ivory-dim)', opacity: 0.6 }}>{who}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'rgba(192,68,28,0.05)', border: '1px solid rgba(192,68,28,0.2)', borderRadius: '14px', padding: '16px 20px', marginBottom: '24px', display: 'flex', gap: '12px' }}>
          <span style={{ fontSize: '1rem', flexShrink: 0 }}>⚕</span>
          <p className="font-body" style={{ fontSize: '0.8rem', color: 'var(--c-ivory-dim)', lineHeight: 1.7 }}>
            Breathwork can cause lightheadedness. Never practice while driving, standing, or in water. Stop if dizzy. Not recommended for respiratory conditions without medical clearance.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/guide/symptom-checker" className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Wellness Check</Link>
          <Link href="/" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Sanctuary →</Link>
        </div>
      </div>
    </div>
  );
}
