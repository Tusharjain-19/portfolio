import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Tushar Jain | Product Builder & CSBS Portfolio',
    short_name: 'Tushar Jain',
    description:
      'Portfolio of Tushar Jain, CSBS undergraduate at BMSCE Bengaluru (CGPA 9.12). Builder of Jaipur Ride, Namma Ride, Galla, PulsePredict, and NotesCSBS.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAF7',
    theme_color: '#0F6E62',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
