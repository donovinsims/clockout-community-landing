import { ImageResponse } from 'next/og';

export const alt =
  'AI for Stateline Business Owners | A free community by Clockout';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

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
          backgroundColor: '#FFFFFF',
          color: '#0B0B0D',
          padding: '72px 84px',
          borderTop: '10px solid #2337FF',
          fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        }}
      >
        {/* Top row: Clockout cube mark + wordmark */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <svg
            width="42"
            height="42"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 1.5 19.2 6.25 11 11 2.8 6.25Z"
              fill="#2337FF"
              stroke="#0B0B0D"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M2.8 6.25V15.75L11 20.5V11M19.2 6.25V15.75L11 20.5"
              stroke="#0B0B0D"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontSize: '34px',
              fontWeight: 600,
              letterSpacing: '-0.025em',
              color: '#0B0B0D',
            }}
          >
            clockout
          </span>
        </div>

        {/* Center: Public-facing identity */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              fontSize: '68px',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#0B0B0D',
            }}
          >
            AI for Stateline Business Owners
          </div>

          <div
            style={{
              fontSize: '30px',
              fontWeight: 500,
              lineHeight: 1.35,
              color: '#2337FF',
            }}
          >
            A free community by Clockout
          </div>
        </div>

        {/* Footer rule */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(11, 11, 13, 0.14)',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#47474E',
          }}
        >
          <span>Roscoe, Rockford, Rockton &amp; the greater Stateline area</span>
          <span style={{ color: '#0B0B0D', fontWeight: 500 }}>clockout.us</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
