import Link from 'next/link';
import { WisdomItem, NutritionItem } from '@/lib/data';

export function WisdomCard({ item, pillar, accentColor = '#B89B5E', accentRgb = '184,155,94' }: {
  item: WisdomItem; pillar: string; accentColor?: string; accentRgb?: string;
}) {
  return (
    <Link href={`/wisdom/${pillar}/${item.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div className="card" style={{ padding: '22px', height: '100%', display: 'flex', flexDirection: 'column', gap: '11px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span style={{ fontSize: '1.45rem', width: '42px', height: '42px', borderRadius: '11px', background: `rgba(${accentRgb},0.14)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.icon}</span>
          <span className="category-pill">{item.category}</span>
        </div>
        <h3 className="font-heading" style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--c-ivory)', lineHeight: 1.3 }}>{item.title}</h3>
        <p className="font-body" style={{ fontSize: '0.72rem', color: 'var(--c-ivory-dim)', opacity: 0.55, display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span>📍</span> {item.region}
        </p>
        <p className="font-body" style={{ fontSize: '0.82rem', color: 'var(--c-ivory-dim)', lineHeight: 1.7, flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {item.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {item.benefits.slice(0, 3).map(b => (
            <span key={b} style={{ fontSize: '0.67rem', fontFamily: 'var(--font-inter)', padding: '2px 8px', borderRadius: '100px', background: `rgba(${accentRgb},0.1)`, color: accentColor }}>{b}</span>
          ))}
        </div>
        <div style={{ paddingTop: '8px', borderTop: '1px solid var(--c-border)' }}>
          <span className="font-body" style={{ fontSize: '0.72rem', color: accentColor }}>Full practice →</span>
        </div>
      </div>
    </Link>
  );
}

export function NutritionCard({ item }: { item: NutritionItem }) {
  return (
    <Link href={`/nutrition/${item.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div className="card" style={{ padding: '22px', height: '100%', display: 'flex', flexDirection: 'column', gap: '11px' }}>
        <div style={{ fontSize: '2.4rem', lineHeight: 1 }}>{item.emoji}</div>
        <div>
          <h3 className="font-heading" style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--c-ivory)', marginBottom: '5px' }}>{item.title}</h3>
          <div style={{ display: 'flex', gap: '2px' }}>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={i < item.rating ? 'star-filled' : 'star-empty'} style={{ fontSize: '0.72rem' }}>★</span>
            ))}
          </div>
        </div>
        <p className="font-body" style={{ fontSize: '0.72rem', color: 'var(--c-ivory-dim)', opacity: 0.5 }}>📍 {item.origin}</p>
        <p className="font-body" style={{ fontSize: '0.82rem', color: 'var(--c-ivory-dim)', lineHeight: 1.7, flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {item.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {item.category.slice(0, 3).map(c => (
            <span key={c} style={{ fontSize: '0.67rem', fontFamily: 'var(--font-inter)', padding: '2px 8px', borderRadius: '100px', background: 'rgba(92,128,80,0.12)', color: 'var(--c-sage)', border: '1px solid rgba(92,128,80,0.25)' }}>{c}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
