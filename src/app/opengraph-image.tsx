import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Izzyverse.dev — Isabela Bedoya Gaviria | Full Stack Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const OpenGraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0A0A0F',
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(119, 84, 245, 0.28), transparent 45%), radial-gradient(circle at 82% 28%, rgba(113, 179, 255, 0.24), transparent 48%), radial-gradient(circle at 70% 82%, rgba(45, 212, 191, 0.22), transparent 50%)',
          color: '#F5F7FA',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '4px',
              backgroundColor: '#2DD4BF',
            }}
          />
          <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Izzyverse.dev
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '920px' }}>
          <span style={{ fontSize: '24px', color: '#2DD4BF', fontWeight: 600 }}>
            Full Stack Engineer · Medellín, Colombia
          </span>
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.08,
              margin: 0,
              letterSpacing: '-0.03em',
            }}
          >
            Isabela Bedoya Gaviria
          </h1>
          <p style={{ fontSize: '26px', color: '#A7B3C2', margin: 0, lineHeight: 1.4 }}>
            React · Next.js · TypeScript · NestJS · Spring Boot · PostgreSQL · MongoDB
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #223040',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#A7B3C2',
          }}
        >
          <span>Freelance · Full-Time · Internships</span>
          <span style={{ color: '#71B3FF' }}>izzyverse.dev</span>
        </div>
      </div>
    ),
    { ...size },
  );

export default OpenGraphImage;
