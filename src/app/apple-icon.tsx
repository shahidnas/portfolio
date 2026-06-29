import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Dynamically generated Apple touch icon. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 108,
          fontWeight: 800,
          color: 'white',
          borderRadius: 40,
          background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          fontFamily: 'sans-serif',
        }}
      >
        A
      </div>
    ),
    { ...size },
  );
}
