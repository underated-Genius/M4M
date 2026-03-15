import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Layout/Navbar';
import Link from 'next/link';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'], weight: ['300','400','500','600','700'],
  variable: '--font-cormorant', display: 'swap',
});
const inter = Inter({
  subsets: ['latin'], weight: ['300','400','500','600'],
  variable: '--font-inter', display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'M4M – Men4Men', template: '%s | M4M' },
  description: "A global sanctuary for men's sexual health. African wisdom, Eastern traditions, modern science, and power nutrition — evidence-informed and offered with dignity.",
};

const FOOTER_LINKS = {
  Wisdom:          [['African Traditions','/wisdom/african'],['Eastern Practices','/wisdom/eastern'],['Modern Science','/wisdom/modern']],
  'Wellness Tools':[['Power Nutrition','/nutrition'],['Wellness Check','/guide/symptom-checker'],['Red Flags Guide','/guide/red-flags'],['Breath Pacer','/guide/breathwork']],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body style={{ background: '#0A0A0A', color: '#F0EBE0', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ paddingTop: '64px' }}>{children}</main>

        <footer style={{ borderTop: '1px solid var(--c-border)', marginTop: '80px' }}>
          <div className="container" style={{ padding: '64px 24px 40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))', gap: '40px', marginBottom: '48px' }}>
              <div>
                <p className="font-heading" style={{ fontSize: '2rem', color: 'var(--c-gold)', marginBottom: '6px', lineHeight: 1 }}>M4M</p>
                <p className="font-body" style={{ fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--c-ivory-dim)', opacity: 0.6, marginBottom: '12px' }}>Men4Men</p>
                <p className="font-body" style={{ fontSize: '0.8rem', color: 'var(--c-ivory-dim)', lineHeight: 1.7, opacity: 0.75 }}>
                  Bridging ancestral wisdom with modern science — for every man, everywhere.
                </p>
              </div>
              {Object.entries(FOOTER_LINKS).map(([section, links]) => (
                <div key={section}>
                  <p className="label-sm" style={{ color: 'var(--c-gold)', marginBottom: '16px', opacity: 0.8 }}>{section}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {links.map(([label, href]) => (
                      <Link key={href} href={href} className="font-body"
                        style={{ fontSize: '0.82rem', color: 'var(--c-ivory-dim)', opacity: 0.7 }}>
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: '28px' }}>
              <p className="font-body" style={{ fontSize: '0.76rem', color: 'var(--c-ivory-dim)', lineHeight: 1.8, maxWidth: '680px', marginBottom: '10px', opacity: 0.6 }}>
                <span style={{ color: 'var(--c-gold)', opacity: 1 }}>⚕ Medical Disclaimer:</span>{' '}
                This platform shares traditional wisdom and educational content for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider. Erectile dysfunction can be an early indicator of cardiovascular disease — please see a doctor if concerned.
              </p>
              <p className="font-body" style={{ fontSize: '0.72rem', color: 'var(--c-ivory-dim)', opacity: 0.3 }}>
                © {new Date().getFullYear()} M4M – Men4Men. All content is educational only.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
