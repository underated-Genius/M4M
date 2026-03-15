'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV = [
  { href: '/',                      label: 'Sanctuary' },
  { href: '/wisdom/african',        label: 'African' },
  { href: '/wisdom/eastern',        label: 'Eastern' },
  { href: '/wisdom/modern',         label: 'Modern' },
  { href: '/nutrition',             label: 'Nutrition' },
  { href: '/guide/symptom-checker', label: 'Wellness Check' },
  { href: '/guide/breathwork',      label: 'Breathwork' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        borderBottom: '1px solid var(--c-border)',
        background: 'rgba(10,10,10,0.94)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}>
        <div className="container" style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="font-heading" style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--c-gold)', letterSpacing: '0.06em' }}>M4M</span>
            <span className="font-body" style={{ fontSize: '0.62rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--c-ivory-dim)', opacity: 0.5 }}>Men4Men</span>
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="nav-links">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href} style={{
                padding: '6px 11px', borderRadius: '8px', fontSize: '0.8rem',
                fontFamily: 'var(--font-inter)', transition: 'all 0.15s',
                color: active(href) ? 'var(--c-gold)' : 'var(--c-ivory-dim)',
                background: active(href) ? 'rgba(184,155,94,0.1)' : 'transparent',
              }}>{label}</Link>
            ))}
          </div>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} aria-label="Menu"
            style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '8px' }}
            className="nav-burger">
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', width: '22px', height: '1.5px', background: 'var(--c-ivory-dim)',
                transition: 'all 0.2s',
                transform: i===0&&open ? 'rotate(45deg) translateY(6.5px)' : i===2&&open ? 'rotate(-45deg) translateY(-6.5px)' : 'none',
                opacity: i===1&&open ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div style={{ borderTop: '1px solid var(--c-border)', background: 'rgba(10,10,10,0.98)', padding: '12px 16px 16px' }}>
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} style={{
                display: 'block', padding: '11px 12px', borderRadius: '10px', marginBottom: '3px',
                fontSize: '0.88rem', fontFamily: 'var(--font-inter)',
                color: active(href) ? 'var(--c-gold)' : 'var(--c-ivory-dim)',
                background: active(href) ? 'rgba(184,155,94,0.1)' : 'transparent',
              }}>{label}</Link>
            ))}
          </div>
        )}
      </nav>
      <style>{`
        @media (min-width: 860px) { .nav-links { display: flex !important; } .nav-burger { display: none !important; } }
        @media (max-width: 859px) { .nav-links { display: none !important; } .nav-burger { display: flex !important; } }
      `}</style>
    </>
  );
}
