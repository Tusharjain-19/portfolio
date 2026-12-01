import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0F6E62',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FAFAF7',
          borderRadius: '22%',
          fontFamily: 'Georgia, serif',
          fontSize: 92,
          fontWeight: 600,
          letterSpacing: '-0.06em',
        }}
      >
        TJ
      </div>
    ),
    {
      ...size,
    }
  );
}
