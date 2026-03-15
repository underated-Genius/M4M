import Link from 'next/link';

interface BentoCardProps {
  title: string; description: string; icon: string; href: string;
  accentColor?: string; accentRgb?: string; badge?: string; meta?: string;
}

export function BentoCard({ title, description, icon, href, accentColor = '#B89B5E', accentRgb = '184,155,94', badge, meta }: BentoCardProps) {
  return (
    <Link href={href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div className="card" style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '13px', background: `rgba(${accentRgb},0.14)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>{icon}</div>
          {badge && <span style={{ fontSize: '0.67rem', fontFamily: 'var(--font-inter)', padding: '3px 9px', borderRadius: '100px', border: `1px solid rgba(${accentRgb},0.28)`, color: accentColor, background: `rgba(${accentRgb},0.09)` }}>{badge}</span>}
        </div>
        <div style={{ flex: 1 }}>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', fontWeight: 500, color: 'var(--c-ivory)', marginBottom: '7px', lineHeight: 1.25 }}>{title}</h3>
          <p className="font-body" style={{ fontSize: '0.83rem', color: 'var(--c-ivory-dim)', lineHeight: 1.7, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{description}</p>
        </div>
        <div style={{ paddingTop: '10px', borderTop: '1px solid var(--c-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-body" style={{ fontSize: '0.72rem', color: 'var(--c-ivory-dim)', opacity: 0.5 }}>{meta}</span>
          <span className="font-body" style={{ fontSize: '0.72rem', color: accentColor }}>Explore →</span>
        </div>
      </div>
    </Link>
  );
}

export default function BentoGrid({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`bento-grid ${className}`}>{children}</div>;
}
