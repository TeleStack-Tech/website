import { ImageResponse } from 'next/og';

export const alt =
  'TeleStack Technologies — Cloud, Mobile, AI Bots, Embedded & White-Label VoIP Engineering';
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
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          padding: '64px',
          borderTop: '14px solid #0F2764',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                backgroundColor: '#0F2764',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 800,
              }}
            >
              T
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '26px',
                  fontWeight: 800,
                  color: '#0F2764',
                }}
              >
                TeleStack Technologies
              </span>
              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#0284C7',
                  letterSpacing: '0.08em',
                }}
              >
                TELESTACKTECH.COM
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #CBD5E1',
              backgroundColor: '#F8FAFC',
              borderRadius: '999px',
              padding: '8px 18px',
              fontSize: '15px',
              fontWeight: 600,
              color: '#334155',
            }}
          >
            MSME Reg: UDYAM-TN-16-0026610
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '52px',
              fontWeight: 800,
              lineHeight: 1.12,
              color: '#0F2764',
              letterSpacing: '-0.02em',
            }}
          >
            Cloud, Cross-Platform Mobile, Real-Time, AI Bot &amp; VoIP Engineering
          </div>
          <div
            style={{
              fontSize: '23px',
              color: '#475569',
              lineHeight: 1.4,
            }}
          >
            Flutter &amp; KMP &middot; GCP / AWS / Azure / Cloudflare &middot;
            Firebase / Supabase / Appwrite &middot; Chatwoot &amp; WhatsApp Bots
            &middot; White-Label SIP Softphone
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E2E8F0',
            paddingTop: '22px',
            fontSize: '18px',
            color: '#0F2764',
            fontWeight: 600,
          }}
        >
          <span>aravinth@telestacktech.com</span>
          <span style={{ color: '#0284C7' }}>
            India &middot; US &middot; EU &middot; APAC
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
