import { ImageResponse } from 'next/og'

/** Branded 1200×630 social-share image: /og?title=…&subtitle=… */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = (searchParams.get('title') || 'Eldercroft').slice(0, 90)
  const subtitle = (
    searchParams.get('subtitle') || 'Specialist dementia care home · Westcliff-on-Sea, Essex'
  ).slice(0, 90)

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: 'linear-gradient(135deg, #14403a 0%, #0f2f2b 100%)',
        color: '#faf7f1',
        fontFamily: 'serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <svg width="56" height="56" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="19" fill="#00c49a" opacity="0.18" />
          <path
            d="M20 31c0-8 1.5-13.5 9-18-1 7.5-4 12.8-9 18zM20 31c0-6.5-1.3-11-7-14.5.8 6 3.2 10.2 7 14.5z"
            fill="#00c49a"
          />
        </svg>
        <div style={{ fontSize: 34, letterSpacing: 1 }}>Eldercroft</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
        <div style={{ display: 'flex', width: 96, height: 4, background: '#00c49a' }} />
        <div style={{ fontSize: 30, color: '#cfe3dc', fontFamily: 'sans-serif' }}>{subtitle}</div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000, immutable' },
    },
  )
}
