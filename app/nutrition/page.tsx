'use client';
import { useState } from 'react';
import Link from 'next/link';
import { getAllNutrition, nutritionCategories, NutritionItem } from '@/lib/data';
import { NutritionCard } from '@/components/Card';

const ALL_FOODS = getAllNutrition();

export default function NutritionPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = ALL_FOODS.filter((f: NutritionItem) => {
    const matchFilter = filter === 'all' || f.category.includes(filter);
    const q = search.toLowerCase();
    const matchSearch = q === '' || f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  return (
    <div style={{ minHeight:'100svh', paddingBottom:'80px' }}>
      {/* Banner */}
      <div style={{ borderBottom:'1px solid var(--c-border)', position:'relative', overflow:'hidden', marginBottom:'44px' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 30% 50%,rgba(92,128,80,0.07) 0%,transparent 60%)', pointerEvents:'none' }} />
        <div className="container" style={{ padding:'52px 24px', position:'relative' }}>
          <Link href="/" style={{ fontSize:'0.82rem', fontFamily:'var(--font-inter)', color:'var(--c-ivory-dim)', opacity:0.7, marginBottom:'24px', display:'inline-block' }}>← Sanctuary</Link>
          <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'14px' }}>
            <div style={{ width:'58px', height:'58px', borderRadius:'16px', background:'rgba(92,128,80,0.14)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem', flexShrink:0 }}>🥗</div>
            <div>
              <p className="label-sm" style={{ color:'var(--c-sage)', marginBottom:'5px' }}>Knowledge Pillar</p>
              <h1 className="heading-1" style={{ color:'var(--c-ivory)' }}>Power Nutrition</h1>
            </div>
          </div>
          <p className="font-body" style={{ fontSize:'0.9rem', color:'var(--c-ivory-dim)', maxWidth:'500px', lineHeight:1.76, marginLeft:'74px', paddingLeft:'14px', borderLeft:'2px solid rgba(92,128,80,0.42)' }}>
            {filtered.length} of {ALL_FOODS.length} foods — scientifically selected for testosterone, blood flow, and male vitality.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Controls */}
        <div style={{ marginBottom:'28px', display:'flex', flexDirection:'column', gap:'12px' }}>
          <input type="text" placeholder="Search foods..." value={search} onChange={e => setSearch(e.target.value)}
            className="input" style={{ maxWidth:'300px' }} />
          <div style={{ display:'flex', flexWrap:'wrap', gap:'7px' }}>
            {nutritionCategories.map(({ value, label }) => (
              <button key={value} onClick={() => setFilter(value)} style={{
                padding:'6px 15px', borderRadius:'100px', fontSize:'0.77rem',
                fontFamily:'var(--font-inter)', cursor:'pointer', transition:'all 0.15s',
                background: filter===value ? 'rgba(92,128,80,0.18)' : 'transparent',
                border: `1px solid ${filter===value ? 'rgba(92,128,80,0.6)' : 'var(--c-border)'}`,
                color: filter===value ? 'var(--c-sage)' : 'var(--c-ivory-dim)',
              }}>{label}</button>
            ))}
          </div>
        </div>

        <p className="font-body" style={{ fontSize:'0.77rem', color:'var(--c-ivory-dim)', opacity:0.5, marginBottom:'22px' }}>
          Showing {filtered.length} {filtered.length===1?'food':'foods'}
        </p>

        {filtered.length > 0 ? (
          <div className="bento-grid">
            {filtered.map((f: NutritionItem) => <NutritionCard key={f.slug} item={f} />)}
          </div>
        ) : (
          <div style={{ textAlign:'center', padding:'80px 0', color:'var(--c-ivory-dim)' }}>
            <div style={{ fontSize:'2.5rem', marginBottom:'14px' }}>🔍</div>
            <p className="font-body" style={{ fontSize:'0.9rem', opacity:0.6 }}>No foods match. Try a different filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
