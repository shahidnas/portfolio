import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const runtime = 'edge';
export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Dynamically generated OpenGraph image for the site root. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background:
            'linear-gradient(135deg, #09090f 0%, #14101f 55%, #0b0b14 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 38,
              fontWeight: 800,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, opacity: 0.9 }}>
            Ashraf Jamil
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: 980,
            }}
          >
            Enterprise-grade web, AI & mobile products that scale.
          </div>
          <div style={{ fontSize: 30, opacity: 0.75, maxWidth: 900 }}>
            Senior Full Stack Developer · AI Engineer · Mobile App Developer ·
            10+ Years
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {['Next.js', 'React', 'Node.js', 'AI / LLM', 'React Native'].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  fontSize: 24,
                  padding: '10px 24px',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: 'rgba(139,92,246,0.12)',
                }}
              >
                {tag}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
